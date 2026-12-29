'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import Button from '@/components/redesign/Button';
import { PageHeader } from '@/components/redesign/PageParts';
import Reveal from '@/components/redesign/Reveal';
import { VEE_WHATSAPP_CHAT } from '@/lib/design-tokens';
import { useCartStore, type CartItem } from '@/store/useCartStore';

const GIFT_PACKAGING_PRICE = 15000;

const naira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

/** Short answers taken from the published FAQ. */
const beforeYouPay = [
    {
        title: 'Bespoke pieces',
        text: 'Consultation and measurement come before the final cloth is cut.',
    },
    {
        title: 'Delivery',
        text: 'Insured to all 36 states. Clients abroad can order too.',
    },
    {
        title: 'Small adjustments',
        text: 'Free for 14 days after delivery.',
    },
    {
        title: 'Paying from abroad',
        text: 'We accept naira, US dollars, pounds and euros.',
    },
];

const stepperButton =
    'flex h-11 w-11 items-center justify-center rounded-vee text-vee-navy motion-safe:transition-colors hover:bg-vee-wash focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line dark:hover:bg-white/10';

export default function CartPage() {
    const {
        items,
        addItem,
        decreaseQuantity,
        removeItem,
        setIsOpen,
        hasGiftPackaging,
        toggleGiftPackaging,
    } = useCartStore();
    const [isMounted, setIsMounted] = useState(false);

    // Prevent hydration mismatch: the bag lives in browser storage
    useEffect(() => {
        setIsMounted(true);
    }, []);

    const pieceCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const total = subtotal + (hasGiftPackaging ? GIFT_PACKAGING_PRICE : 0);

    // addItem also opens the bag drawer, which would cover this page.
    const increase = (item: CartItem) => {
        addItem(item);
        setIsOpen(false);
    };

    const subline = !isMounted
        ? 'Loading your bag.'
        : pieceCount === 0
            ? 'There is nothing in your bag yet.'
            : `${pieceCount} ${pieceCount === 1 ? 'piece' : 'pieces'} in your bag.`;

    return (
        <main className="min-h-screen overflow-x-hidden bg-white">
            <div className="pt-[clamp(104px,12vh,132px)]">
                <PageHeader crumb="Bag" title="Your bag" subline={subline} />

                <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
                    {!isMounted ? null : items.length === 0 ? (
                        <div className="rounded-vee border border-vee-line-soft bg-vee-cream px-6 py-14 text-center dark:border-white/10 dark:bg-white/5">
                            <h2 className="text-xl font-bold text-vee-charcoal">Nothing in here yet</h2>
                            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-vee-slate-700">
                                Find a suit, a kaftan or something for the weekend.
                            </p>
                            <div className="mt-8 flex flex-wrap justify-center gap-3">
                                <Button href="/shop">Shop the collection</Button>
                                <Button
                                    href={VEE_WHATSAPP_CHAT}
                                    external
                                    variant="outline"
                                    className="dark:border-vee-line dark:text-white dark:hover:bg-white/10"
                                    data-analytics-position="bag-empty"
                                >
                                    Start a commission on WhatsApp
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
                            {/* Bag items */}
                            <div className="min-w-0 lg:col-span-2">
                                <h2 className="sr-only">Pieces in your bag</h2>
                                <ul className="divide-y divide-vee-line-soft border-y border-vee-line-soft dark:divide-white/10 dark:border-white/10">
                                    {items.map((item) => {
                                        const options = [
                                            item.size && { label: 'Size', value: item.size },
                                            item.color && { label: 'Colour', value: item.color },
                                            item.monogramText && { label: 'Monogram', value: item.monogramText },
                                        ].filter(Boolean) as { label: string; value: string }[];

                                        return (
                                            <li
                                                key={`${item.id}-${item.size}-${item.color}-${item.monogramText}-${JSON.stringify(item.measurements ?? {})}`}
                                                className="group flex gap-4 py-6 sm:gap-6"
                                            >
                                                <div className="relative aspect-[4/5] w-24 shrink-0 self-start overflow-hidden rounded-vee bg-vee-wash dark:bg-white/5 sm:w-32">
                                                    {item.image ? (
                                                        <Image
                                                            src={item.image}
                                                            alt={item.name}
                                                            fill
                                                            sizes="(max-width: 640px) 96px, 128px"
                                                            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                                                        />
                                                    ) : null}
                                                </div>

                                                <div className="flex min-w-0 flex-1 flex-col">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <h3 className="min-w-0 break-words text-base font-bold leading-snug text-vee-charcoal sm:text-lg">
                                                            {item.name}
                                                        </h3>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeItem(item.id, item.size, item.color, item.monogramText, item.measurements)}
                                                            aria-label={`Remove ${item.name} from your bag`}
                                                            className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-vee text-vee-slate-600 motion-safe:transition-colors hover:text-vee-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line"
                                                        >
                                                            <Trash2 size={20} aria-hidden="true" />
                                                        </button>
                                                    </div>

                                                    {options.length > 0 && (
                                                        <dl className="mt-1 space-y-1 text-sm text-vee-slate-600 dark:text-vee-line">
                                                            {options.map((option) => (
                                                                <div key={option.label} className="flex gap-2">
                                                                    <dt>{option.label}:</dt>
                                                                    <dd className="min-w-0 break-words font-semibold text-vee-charcoal dark:text-white">
                                                                        {option.value}
                                                                    </dd>
                                                                </div>
                                                            ))}
                                                        </dl>
                                                    )}

                                                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                                                        <div
                                                            role="group"
                                                            aria-label={`Quantity of ${item.name}`}
                                                            className="flex items-center rounded-vee border border-vee-line dark:border-white/20"
                                                        >
                                                            <button
                                                                type="button"
                                                                onClick={() => decreaseQuantity(item.id, item.size, item.color, item.monogramText, item.measurements)}
                                                                aria-label={item.quantity > 1 ? `Reduce quantity of ${item.name}` : `Remove ${item.name} from your bag`}
                                                                className={stepperButton}
                                                            >
                                                                <Minus size={16} aria-hidden="true" />
                                                            </button>
                                                            <span aria-live="polite" className="min-w-[2rem] text-center text-sm font-bold text-vee-charcoal dark:text-white">
                                                                {item.quantity}
                                                            </span>
                                                            <button
                                                                type="button"
                                                                onClick={() => increase(item)}
                                                                aria-label={`Increase quantity of ${item.name}`}
                                                                className={stepperButton}
                                                            >
                                                                <Plus size={16} aria-hidden="true" />
                                                            </button>
                                                        </div>
                                                        <p className="text-base font-bold text-vee-navy-deep">
                                                            {naira(item.price * item.quantity)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                                <Link
                                    href="/shop"
                                    className="mt-4 inline-flex min-h-[44px] items-center rounded-vee text-sm font-semibold text-vee-navy underline underline-offset-4 hover:text-vee-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:text-vee-line dark:hover:text-white"
                                >
                                    Continue shopping
                                </Link>
                            </div>

                            {/* Summary */}
                            <aside
                                aria-labelledby="bag-summary-heading"
                                className="self-start rounded-vee border border-vee-line-soft bg-vee-cream p-5 dark:border-white/10 dark:bg-white/5 sm:p-6"
                            >
                                <h2 id="bag-summary-heading" className="text-xl font-bold text-vee-charcoal">
                                    Order total
                                </h2>

                                <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-vee border border-vee-line bg-white p-4 dark:border-white/20">
                                    <input
                                        type="checkbox"
                                        checked={hasGiftPackaging}
                                        onChange={toggleGiftPackaging}
                                        className="mt-0.5 h-5 w-5 shrink-0 accent-vee-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy focus-visible:ring-offset-2"
                                    />
                                    <span className="min-w-0">
                                        <span className="block text-sm font-semibold text-vee-charcoal dark:text-white">
                                            Add gift packaging, {naira(GIFT_PACKAGING_PRICE)}
                                        </span>
                                        <span className="mt-1 block text-sm leading-relaxed text-vee-slate-600 dark:text-vee-line">
                                            Signature box, acid-free tissue and a handwritten card.
                                        </span>
                                    </span>
                                </label>

                                <dl className="mt-6 space-y-3 text-sm text-vee-slate-700 dark:text-vee-line">
                                    <div className="flex justify-between gap-4">
                                        <dt>Pieces</dt>
                                        <dd className="font-semibold text-vee-charcoal dark:text-white">{naira(subtotal)}</dd>
                                    </div>
                                    {hasGiftPackaging && (
                                        <div className="flex justify-between gap-4">
                                            <dt>Gift packaging</dt>
                                            <dd className="font-semibold text-vee-charcoal dark:text-white">{naira(GIFT_PACKAGING_PRICE)}</dd>
                                        </div>
                                    )}
                                    <div className="flex justify-between gap-4">
                                        <dt>Delivery</dt>
                                        <dd className="text-right">Added at checkout</dd>
                                    </div>
                                    <div className="flex items-baseline justify-between gap-4 border-t border-vee-line pt-4 text-lg font-bold text-vee-charcoal dark:border-white/20 dark:text-white">
                                        <dt>Total before delivery</dt>
                                        <dd className="shrink-0 text-xl text-vee-navy-deep dark:text-white">{naira(total)}</dd>
                                    </div>
                                </dl>

                                <Button href="/checkout" className="mt-6 min-h-[52px] w-full">
                                    Go to checkout
                                </Button>

                                <p className="mt-2 text-center text-sm text-vee-slate-600">
                                    <Link
                                        href="/terms-and-conditions"
                                        className="inline-flex min-h-[44px] items-center rounded-vee underline underline-offset-4 hover:text-vee-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vee-navy dark:hover:text-white"
                                    >
                                        Terms and conditions apply
                                    </Link>
                                </p>
                            </aside>
                        </div>
                    )}

                    {isMounted && (
                        <section aria-labelledby="before-you-pay-heading" className="mt-12 lg:mt-16">
                            <h2
                                id="before-you-pay-heading"
                                className="text-2xl font-bold leading-tight tracking-tight text-vee-charcoal lg:text-3xl"
                            >
                                Before you pay
                            </h2>
                            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {beforeYouPay.map((tile, index) => (
                                    <Reveal key={tile.title} className="h-full" delay={index * 80}>
                                        <div className="h-full rounded-vee border border-vee-line-soft bg-white p-5 hover:border-vee-navy motion-safe:transition-colors dark:border-white/10 dark:hover:border-vee-line">
                                            <h3 className="text-base font-bold text-vee-navy-deep">{tile.title}</h3>
                                            <p className="mt-2 text-sm leading-relaxed text-vee-slate-700">{tile.text}</p>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </main>
    );
}
