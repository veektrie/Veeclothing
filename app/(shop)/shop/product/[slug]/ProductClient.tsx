'use client';
import { trackEvent } from '@/lib/analytics';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Check, MessageSquare, Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCartStore } from '@/store/useCartStore';
import { useRecentlyViewedStore } from '@/store/useRecentlyViewedStore';
import RecentlyViewed from '@/components/RecentlyViewed';
import { BLUR_DATA_URL } from '@/lib/imageUtils';
import SizeGuideModal from '@/components/SizeGuideModal';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { useMeasurementStore } from '@/store/useMeasurementStore';
import MeasurementWizard from '@/components/MeasurementWizard';
import ProductCard from '@/components/redesign/ProductCard';
import Section from '@/components/redesign/Section';
import { getFitProfile } from '@/lib/fitProfile';

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Capitalise a raw Sanity category value for display */
function formatCategoryLabel(cat: string): string {
    const map: Record<string, string> = {
        suits: 'Suits',
        corporate: 'Corporate',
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

/** Build a WhatsApp commission message pre-filled with the product name */
function buildCommissionUrl(productName: string, slug: string, measurements?: Record<string, string>): string {
    let msg = `Hello, I'd like to commission a bespoke version of "${productName}".\n\nProduct link: https://www.veeclothingcompany.com/shop/product/${slug}`;
    if (measurements && Object.keys(measurements).length > 0) {
        msg += `\n\nMy Attached Measurements:\n`;
        for (const [key, val] of Object.entries(measurements)) {
            if (val) msg += `- ${key}: ${val}cm\n`;
        }
    }
    return `https://wa.me/2348103031020?text=${encodeURIComponent(msg)}`;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function ProductClient({ product, relatedProducts, complementaryProducts }: { product: any; relatedProducts: any[]; complementaryProducts?: any[] }) {
    const fitProfile = getFitProfile(product.sizes);
    const [selectedSize, setSelectedSize] = useState<string>(
        fitProfile.bespokeOnly ? 'Bespoke' : product.sizes?.[0] || ''
    );
    const [selectedColor, setSelectedColor] = useState<any>(product.colors?.[0] || null);
    const [activeImage, setActiveImage] = useState<string>(product.src || '');
    const [hasMonogram, setHasMonogram] = useState(false);
    const [monogramText, setMonogramText] = useState('');
    const [isAdding, setIsAdding] = useState(false);
    const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
    const [isWizardOpen, setIsWizardOpen] = useState(false);
    const [pendingAddToCart, setPendingAddToCart] = useState(false);
    const [pendingBuyNow, setPendingBuyNow] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { hasProfile, measurements } = useMeasurementStore();

    const allImages = [product.src, ...(product.gallery || [])].filter(Boolean);

    const { toggleItem, hasItem } = useWishlistStore();
    // Wait for Zustand persist to hydrate before reading wishlist state
    const isWishlisted = mounted && hasItem(product._id);

    const addItem = useCartStore((state) => state.addItem);
    const addRecentlyViewed = useRecentlyViewedStore((state) => state.addRecentlyViewed);
    const { convert } = useCurrencyStore();

    useEffect(() => {
        setMounted(true);
        if (product) addRecentlyViewed(product);
    }, [product, addRecentlyViewed]);

    const handleAddToCart = (isBuyNow = false) => {
        if (product.sizes?.length > 0 && !selectedSize) {
            toast.error('Please select a size first.');
            return;
        }
        if (product.colors?.length > 0 && !selectedColor) {
            toast.error('Please select a color first.');
            return;
        }
        if (hasMonogram && (!monogramText || monogramText.length > 3)) {
            toast.error('Please enter 1-3 initials for monogramming.');
            return;
        }

        if (selectedSize?.toLowerCase() === 'bespoke' && !hasProfile) {
            toast('Please provide your bespoke measurements (or skip).', { icon: '📏' });
            if (isBuyNow) setPendingBuyNow(true);
            else setPendingAddToCart(true);
            setIsWizardOpen(true);
            return;
        }

        performAddToCart(isBuyNow);
    };

    const performAddToCart = (isBuyNow = false) => {
        setIsAdding(true);
        addItem({
            id: product._id,
            name: product.name,
            price: hasMonogram ? product.price + 15000 : product.price,
            image: product.src,
            quantity: 1,
            size: selectedSize,
            color: selectedColor?.name,
            monogramText: hasMonogram ? monogramText.toUpperCase() : undefined,
            measurements: (selectedSize?.toLowerCase() === 'bespoke' && useMeasurementStore.getState().hasProfile) ? (useMeasurementStore.getState().measurements as any) : undefined,
        });
        trackEvent('add_to_cart', { page_path: window.location.pathname, item_name: product.name, source: isBuyNow ? 'buy_now' : 'product_page' });
        toast.success(`${product.name} added to your cart.`);
        setTimeout(() => {
            setIsAdding(false);
            if (isBuyNow) useCartStore.getState().setIsOpen(true);
        }, 600);
    };

    const blurUrl = BLUR_DATA_URL;
    const commissionUrl = buildCommissionUrl(product.name, product.slug ?? '', hasProfile ? (measurements as any) : undefined);
    const price = convert(product.price ?? 0);
    const priceLabel = `${price.symbol}${Math.round(price.value).toLocaleString()}`;
    const selectedSizeSoldOut = Boolean(product.soldOutSizes?.includes(selectedSize));

    const detailRows: { label: string; value: string }[] = [];
    if (product.cat) detailRows.push({ label: 'Category', value: formatCategoryLabel(product.cat) });
    if (product.colors?.length > 0) {
        detailRows.push({
            label: 'Colours',
            value: product.colors.map((c: any) => c.name).filter(Boolean).join(', '),
        });
    }
    if (product.sizes?.length > 0) {
        detailRows.push({
            label: 'Sizes',
            value: fitProfile.bespokeOnly ? 'Bespoke only, cut to your measurements' : product.sizes.join(', '),
        });
    }

    const renderCard = (item: any) => {
        const itemPrice = convert(item.price ?? 0);
        return (
            <ProductCard
                key={item._id}
                name={item.name}
                href={`/shop/product/${item.slug}`}
                priceLabel={`${itemPrice.symbol}${Math.round(itemPrice.value).toLocaleString()}`}
                tag={item.tag}
                description={item.desc}
                fitLine={getFitProfile(item.sizes).fitLine || undefined}
                imageSrc={item.src}
                imageAlt={`${item.name}, Vee Clothing Company`}
            />
        );
    };

    return (
        <main className="min-h-screen overflow-x-hidden bg-white">
            <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-[clamp(104px,12vh,132px)] sm:px-8 lg:px-10">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm">
                    <Link href="/" className="text-vee-slate-600 underline-offset-4 hover:text-vee-navy hover:underline">
                        Home
                    </Link>
                    <span aria-hidden="true" className="text-vee-slate-500">/</span>
                    <Link href="/shop" className="text-vee-slate-600 underline-offset-4 hover:text-vee-navy hover:underline">
                        Shop
                    </Link>
                    {product.cat && (
                        <>
                            <span aria-hidden="true" className="text-vee-slate-500">/</span>
                            <Link
                                href={`/shop?category=${encodeURIComponent(product.cat)}`}
                                className="font-semibold text-vee-navy-deep underline-offset-4 hover:underline"
                            >
                                {formatCategoryLabel(product.cat)}
                            </Link>
                        </>
                    )}
                </nav>

                {/* Product grid */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* Gallery */}
                    <div className="flex flex-col gap-4">
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-vee border border-vee-line-soft bg-vee-wash">
                            {activeImage && (
                                <Image
                                    src={activeImage}
                                    alt={`${product.name}, Vee Clothing Company`}
                                    fill
                                    priority
                                    placeholder="blur"
                                    blurDataURL={blurUrl}
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            )}
                            {product.tag && (
                                <span className="absolute left-4 top-4 rounded-vee bg-vee-navy-deep px-3 py-1.5 text-xs font-semibold text-white">
                                    {product.tag}
                                </span>
                            )}
                        </div>

                        {allImages.length > 1 && (
                            <div className="flex gap-3 overflow-x-auto pb-2">
                                {allImages.map((img: string, idx: number) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => setActiveImage(img)}
                                        aria-label={`View photo ${idx + 1} of ${product.name}`}
                                        aria-pressed={activeImage === img}
                                        className={`relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-vee border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy ${
                                            activeImage === img
                                                ? 'border-vee-navy'
                                                : 'border-transparent opacity-70 hover:opacity-100'
                                        }`}
                                    >
                                        <Image
                                            src={img}
                                            alt={`${product.name}, view ${idx + 1}`}
                                            fill
                                            className="object-cover"
                                            sizes="80px"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Details */}
                    <div className="flex flex-col">
                        {product.cat && (
                            <p className="mb-2 text-sm text-vee-slate-600">
                                {formatCategoryLabel(product.cat)}
                            </p>
                        )}

                        <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-vee-charcoal lg:text-4xl">
                            {product.name}
                        </h1>

                        <div className="mb-6 flex items-center justify-between gap-4">
                            <p suppressHydrationWarning className="text-2xl font-bold text-vee-navy-deep">
                                {priceLabel}
                            </p>

                            {/* Wishlist toggle */}
                            <button
                                type="button"
                                id="product-wishlist-toggle"
                                aria-label={isWishlisted ? 'Remove from saved pieces' : 'Save this piece'}
                                aria-pressed={isWishlisted}
                                onClick={() => {
                                    toggleItem(product);
                                    toast(isWishlisted ? 'Removed from saved pieces' : 'Saved to your selection', {
                                        icon: isWishlisted ? '🗑' : '♡',
                                    });
                                }}
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy ${
                                    isWishlisted
                                        ? 'border-vee-gold bg-vee-cream text-vee-gold-deep'
                                        : 'border-vee-line bg-white text-vee-slate-500 hover:border-vee-navy hover:text-vee-navy'
                                }`}
                            >
                                <Heart size={20} fill={isWishlisted ? '#D4AF37' : 'none'} aria-hidden="true" />
                            </button>
                        </div>

                        {(product.longDesc || product.desc) && (
                            <p className="mb-8 text-base leading-relaxed text-vee-slate-700">
                                {product.longDesc || product.desc}
                            </p>
                        )}

                        {/* Colours */}
                        {product.colors?.length > 0 && (
                            <fieldset className="mb-8">
                                <legend className="mb-3 text-sm font-semibold text-vee-charcoal">
                                    Colour{selectedColor?.name ? `: ${selectedColor.name}` : ''}
                                </legend>
                                <div className="flex flex-wrap gap-3">
                                    {product.colors.map((color: any) => {
                                        const isSelected = selectedColor?.name === color.name;
                                        return (
                                            <button
                                                key={color.name}
                                                type="button"
                                                onClick={() => setSelectedColor(color)}
                                                aria-label={`Colour ${color.name}`}
                                                aria-pressed={isSelected}
                                                title={color.name}
                                                className={`flex h-11 w-11 items-center justify-center rounded-full transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy focus-visible:ring-offset-2 ${
                                                    isSelected
                                                        ? 'ring-2 ring-vee-navy ring-offset-2'
                                                        : 'ring-1 ring-vee-line hover:ring-vee-navy'
                                                }`}
                                                style={{ backgroundColor: color.hex }}
                                            >
                                                {isSelected && (
                                                    <Check
                                                        aria-hidden="true"
                                                        className={`h-4 w-4 ${['#FFFFFF', '#FDFEFE', '#F1C40F', '#F8FAFC'].includes(color.hex?.toUpperCase()) ? 'text-vee-charcoal' : 'text-white'}`}
                                                    />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </fieldset>
                        )}

                        {/* Bespoke only: no size to choose */}
                        {fitProfile.bespokeOnly && (
                            <div className="mb-8 rounded-vee border border-vee-line-soft bg-vee-wash-soft p-5">
                                <h2 className="text-base font-semibold text-vee-charcoal">
                                    Bespoke only, no size to choose
                                </h2>
                                <p className="mt-1 text-sm leading-relaxed text-vee-slate-700">
                                    We cut this piece to your measurements, so there is no size
                                    to choose. We contact you to book the fitting.
                                </p>
                            </div>
                        )}

                        {/* Sizes */}
                        {!fitProfile.bespokeOnly && product.sizes?.length > 0 && (
                            <fieldset className="mb-8">
                                <legend className="mb-3 text-sm font-semibold text-vee-charcoal">
                                    Size
                                </legend>
                                <div className="flex flex-wrap gap-2">
                                    {product.sizes.map((size: string) => {
                                        const isSoldOut = product.soldOutSizes?.includes(size);
                                        const isSelected = selectedSize === size;
                                        return (
                                            <button
                                                key={size}
                                                type="button"
                                                onClick={() => setSelectedSize(size)}
                                                aria-pressed={isSelected}
                                                aria-label={isSoldOut ? `Size ${size}, sold out` : `Size ${size}`}
                                                className={`min-h-[44px] min-w-[44px] rounded-vee border px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy ${
                                                    isSelected
                                                        ? 'border-vee-navy bg-vee-navy text-white'
                                                        : isSoldOut
                                                            ? 'border-vee-line-soft bg-vee-wash-soft text-vee-slate-500 line-through hover:border-vee-line'
                                                            : 'border-vee-line bg-white text-vee-slate-700 hover:border-vee-navy hover:text-vee-navy'
                                                }`}
                                            >
                                                {size}
                                            </button>
                                        );
                                    })}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSizeGuideOpen(true)}
                                    className="mt-2 min-h-[44px] rounded-vee px-1 text-sm font-semibold text-vee-navy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
                                >
                                    Size guide
                                </button>
                                {selectedSizeSoldOut && (
                                    <p className="mt-3 text-sm text-vee-slate-700">
                                        Size {selectedSize} is sold out. Ask us to notify you when it is
                                        back, or commission this piece in your measurements below.
                                    </p>
                                )}
                            </fieldset>
                        )}

                        {/* Monogram */}
                        <div className="mb-8 rounded-vee border border-vee-line-soft bg-vee-cream p-5">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-base font-semibold text-vee-charcoal">Monogram</h2>
                                    <p className="mt-1 text-sm text-vee-slate-700">
                                        Add up to 3 initials to this piece. Plus ₦15,000.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setHasMonogram(!hasMonogram)}
                                    aria-pressed={hasMonogram}
                                    aria-label="Add a monogram to this piece"
                                    className={`relative h-11 w-14 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy focus-visible:ring-offset-2 ${
                                        hasMonogram ? 'bg-vee-navy' : 'bg-vee-line'
                                    }`}
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-white transition-all ${
                                            hasMonogram ? 'left-[26px]' : 'left-1'
                                        }`}
                                    />
                                </button>
                            </div>

                            {hasMonogram && (
                                <div className="pt-4">
                                    <label htmlFor="monogram-initials" className="mb-2 block text-sm font-semibold text-vee-charcoal">
                                        Your initials, up to 3 letters
                                    </label>
                                    <input
                                        id="monogram-initials"
                                        type="text"
                                        maxLength={3}
                                        value={monogramText}
                                        onChange={(e) => setMonogramText(e.target.value.toUpperCase())}
                                        className="min-h-[44px] w-full rounded-vee border border-vee-line bg-white px-4 py-3 text-sm font-bold uppercase text-vee-charcoal placeholder:text-vee-slate-500 focus:border-vee-navy focus:outline-none focus:ring-2 focus:ring-vee-navy"
                                        placeholder="ABC"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        {selectedSizeSoldOut ? (
                            <div className="mb-8">
                                <button
                                    type="button"
                                    onClick={() => {
                                        toast.success('We will notify you when this size is back in stock.', { icon: '📩' });
                                    }}
                                    className="min-h-[52px] w-full rounded-vee border border-vee-navy bg-white px-8 py-4 text-sm font-semibold text-vee-navy transition-colors hover:bg-vee-wash focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
                                >
                                    Notify me when available
                                </button>
                            </div>
                        ) : (
                            <div className="mb-8 flex flex-col gap-3 sm:flex-row">
                                <button
                                    type="button"
                                    id="product-add-to-cart"
                                    onClick={() => handleAddToCart(false)}
                                    disabled={isAdding || (product.sizes?.length > 0 && !selectedSize)}
                                    className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-vee bg-vee-navy px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                                    {isAdding ? 'Adding...' : 'Add to cart'}
                                </button>

                                <button
                                    type="button"
                                    id="product-buy-now"
                                    onClick={() => handleAddToCart(true)}
                                    disabled={isAdding || (product.sizes?.length > 0 && !selectedSize)}
                                    className="flex min-h-[52px] flex-1 items-center justify-center rounded-vee bg-vee-navy-deep px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-vee-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy-deep disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Buy now
                                </button>
                            </div>
                        )}

                        {/* Commission panel */}
                        <div className="mb-10 rounded-vee border border-vee-line-soft bg-white p-5">
                            <h2 className="text-base font-semibold text-vee-charcoal">
                                Want this in your exact measurements?
                            </h2>
                            <p className="mt-1 text-sm leading-relaxed text-vee-slate-700">
                                Commission this piece on WhatsApp and we will work from your
                                measurements.
                            </p>
                            <a
                                href={commissionUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                id="product-commission-cta"
                                data-analytics-position="product-commission"
                                onClick={(e) => {
                                    if (!hasProfile) {
                                        e.preventDefault();
                                        setIsWizardOpen(true);
                                    }
                                }}
                                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-vee border border-vee-navy px-5 py-3 text-sm font-semibold text-vee-navy transition-colors hover:bg-vee-wash focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
                            >
                                <MessageSquare size={16} aria-hidden="true" />
                                Commission on WhatsApp
                            </a>

                            {mounted && hasProfile && (
                                <div className="mt-4 flex items-center justify-between gap-4 border-t border-vee-line-soft pt-4">
                                    <span className="flex items-center gap-2 text-sm font-semibold text-vee-navy-deep">
                                        <Check size={16} aria-hidden="true" />
                                        Using your saved measurement profile
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setIsWizardOpen(true)}
                                        className="min-h-[44px] rounded-vee px-2 text-sm font-semibold text-vee-navy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy"
                                    >
                                        Edit
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Features from Sanity */}
                        {product.features?.length > 0 && (
                            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {product.features.map((f: any, i: number) => (
                                    <div key={i} className="rounded-vee border border-vee-line-soft bg-vee-wash-soft p-4">
                                        <p className="mb-1 text-sm font-semibold text-vee-charcoal">
                                            {f.title}
                                        </p>
                                        <p className="text-sm leading-relaxed text-vee-slate-700">
                                            {f.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Plain details from data only */}
                        {detailRows.length > 0 && (
                            <div className="mb-10">
                                <h2 className="mb-3 text-lg font-bold text-vee-charcoal">Piece details</h2>
                                <dl className="divide-y divide-vee-line-soft border-y border-vee-line-soft">
                                    {detailRows.map((row) => (
                                        <div key={row.label} className="flex gap-4 py-3 text-sm">
                                            <dt className="w-24 shrink-0 font-semibold text-vee-charcoal">
                                                {row.label}
                                            </dt>
                                            <dd className="text-vee-slate-700">{row.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        )}

                        {/* Reviews from Sanity */}
                        {product.reviews && product.reviews.length > 0 && (
                            <div className="border-t border-vee-line-soft pt-8">
                                <h2 className="mb-6 text-xl font-bold text-vee-charcoal">
                                    Reviews ({product.reviews.length})
                                </h2>
                                <div className="space-y-6">
                                    {product.reviews.map((review: any, idx: number) => (
                                        <div key={idx} className="border-b border-vee-line-soft pb-6 last:border-0 last:pb-0">
                                            <div className="mb-2 flex flex-wrap items-center gap-2">
                                                <span className="text-sm font-bold text-vee-charcoal">
                                                    {review.reviewerName}
                                                </span>
                                                {review.isVerifiedPurchase && (
                                                    <span className="rounded-vee bg-vee-wash px-2 py-1 text-xs font-semibold text-vee-navy-deep">
                                                        Verified purchase
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm leading-relaxed text-vee-slate-700">
                                                {review.body}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>


            {/* What happens after you order, and the details */}
            <section className="mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
                {fitProfile.made && (
                    <div className="mb-14">
                        <h2 className="mb-8 text-2xl font-bold leading-tight tracking-tight text-vee-charcoal lg:text-3xl">
                            What happens after you order
                        </h2>
                        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                            {[
                                ['We talk', 'Your tailor asks how you will wear it and what you like.'],
                                ['We measure', '30 points, from shoulder pitch to the turn of your sleeve.'],
                                ['You try it on', 'A first fitting while the pieces are still loosely stitched.'],
                                ['You wear it', 'Ready in 10 working days or more, pressed and boxed.'],
                            ].map(([title, line], i) => (
                                <li key={title} className="rounded-vee border border-vee-line-soft bg-vee-cream p-5">
                                    <p className="text-sm font-bold text-vee-navy">{i + 1}</p>
                                    <h3 className="mt-2 text-base font-semibold text-vee-charcoal">{title}</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-vee-slate-700">{line}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                )}

                <h2 className="mb-4 text-2xl font-bold leading-tight tracking-tight text-vee-charcoal lg:text-3xl">
                    The details
                </h2>
                <div className="divide-y divide-vee-line-soft border-y border-vee-line-soft">
                    {(product.longDesc || product.desc || product.features?.length > 0) && (
                        <details className="group">
                            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-vee-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy [&::-webkit-details-marker]:hidden">
                                Cloth and cut
                                <span aria-hidden="true" className="text-vee-navy transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">+</span>
                            </summary>
                            <div className="max-w-3xl pb-5 text-sm leading-relaxed text-vee-slate-700">
                                {(product.longDesc || product.desc) && <p>{product.longDesc || product.desc}</p>}
                                {product.features?.length > 0 && (
                                    <ul className="mt-3 space-y-2">
                                        {product.features.map((f: any, i: number) => (
                                            <li key={i}><span className="font-semibold text-vee-charcoal">{f.title}.</span> {f.desc}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </details>
                    )}
                    {complementaryProducts && complementaryProducts.length > 0 && (
                        <details className="group">
                            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-vee-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy [&::-webkit-details-marker]:hidden">
                                How to wear it
                                <span aria-hidden="true" className="text-vee-navy transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">+</span>
                            </summary>
                            <p className="max-w-3xl pb-5 text-sm leading-relaxed text-vee-slate-700">
                                Pair it with {complementaryProducts.map((c: any) => c.name).filter(Boolean).join(', ')}.
                                See Wear it with below for the pieces themselves.
                            </p>
                        </details>
                    )}
                    <details className="group">
                        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-vee-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy [&::-webkit-details-marker]:hidden">
                            Fit changes and repairs
                            <span aria-hidden="true" className="text-vee-navy transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">+</span>
                        </summary>
                        <p className="max-w-3xl pb-5 text-sm leading-relaxed text-vee-slate-700">
                            You have 14 days after delivery for free small adjustments.
                            {fitProfile.made
                                ? ' Bespoke pieces also come with 3 years of free fit changes, repairs and pressing.'
                                : ''}
                        </p>
                    </details>
                    <details className="group">
                        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-vee-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy [&::-webkit-details-marker]:hidden">
                            Delivery
                            <span aria-hidden="true" className="text-vee-navy transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">+</span>
                        </summary>
                        <p className="max-w-3xl pb-5 text-sm leading-relaxed text-vee-slate-700">
                            Insured delivery to all 36 states. Suits travel in a canvas garment
                            bag on a shaped hanger, or in our navy box.
                        </p>
                    </details>
                    {(fitProfile.made || ['suits', 'bespoke', 'jacket', 'kaftan', 'agbada'].includes((product.cat || '').toLowerCase())) && (
                        <details className="group">
                            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-vee-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy [&::-webkit-details-marker]:hidden">
                                Looking after it
                                <span aria-hidden="true" className="text-vee-navy transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">+</span>
                            </summary>
                            <p className="max-w-3xl pb-5 text-sm leading-relaxed text-vee-slate-700">
                                Dry-clean no more than twice a year. Brush it after wear, steam
                                it lightly and rest it for 48 hours between wears.
                            </p>
                        </details>
                    )}
                </div>
            </section>

            {/* Complementary pieces */}
            {complementaryProducts && complementaryProducts.length > 0 && (
                <Section tone="cream" heading="Wear it with">
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
                        {complementaryProducts.map(renderCard)}
                    </div>
                </Section>
            )}

            {/* Related pieces */}
            {relatedProducts?.length > 0 && (
                <Section tone="white" heading="More like this">
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
                        {relatedProducts.map(renderCard)}
                    </div>
                </Section>
            )}

            <RecentlyViewed currentProductId={product._id} />

            {/* Size guide and measurement wizard */}
            <SizeGuideModal
                isOpen={sizeGuideOpen}
                onClose={() => setSizeGuideOpen(false)}
                category={product.cat}
            />
            <MeasurementWizard
                isOpen={isWizardOpen}
                onClose={(saved) => {
                    setIsWizardOpen(false);
                    if (pendingAddToCart || pendingBuyNow) {
                        performAddToCart(pendingBuyNow);
                        setPendingAddToCart(false);
                        setPendingBuyNow(false);
                    }
                }}
            />
        </main>
    );
}
