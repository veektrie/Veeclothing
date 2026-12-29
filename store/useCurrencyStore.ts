import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Currency = 'NGN' | 'USD' | 'GBP' | 'EUR';

interface Rates {
    [key: string]: number;
}

interface CurrencyStore {
    currency: Currency;
    rates: Rates;
    hasAutoDetected: boolean;
    detectedCity: string | null;
    setCurrency: (c: Currency) => void;
    fetchRates: () => Promise<void>;
    autoDetectCurrency: () => Promise<void>;
    convert: (amount: number) => { value: number; symbol: string };
}

const symbols: Record<Currency, string> = {
    NGN: '₦',
    USD: '$',
    GBP: '£',
    EUR: '€',
};

export const useCurrencyStore = create<CurrencyStore>()(
    persist(
        (set, get) => ({
            currency: 'NGN',
            rates: { NGN: 1, USD: 0.00067, GBP: 0.00053, EUR: 0.00062 }, // Fallback rates
            hasAutoDetected: false,
            detectedCity: null,
            // A manual choice always wins and is never overwritten later.
            setCurrency: (currency) => set({ currency, hasAutoDetected: true }),
            fetchRates: async () => {
                // Prices are set in naira. Only fetch rates for a visitor
                // who has chosen another currency.
                if (get().currency === 'NGN') return;
                try {
                    // Fetch real rates base on NGN if possible, or base USD
                    const res = await fetch('https://open.er-api.com/v6/latest/NGN');
                    const data = await res.json();
                    if (data && data.rates) {
                        set({ rates: data.rates });
                    }
                } catch (error) {
                    console.error('Failed to fetch exchange rates', error);
                }
            },
            autoDetectCurrency: async () => {
                // Currency flip fix (audit 2.6): prices are set in naira and
                // checkout charges naira, so every visitor starts in NGN and
                // only their own selector choice changes it. The old IP
                // geolocation lookup overwrote NGN after first paint, which
                // is the flip the audit recorded. Do not reintroduce it
                // without server-side detection before first paint.
                if (!get().hasAutoDetected) set({ hasAutoDetected: true });
            },
            convert: (amount: number) => {
                const { currency, rates } = get();
                if (currency === 'NGN') return { value: amount, symbol: '₦' };
                const rate = rates[currency] || 1;
                return { value: amount * rate, symbol: symbols[currency] };
            },
        }),
        {
            name: 'vee-currency-storage',
        }
    )
);
