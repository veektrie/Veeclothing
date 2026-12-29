'use client';

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useQuickViewStore } from '@/store/useQuickViewStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import RecentlyViewed from '@/components/RecentlyViewed';
import { ChevronDown, Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import StyleQuiz from '@/components/StyleQuiz';
import ProductCard from '@/components/redesign/ProductCard';
import Button from '@/components/redesign/Button';
import { VEE_WHATSAPP_CHAT } from '@/lib/design-tokens';
import { trackEvent } from '@/lib/analytics';
import { getFitProfile, matchesFit, type FitKind } from '@/lib/fitProfile';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  tag?: string;
  cat?: string;
  desc?: string;
  src?: string;
  sizes?: string[];
  colors?: { name: string; hex: string }[];
}

type SortOrder = 'featured' | 'price_asc' | 'price_desc';

interface FilterState {
  category: string;
  fit: FitKind;
  search: string;
  color: string;
  size: string;
  maxPrice: number | null;
  sort: SortOrder;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Dynamically extract unique categories from products array using a Set */
function extractCategories(products: Product[]): string[] {
  const set = new Set<string>();
  products.forEach((p) => {
    if (p.cat) set.add(p.cat);
  });
  return Array.from(set);
}

/** Capitalise a raw Sanity category value for display */
function formatCategoryLabel(cat: string): string {
  const map: Record<string, string> = {
    suits: 'Suits',
    corporate: 'Corporate', // Fallback for old data
    bespoke: 'Bespoke Suiting',
    kaftan: 'Kaftans',
    agbada: 'Agbada',
    hoodies: 'Hoodies',
    tees: 'Tees',
    polo: 'Polo',
    pants: 'Pants',
    jacket: 'Jackets',
    shirts: 'Shirts',
  };
  return map[cat] ?? cat.charAt(0).toUpperCase() + cat.slice(1);
}

/** Unique colours from real product data, with piece counts. */
function extractColors(products: Product[]): { name: string; hex: string; count: number }[] {
  const map = new Map<string, { name: string; hex: string; count: number }>();
  products.forEach((p) => {
    const seen = new Set<string>();
    (p.colors ?? []).forEach((c) => {
      if (!c?.name) return;
      const key = c.name.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      const existing = map.get(key);
      if (existing) existing.count += 1;
      else map.set(key, { name: c.name, hex: c.hex || '#1A5276', count: 1 });
    });
  });
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL', '4XL'];

/** Unique sizes from real product data, with piece counts. */
function extractSizes(products: Product[]): { name: string; count: number }[] {
  const map = new Map<string, number>();
  products.forEach((p) => {
    new Set(p.sizes ?? []).forEach((s) => {
      if (s) map.set(s, (map.get(s) ?? 0) + 1);
    });
  });
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => {
      const rankA = SIZE_ORDER.indexOf(a.name.toUpperCase());
      const rankB = SIZE_ORDER.indexOf(b.name.toUpperCase());
      if (rankA !== -1 || rankB !== -1) {
        return (rankA === -1 ? SIZE_ORDER.length : rankA) - (rankB === -1 ? SIZE_ORDER.length : rankB);
      }
      return a.name.localeCompare(b.name, undefined, { numeric: true });
    });
}

/**
 * Round-Robin / Curated Mix interleaving.
 * Groups products by category then flattens one-from-each cyclically.
 * Fills the first PAGE_SIZE slots. Remaining products are in original order.
 */
function curatedInterleave(products: Product[], limit: number): Product[] {
  if (products.length === 0) return [];

  const groups = new Map<string, Product[]>();
  products.forEach((p) => {
    const key = p.cat ?? '__none__';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(p);
  });

  const buckets = Array.from(groups.values());
  const interleaved: Product[] = [];
  let idx = 0;

  while (interleaved.length < limit) {
    let added = false;
    for (const bucket of buckets) {
      if (idx < bucket.length && interleaved.length < limit) {
        interleaved.push(bucket[idx]);
        added = true;
      }
    }
    if (!added) break;
    idx++;
  }

  // Append remaining products (not already in interleaved) in original order
  const interleavedIds = new Set(interleaved.map((p) => p._id));
  const rest = products.filter((p) => !interleavedIds.has(p._id));

  return [...interleaved, ...rest];
}

const PAGE_SIZE = 12;

/** Trigger a subtle haptic pulse on supported mobile browsers */
function haptic(ms = 10) {
  if (typeof window !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(ms);
  }
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function ShopClient({ initialProducts = [] }: { initialProducts: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const convert = useCurrencyStore((s) => s.convert);

  // Real price bounds from the fetched products, in naira.
  const priceBounds = useMemo(() => {
    const prices = initialProducts.map((p) => p.price ?? 0).filter((v) => v > 0);
    if (prices.length === 0) return { min: 0, max: 0 };
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [initialProducts]);

  // Read URL params for SEO-friendly state
  const urlCategory = searchParams?.get('category') ?? 'all';
  const urlFitRaw = searchParams?.get('fit') ?? 'any';
  const urlSearch = searchParams?.get('search') ?? '';
  const urlPage = parseInt(searchParams?.get('page') ?? '1', 10);
  const urlColor = searchParams?.get('color') ?? '';
  const urlSize = searchParams?.get('size') ?? '';
  const urlMaxPriceRaw = parseInt(searchParams?.get('maxPrice') ?? '', 10);
  const urlSortRaw = searchParams?.get('sort') ?? 'featured';

  const [activeCategory, setActiveCategory] = useState<string>(urlCategory);
  const [activeFit, setActiveFit] = useState<FitKind>(
    urlFitRaw === 'made' || urlFitRaw === 'ready' ? urlFitRaw : 'any'
  );
  const [searchQuery, setSearchQuery] = useState<string>(urlSearch);
  const [activeColor, setActiveColor] = useState<string>(urlColor);
  const [activeSize, setActiveSize] = useState<string>(urlSize);
  const [maxPrice, setMaxPrice] = useState<number | null>(
    Number.isFinite(urlMaxPriceRaw) && urlMaxPriceRaw > 0 ? urlMaxPriceRaw : null
  );
  const [sortOrder, setSortOrder] = useState<SortOrder>(
    urlSortRaw === 'price_asc' || urlSortRaw === 'price_desc' ? urlSortRaw : 'featured'
  );
  const [visibleCount, setVisibleCount] = useState<number>(
    (Number.isFinite(urlPage) && urlPage > 0 ? urlPage : 1) * PAGE_SIZE
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // Dynamic filter options derived from product data
  const dynamicCategories = useMemo(() => extractCategories(initialProducts), [initialProducts]);
  const colorOptions = useMemo(() => extractColors(initialProducts), [initialProducts]);
  const sizeOptions = useMemo(() => extractSizes(initialProducts), [initialProducts]);

  const currentFilters = useCallback(
    (overrides: Partial<FilterState> = {}): FilterState => ({
      category: activeCategory,
      fit: activeFit,
      search: searchQuery,
      color: activeColor,
      size: activeSize,
      maxPrice,
      sort: sortOrder,
      ...overrides,
    }),
    [activeCategory, activeFit, searchQuery, activeColor, activeSize, maxPrice, sortOrder]
  );

  // ── Update URL when filters change ──────────────────────────────────────
  const syncUrl = useCallback(
    (filters: FilterState, page: number) => {
      const params = new URLSearchParams();
      if (filters.category !== 'all') params.set('category', filters.category);
      if (filters.fit !== 'any') params.set('fit', filters.fit);
      if (filters.search) params.set('search', filters.search);
      if (filters.color) params.set('color', filters.color);
      if (filters.size) params.set('size', filters.size);
      if (filters.maxPrice !== null) params.set('maxPrice', String(filters.maxPrice));
      if (filters.sort !== 'featured') params.set('sort', filters.sort);
      if (page > 1) params.set('page', String(page));
      const query = params.toString();
      router.replace(`${pathname}${query ? `?${query}` : ''}`, { scroll: false });
    },
    [router, pathname]
  );

  /** Apply a filter change, reset to the first page, and sync the URL. */
  const applyFilters = (overrides: Partial<FilterState>) => {
    const next = currentFilters(overrides);
    if (overrides.category !== undefined) setActiveCategory(overrides.category);
    if (overrides.fit !== undefined) setActiveFit(overrides.fit);
    if (overrides.search !== undefined) setSearchQuery(overrides.search);
    if (overrides.color !== undefined) setActiveColor(overrides.color);
    if (overrides.size !== undefined) setActiveSize(overrides.size);
    if (overrides.maxPrice !== undefined) setMaxPrice(overrides.maxPrice);
    if (overrides.sort !== undefined) setSortOrder(overrides.sort);
    setVisibleCount(PAGE_SIZE);
    syncUrl(next, 1);
  };

  const handleCategoryChange = (cat: string) => {
    haptic();
    applyFilters({ category: cat });
  };

  const handleFitChange = (fit: FitKind) => {
    haptic();
    applyFilters({ fit });
  };

  const handleSearchChange = (val: string) => {
    applyFilters({ search: val });
  };

  const handleColorChange = (color: string) => {
    haptic();
    applyFilters({ color: activeColor === color ? '' : color });
  };

  const handleSizeChange = (size: string) => {
    haptic();
    applyFilters({ size: activeSize === size ? '' : size });
  };

  const handleMaxPriceChange = (value: number) => {
    applyFilters({ maxPrice: value >= priceBounds.max ? null : value });
  };

  const handleSortChange = (sort: SortOrder) => {
    setSortOrder(sort);
    syncUrl(currentFilters({ sort }), Math.max(1, Math.ceil(visibleCount / PAGE_SIZE)));
  };

  const clearFilters = () => {
    haptic();
    setActiveCategory('all');
    setActiveFit('any');
    setSearchQuery('');
    setActiveColor('');
    setActiveSize('');
    setMaxPrice(null);
    setSortOrder('featured');
    setVisibleCount(PAGE_SIZE);
    syncUrl(
      { category: 'all', fit: 'any', search: '', color: '', size: '', maxPrice: null, sort: 'featured' },
      1
    );
  };

  const handleLoadMore = () => {
    const nextCount = visibleCount + PAGE_SIZE;
    setVisibleCount(nextCount);
    const nextPage = Math.ceil(nextCount / PAGE_SIZE);
    syncUrl(currentFilters(), nextPage);
  };

  const hasActiveFilters =
    activeCategory !== 'all' ||
    activeFit !== 'any' ||
    Boolean(searchQuery) ||
    Boolean(activeColor) ||
    Boolean(activeSize) ||
    maxPrice !== null ||
    sortOrder !== 'featured';

  // ── Filter & Sort ────────────────────────────────────────────────────────
  // Every filter except Fit, so the Fit counts below stay honest while a
  // fit is selected. Fit itself comes from the Sanity sizes array only:
  // Bespoke in sizes is Made to Measure, a standard size is Ready to Wear.
  const matchesOtherFilters = useCallback(
    (p: Product) => {
      const matchesCat = activeCategory === 'all' || p.cat === activeCategory;
      const matchesSearch =
        !searchQuery ||
        p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.desc?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.cat?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesColor =
        !activeColor ||
        (p.colors ?? []).some((c) => c.name?.toLowerCase() === activeColor.toLowerCase());
      const matchesSize = !activeSize || (p.sizes ?? []).includes(activeSize);
      const matchesPrice = maxPrice === null || (p.price ?? 0) <= maxPrice;
      return matchesCat && matchesSearch && matchesColor && matchesSize && matchesPrice;
    },
    [activeCategory, searchQuery, activeColor, activeSize, maxPrice]
  );

  const fitCounts = useMemo(() => {
    const pool = initialProducts.filter(matchesOtherFilters);
    return {
      any: pool.length,
      made: pool.filter((p) => matchesFit(p.sizes, 'made')).length,
      ready: pool.filter((p) => matchesFit(p.sizes, 'ready')).length,
    };
  }, [initialProducts, matchesOtherFilters]);

  const filteredAndSorted = useMemo(() => {
    let result = initialProducts.filter(
      (p) => matchesOtherFilters(p) && matchesFit(p.sizes, activeFit)
    );

    if (sortOrder === 'price_asc') result = [...result].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    else if (sortOrder === 'price_desc') result = [...result].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    else if (
      activeCategory === 'all' &&
      activeFit === 'any' &&
      !searchQuery &&
      !activeColor &&
      !activeSize &&
      maxPrice === null
    ) {
      // "featured" uses the curated interleave only on the unfiltered collection
      result = curatedInterleave(result, PAGE_SIZE);
    }

    return result;
  }, [initialProducts, matchesOtherFilters, activeCategory, activeFit, searchQuery, activeColor, activeSize, maxPrice, sortOrder]);

  const emptyTrackedRef = useRef<string>('');
  useEffect(() => {
    if (initialProducts.length > 0 && filteredAndSorted.length === 0) {
      // Once per filter combination, and never send the raw search term.
      const key = [
        activeCategory,
        activeFit,
        searchQuery.trim().toLowerCase(),
        activeColor,
        activeSize,
        maxPrice ?? '',
      ].join('|');
      if (emptyTrackedRef.current === key) return;
      emptyTrackedRef.current = key;
      trackEvent('empty_results', {
        page_path: '/shop',
        category: activeCategory,
        has_search_term: Boolean(searchQuery.trim()),
      });
    }
  }, [initialProducts.length, filteredAndSorted.length, activeCategory, activeFit, searchQuery, activeColor, activeSize, maxPrice]);

  const visibleProducts = filteredAndSorted.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSorted.length;
  const priceStep = priceBounds.max - priceBounds.min > 20000 ? 1000 : 500;
  const maxPriceLabel = (() => {
    const c = convert(maxPrice ?? priceBounds.max);
    return `${c.symbol}${Math.round(c.value).toLocaleString()}`;
  })();

  const openStylist = (source: string = 'toolbar') => {
    trackEvent('ai_stylist_open', { page_path: '/shop', source });
    setIsQuizOpen(true);
  };

  // ─── Render ──────────────────────────────────────────────────────────────
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <div className="pt-[clamp(104px,12vh,132px)]">
        {/* ── Compact header band ─────────────────────────────────────── */}
        <div className="bg-vee-navy-deep text-white">
          <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm">
              <Link href="/" className="text-vee-line underline-offset-4 hover:text-white hover:underline">
                Home
              </Link>
              <span aria-hidden="true" className="text-vee-line">/</span>
              <span aria-current="page" className="font-semibold">Shop</span>
            </nav>
            <h1 className="text-3xl font-bold leading-tight tracking-tight lg:text-4xl">
              The Collection
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-vee-line">
              Pieces made to your measurements, alongside ready-to-wear essentials.
              Every commission includes a fitting at no charge.
            </p>
            <p className="mt-3 text-sm font-semibold">
              {initialProducts.length > 0
                ? `${initialProducts.length} piece${initialProducts.length !== 1 ? 's' : ''} in the collection`
                : 'The collection is being updated.'}
            </p>
          </div>
        </div>

        {/* ── Toolbar: result count, stylist, mobile filter toggle ────── */}
        <div className="border-b border-vee-line-soft">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-3 px-5 py-3 sm:px-8 lg:px-10">
            <p className="text-sm font-semibold text-vee-charcoal" aria-live="polite">
              Showing {visibleProducts.length} of {filteredAndSorted.length} piece
              {filteredAndSorted.length !== 1 ? 's' : ''}
            </p>
            <div className="ml-auto flex flex-wrap items-center gap-2">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="min-h-[44px] rounded-vee px-3 text-sm font-semibold text-vee-navy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
                >
                  Clear all filters
                </button>
              )}
              <button
                type="button"
                onClick={() => openStylist('toolbar')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-vee border border-vee-navy px-4 text-sm font-semibold text-vee-navy transition-colors hover:bg-vee-wash focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
              >
                <Sparkles size={16} aria-hidden="true" />
                AI stylist
              </button>
              <button
                type="button"
                id="mobile-filter-toggle"
                aria-expanded={mobileFiltersOpen}
                onClick={() => { haptic(8); setMobileFiltersOpen((o) => !o); }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-vee bg-vee-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy lg:hidden"
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                {mobileFiltersOpen ? 'Hide filters' : 'Filters'}
              </button>
            </div>
          </div>
        </div>

        {/* ── Main layout: filters + grid ─────────────────────────────── */}
        <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
            {/* ── Filters ─────────────────────────────────────────────── */}
            <aside
              className={`${
                mobileFiltersOpen ? 'flex' : 'hidden'
              } w-full shrink-0 flex-col gap-8 lg:sticky lg:top-[120px] lg:flex lg:w-60`}
              aria-label="Shop filters"
            >
              {/* Search */}
              <div>
                <label htmlFor="shop-search" className="mb-2 block text-sm font-semibold text-vee-charcoal">
                  Search
                </label>
                <div className="relative">
                  <Search
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-vee-slate-500"
                  />
                  <input
                    id="shop-search"
                    type="text"
                    placeholder="Search the collection"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="min-h-[44px] w-full rounded-vee border border-vee-line bg-white py-2 pl-10 pr-11 text-sm text-vee-charcoal placeholder:text-vee-slate-500 focus:border-vee-navy focus:outline-none focus:ring-2 focus:ring-vee-navy"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange('')}
                      aria-label="Clear search"
                      className="absolute right-0 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center text-vee-slate-500 hover:text-vee-navy"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category */}
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-vee-charcoal">Category</legend>
                <div className="flex flex-col">
                  <CategoryItem
                    label="All pieces"
                    isActive={activeCategory === 'all'}
                    onClick={() => handleCategoryChange('all')}
                    count={initialProducts.length}
                  />
                  {dynamicCategories.map((cat) => (
                    <CategoryItem
                      key={cat}
                      label={formatCategoryLabel(cat)}
                      isActive={activeCategory === cat}
                      onClick={() => handleCategoryChange(cat)}
                      count={initialProducts.filter((p) => p.cat === cat).length}
                    />
                  ))}
                </div>
              </fieldset>

              {/* Fit: Made to Measure versus Ready to Wear, from Sanity sizes */}
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-vee-charcoal">Fit</legend>
                <div className="flex flex-col">
                  <CategoryItem
                    label="Any fit"
                    isActive={activeFit === 'any'}
                    onClick={() => handleFitChange('any')}
                    count={fitCounts.any}
                  />
                  <CategoryItem
                    label="Made to Measure"
                    isActive={activeFit === 'made'}
                    onClick={() => handleFitChange('made')}
                    count={fitCounts.made}
                  />
                  <CategoryItem
                    label="Ready to Wear"
                    isActive={activeFit === 'ready'}
                    onClick={() => handleFitChange('ready')}
                    count={fitCounts.ready}
                  />
                </div>
                <p className="mt-2 px-3 text-xs leading-relaxed text-vee-slate-500">
                  A piece offered both ways appears in both.
                </p>
              </fieldset>

              {/* Colour */}
              {colorOptions.length > 0 && (
                <fieldset>
                  <legend className="mb-2 text-sm font-semibold text-vee-charcoal">Colour</legend>
                  <div className="flex flex-col">
                    {colorOptions.map((color) => {
                      const isActive = activeColor.toLowerCase() === color.name.toLowerCase();
                      return (
                        <button
                          key={color.name}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => handleColorChange(color.name)}
                          className={`flex min-h-[44px] w-full items-center gap-3 rounded-vee px-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy ${
                            isActive
                              ? 'bg-vee-wash font-semibold text-vee-navy-deep'
                              : 'text-vee-slate-700 hover:bg-vee-wash-soft'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="h-5 w-5 shrink-0 rounded-full border border-vee-line"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span className="flex-1">{color.name}</span>
                          <span className="text-xs text-vee-slate-500">{color.count}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {/* Size */}
              {sizeOptions.length > 0 && (
                <fieldset>
                  <legend className="mb-2 text-sm font-semibold text-vee-charcoal">Size</legend>
                  <div className="flex flex-wrap gap-2">
                    {sizeOptions.map((size) => {
                      const isActive = activeSize === size.name;
                      return (
                        <button
                          key={size.name}
                          type="button"
                          aria-pressed={isActive}
                          aria-label={`Size ${size.name}, ${size.count} piece${size.count !== 1 ? 's' : ''}`}
                          onClick={() => handleSizeChange(size.name)}
                          className={`min-h-[44px] min-w-[44px] rounded-vee border px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy ${
                            isActive
                              ? 'border-vee-navy bg-vee-navy text-white'
                              : 'border-vee-line bg-white text-vee-slate-700 hover:border-vee-navy hover:text-vee-navy'
                          }`}
                        >
                          {size.name}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {/* Max price */}
              {priceBounds.max > priceBounds.min && (
                <div>
                  <label htmlFor="shop-max-price" className="mb-2 block text-sm font-semibold text-vee-charcoal">
                    Maximum price
                  </label>
                  <input
                    id="shop-max-price"
                    type="range"
                    min={priceBounds.min}
                    max={priceBounds.max}
                    step={priceStep}
                    value={maxPrice ?? priceBounds.max}
                    onChange={(e) => handleMaxPriceChange(Number(e.target.value))}
                    className="min-h-[44px] w-full accent-vee-navy"
                  />
                  <p className="text-sm text-vee-slate-700">
                    {maxPrice === null ? 'Any price' : `Up to ${maxPriceLabel}`}
                  </p>
                </div>
              )}

              {/* Sort */}
              <div>
                <label htmlFor="shop-sort" className="mb-2 block text-sm font-semibold text-vee-charcoal">
                  Sort by
                </label>
                <div className="relative">
                  <select
                    id="shop-sort"
                    value={sortOrder}
                    onChange={(e) => handleSortChange(e.target.value as SortOrder)}
                    className="min-h-[44px] w-full cursor-pointer appearance-none rounded-vee border border-vee-line bg-white py-2 pl-3 pr-10 text-sm text-vee-charcoal focus:border-vee-navy focus:outline-none focus:ring-2 focus:ring-vee-navy"
                  >
                    <option value="featured">Recommended</option>
                    <option value="price_asc">Price: low to high</option>
                    <option value="price_desc">Price: high to low</option>
                  </select>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-vee-slate-500"
                  />
                </div>
              </div>
            </aside>

            {/* ── Product grid ────────────────────────────────────────── */}
            <div className="min-w-0 flex-1">
              {searchQuery && (
                <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-vee-slate-700">
                  <span>
                    Results for <span className="font-semibold text-vee-charcoal">“{searchQuery}”</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSearchChange('')}
                    className="min-h-[44px] rounded-vee px-2 font-semibold text-vee-navy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
                  >
                    Clear search
                  </button>
                </div>
              )}

              {filteredAndSorted.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6 2xl:grid-cols-4">
                    {visibleProducts.flatMap((product, index) => {
                      const price = convert(product.price ?? 0);
                      const card = (
                        <ProductCard
                          key={product._id}
                          name={product.name}
                          href={`/shop/product/${product.slug}`}
                          priceLabel={`${price.symbol}${Math.round(price.value).toLocaleString()}`}
                          tag={product.tag}
                          description={product.desc}
                          fitLine={getFitProfile(product.sizes).fitLine || undefined}
                          imageSrc={product.src}
                          imageAlt={`${product.name}, Vee Clothing Company`}
                          onQuickView={() => {
                            trackEvent('quick_view_open', {
                              page_path: '/shop',
                              item_name: product.name,
                              source: 'quick_add',
                            });
                            useQuickViewStore.getState().openQuickView(product);
                          }}
                        />
                      );
                      const breaks = [];
                      if (index === 5 && visibleProducts.length > 6) {
                        breaks.push(
                          <section
                            key="break-fitting"
                            className="col-span-full rounded-vee bg-vee-navy-deep px-6 py-8 text-white sm:px-8 lg:py-10"
                          >
                            <h2 className="max-w-xl text-2xl font-bold leading-tight tracking-tight lg:text-3xl">
                              Not between sizes. Just your size.
                            </h2>
                            <p className="mt-3 max-w-xl text-base leading-relaxed text-vee-line">
                              Every bespoke piece starts with a fitting.
                            </p>
                            <div className="mt-6">
                              <Button
                                href={VEE_WHATSAPP_CHAT}
                                external
                                variant="inverse"
                                data-analytics-position="shop-grid-fitting"
                              >
                                Book a fitting
                              </Button>
                            </div>
                          </section>
                        );
                      }
                      if (index === 11 && visibleProducts.length > 12) {
                        breaks.push(
                          <section
                            key="break-stylist"
                            className="col-span-full rounded-vee border border-vee-line-soft bg-vee-cream px-6 py-8 sm:px-8 lg:py-10"
                          >
                            <h2 className="max-w-xl text-2xl font-bold leading-tight tracking-tight text-vee-charcoal lg:text-3xl">
                              Not sure what to wear?
                            </h2>
                            <p className="mt-3 max-w-xl text-base leading-relaxed text-vee-slate-700">
                              Tell our AI stylist about the occasion and get a look put
                              together for you.
                            </p>
                            <div className="mt-6">
                              <button
                                type="button"
                                onClick={() => openStylist('grid_panel')}
                                className="inline-flex min-h-[44px] items-center gap-2 rounded-vee bg-vee-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
                              >
                                <Sparkles size={16} aria-hidden="true" />
                                Try the stylist
                              </button>
                            </div>
                          </section>
                        );
                      }
                      return [card, ...breaks];
                    })}
                  </div>

                  {hasMore && (
                    <div className="mt-10 flex flex-col items-center gap-3">
                      <button
                        type="button"
                        id="shop-load-more"
                        onClick={handleLoadMore}
                        className="min-h-[44px] rounded-vee border border-vee-navy px-8 py-3 text-sm font-semibold text-vee-navy transition-colors hover:bg-vee-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
                      >
                        Load more pieces, {filteredAndSorted.length - visibleCount} remaining
                      </button>
                      <p className="text-sm text-vee-slate-600">
                        Showing {visibleCount} of {filteredAndSorted.length}
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div className="rounded-vee border border-vee-line-soft bg-vee-cream px-6 py-14 text-center">
                  <h2 className="mb-3 text-xl font-bold text-vee-charcoal">
                    Nothing matches all of that
                  </h2>
                  <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-vee-slate-700">
                    Raise the price or remove a filter. We can also make it for you.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button onClick={clearFilters}>Clear filters</Button>
                    <Button onClick={clearFilters} variant="outline">View all pieces</Button>
                    <Button href="/services/business?from=shop-empty" variant="outline">
                      Business services
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Commission banner ───────────────────────────────────────── */}
        <section className="bg-vee-cream">
          <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold leading-tight tracking-tight text-vee-charcoal lg:text-3xl">
                Commission a piece
              </h2>
              <p className="mt-3 text-base leading-relaxed text-vee-slate-700">
                Tell us the piece you have in mind on WhatsApp. We will talk through the
                fabric, the fit and the price before anything is cut.
              </p>
              <div className="mt-6">
                <Button
                  href={VEE_WHATSAPP_CHAT}
                  external
                  data-analytics-position="shop-commission"
                >
                  Message us on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <RecentlyViewed />

      {/* The Quiz Modal */}
      <StyleQuiz
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        products={initialProducts}
      />
    </main>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function CategoryItem({
  label,
  isActive,
  onClick,
  count,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
  count: number;
}) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-vee px-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy ${
        isActive
          ? 'bg-vee-wash font-semibold text-vee-navy-deep'
          : 'text-vee-slate-700 hover:bg-vee-wash-soft'
      }`}
    >
      <span>{label}</span>
      <span className="text-xs text-vee-slate-500">{count}</span>
    </button>
  );
}
