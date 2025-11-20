"use client";
import { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

export const currencies = {
    USD: { symbol: '$', locale: 'en-US', rate: 1 },
    INR: { symbol: '₹', locale: 'en-IN', rate: 83.5 },
    GBP: { symbol: '£', locale: 'en-GB', rate: 0.79 },
    EUR: { symbol: '€', locale: 'de-DE', rate: 0.92 },
};

export function CurrencyProvider({ children }) {
    const [currency, setCurrency] = useState('INR'); // Default to INR as requested

    const formatAmount = (amount) => {
        const { locale, symbol } = currencies[currency];
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 2,
        }).format(amount);
    };

    const value = {
        currency,
        setCurrency,
        formatAmount,
        symbol: currencies[currency].symbol,
    };

    return (
        <CurrencyContext.Provider value={value}>
            {children}
        </CurrencyContext.Provider>
    );
}

export function useCurrency() {
    return useContext(CurrencyContext);
}
