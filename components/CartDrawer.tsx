'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Constants ──────────────────────────────────────────────────────────────

/** Threshold in base NGN. Adjust to match business rules. */
const FREE_DELIVERY_THRESHOLD = 1_000_000;

// ─── Component ───────────────────────────────────────────────────────────────

export default function CartDrawer() {
    const { items, isOpen, setIsOpen, addItem, decreaseQuantity, removeItem, hasGiftPackaging, toggleGiftPackaging } = useCartStore();
    const { convert } = useCurrencyStore();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => { setIsMounted(true); }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    }, [isOpen]);

    if (!isMounted) return null;

    const subtotal = items.reduce((t, i) => t + i.price * i.quantity, 0);
    const giftPackagingPrice = hasGiftPackaging ? 15000 : 0;
    const total = subtotal + giftPackagingPrice;
    const itemCount = items.reduce((t, i) => t + i.quantity, 0);

    // ── Shared inner content ─────────────────────────────────────────────────
    const inner = (
        <>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-black/[0.05] flex-shrink-0">
                <div>
                    <h2
                        style={{ fontFamily: 'Inter, sans-serif' }}
                        className="text-xl font-bold text-[#1C1C1E] leading-tight"
                    >
                        Your <span style={{ color: '#1A5276' }}>Selection.</span>
                    </h2>
                    {itemCount > 0 && (
                        <p className="text-[10px] text-[#94a3b8] tracking-[0.12em] uppercase mt-0.5"
                            style={{ fontFamily: 'Inter, sans-serif' }}>
                            {itemCount} piece{itemCount !== 1 ? 's' : ''}
                        </p>
                    )}
                </div>
                <button
                    id="cart-drawer-close"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close cart"
                    className="p-2 text-[#64748b] hover:text-[#1A5276] hover:bg-[#F8FAFC] rounded-full transition-all"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* ── Free Delivery Progress Bar ──────────────────────────────── */}
            {items.length > 0 && (() => {
                const pct = Math.min((subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100);
                const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
                const isUnlocked = subtotal >= FREE_DELIVERY_THRESHOLD;
                const { symbol, value } = convert(remaining > 0 ? remaining : 0);
                return (
                    <div className="px-5 py-3 bg-white border-b border-black/[0.04] flex-shrink-0">
                        {isUnlocked ? (
                            <motion.p
                                key="unlocked"
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-[10px] font-bold tracking-[0.05em] mb-1.5"
                                style={{ fontFamily: 'Inter, sans-serif', color: '#D4AF37' }}
                            >
                                🎉 Free Express Delivery unlocked!
                            </motion.p>
                        ) : (
                            <motion.p
                                key="progress"
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-[10px] text-[#64748b] mb-1.5"
                                style={{ fontFamily: 'Inter, sans-serif' }}
                            >
                                Add{' '}
                                <strong style={{ color: '#1A5276', fontWeight: 700 }}>
                                    {symbol}{value.toLocaleString()}
                                </strong>
                                {' '}more for Free Delivery
                            </motion.p>
                        )}
                        {/* Track */}
                        <div className="h-[5px] bg-[#F1F5F9] rounded-full overflow-hidden">
                            <motion.div
                                className="h-full rounded-full"
                                style={{ background: isUnlocked ? '#D4AF37' : '#1A5276' }}
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            />
                        </div>
                    </div>
                );
            })()}

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 bg-[#F8FAFC] overscroll-contain">
                {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-16">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-5 shadow-sm border border-black/[0.05]">
                            <ShoppingBag className="w-7 h-7 text-[#1A5276]/20" />
                        </div>
                        <h3 style={{ fontFamily: 'Inter, sans-serif' }} className="text-[15px] font-bold text-[#1C1C1E] mb-1.5">
                            Cart is empty
                        </h3>
                        <p className="text-[#94a3b8] text-[12px] mb-7">
                            You haven't added any bespoke pieces yet.
                        </p>
                        <Link
                            href="/shop"
                            onClick={() => setIsOpen(false)}
                            className="bg-[#1A5276] text-white px-7 py-3 rounded-full text-[10px] tracking-[0.2em] uppercase font-bold transition-all hover:bg-[#154360]"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col gap-3">
                        {items.map((item) => (
                            <div
                                key={`${item.id}-${item.size}-${item.color}-${item.monogramText}-${JSON.stringify(item.measurements ?? {})}`}
                                className="bg-white rounded-2xl border border-black/[0.05] p-4 flex gap-4 shadow-sm"
                            >
                                <div className="relative w-20 aspect-[4/5] rounded-xl overflow-hidden bg-[#F8FAFC] shrink-0">
                                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                                </div>
                                <div className="flex-1 flex flex-col min-w-0">
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 style={{ fontFamily: 'Inter, sans-serif' }} className="text-[13px] font-bold text-[#1C1C1E] leading-tight pr-3 line-clamp-2">
                                            {item.name}
                                        </h4>
                                        <button
                                            onClick={() => removeItem(item.id, item.size, item.color, item.monogramText, item.measurements)}
                                            aria-label={`Remove ${item.name}`}
                                            className="text-[#94a3b8] hover:text-red-400 transition-colors flex-shrink-0"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5 mb-3">
                                        {item.size && (
                                            <span className="text-[9px] tracking-[0.12em] text-[#94a3b8] uppercase font-bold bg-[#F8FAFC] px-2 py-0.5 rounded-full border border-black/[0.05]">
                                                {item.size}
                                            </span>
                                        )}
                                        {item.color && (
                                            <span className="text-[9px] tracking-[0.12em] text-[#94a3b8] uppercase font-bold bg-[#F8FAFC] px-2 py-0.5 rounded-full border border-black/[0.05]">
                                                {item.color}
                                            </span>
                                        )}
                                        {item.monogramText && (
                                            <span className="text-[9px] tracking-[0.12em] text-[#D4AF37] uppercase font-bold bg-[#D4AF37]/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/20">
                                                ID: {item.monogramText}
                                            </span>
                                        )}
                                    </div>
                                    <div className="mt-auto flex items-center justify-between">
                                        <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-[13px] font-bold text-[#1A5276]">
                                            {convert((item.price ?? 0) * item.quantity).symbol}{convert((item.price ?? 0) * item.quantity).value.toLocaleString()}
                                        </p>
                                        <div className="flex items-center gap-2 bg-[#F8FAFC] rounded-full px-2 py-1 border border-black/[0.05]">
                                            <button onClick={() => decreaseQuantity(item.id, item.size, item.color, item.monogramText, item.measurements)} aria-label="Decrease" className="w-5 h-5 rounded-full flex items-center justify-center text-[#64748b] hover:text-[#1A5276] hover:bg-white transition-all">
                                                <Minus className="w-2.5 h-2.5" />
                                            </button>
                                            <span className="text-[#1C1C1E] text-[11px] font-bold w-4 text-center tabular-nums">{item.quantity}</span>
                                            <button onClick={() => addItem(item)} aria-label="Increase" className="w-5 h-5 rounded-full flex items-center justify-center text-[#64748b] hover:text-[#1A5276] hover:bg-white transition-all">
                                                <Plus className="w-2.5 h-2.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
                <div className="p-5 border-t border-black/[0.05] bg-white flex-shrink-0">
                    {/* Gift Packaging Toggle */}
                    <div className="mb-6 p-4 rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-[#D4AF37]/30">
                                <span className="text-lg">🎁</span>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-[#1C1C1E] uppercase tracking-wider">Luxury Gift Packaging</p>
                                <p className="text-[10px] text-[#64748b]">+ {convert(15000).symbol}{convert(15000).value.toLocaleString()}</p>
                            </div>
                        </div>
                        <button
                            onClick={toggleGiftPackaging}
                            className={`w-10 h-5 rounded-full transition-all relative ${hasGiftPackaging ? 'bg-[#1A5276]' : 'bg-[#E2E8F0]'}`}
                        >
                            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${hasGiftPackaging ? 'left-5.5' : 'left-0.5'}`} />
                        </button>
                    </div>

                    <div className="flex justify-between items-center mb-1 text-[12px] font-medium text-[#64748b]">
                        <span>Subtotal</span>
                        <span>{convert(subtotal || 0).symbol}{convert(subtotal || 0).value.toLocaleString()}</span>
                    </div>
                    {hasGiftPackaging && (
                        <div className="flex justify-between items-center mb-4 text-[12px] font-medium text-[#D4AF37]">
                            <span>Gift Packaging</span>
                            <span>+ {convert(15000).symbol}{convert(15000).value.toLocaleString()}</span>
                        </div>
                    )}
                    <div className="flex justify-between items-center mb-5 border-t border-black/[0.03] pt-4">
                        <span className="text-[#1C1C1E] text-sm font-bold uppercase tracking-widest">Total</span>
                        <span style={{ fontFamily: 'Inter, sans-serif' }} className="text-xl font-black text-[#1A5276]">
                            {convert(total || 0).symbol}{convert(total || 0).value.toLocaleString()}
                        </span>
                    </div>
                    <div className="flex flex-col gap-2.5">
                        <Link href="/cart" onClick={() => setIsOpen(false)}>
                            <button className="w-full bg-[#F8FAFC] text-[#1A5276] border border-[#1A5276]/20 py-3.5 rounded-full text-[10px] tracking-[0.2em] uppercase font-bold transition-all hover:bg-white hover:border-[#1A5276]">
                                View Full Cart
                            </button>
                        </Link>
                        <Link href="/checkout" onClick={() => setIsOpen(false)}>
                            <button className="w-full bg-[#1A5276] text-white py-3.5 rounded-full text-[10px] tracking-[0.2em] uppercase font-bold transition-all hover:bg-[#154360] hover:shadow-xl flex items-center justify-center gap-2.5">
                                Checkout <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </>
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        key="cart-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/50 backdrop-blur-[3px] z-[2000]"
                    />

                    {/*
                     * Mobile bottom sheet — CSS only, no JS media-query detection.
                     * Shown below sm breakpoint. Slides up from bottom.
                     * Drag downward to dismiss.
                     */}
                    <motion.div
                        key="cart-mobile"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Shopping cart"
                        className="sm:hidden fixed bottom-0 left-0 right-0 z-[2001] flex flex-col bg-white rounded-t-[28px] shadow-2xl"
                        style={{ maxHeight: '92dvh' }}
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                        drag="y"
                        dragConstraints={{ top: 0 }}
                        dragElastic={{ top: 0, bottom: 0.25 }}
                        onDragEnd={(_, info) => {
                            if (info.offset.y > 100 || info.velocity.y > 350) {
                                setIsOpen(false);
                            }
                        }}
                    >
                        {/* Drag handle pill */}
                        <div className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing flex-shrink-0" style={{ touchAction: 'none' }}>
                            <div className="w-10 h-1 rounded-full bg-black/10" />
                        </div>
                        {inner}
                    </motion.div>

                    {/*
                     * Desktop side drawer — shown at sm and above.
                     * Slides in from the right. No drag.
                     */}
                    <motion.div
                        key="cart-desktop"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Shopping cart"
                        className="hidden sm:flex fixed top-0 right-0 h-full w-full max-w-[420px] z-[2001] flex-col bg-white shadow-2xl"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
                    >
                        {inner}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
