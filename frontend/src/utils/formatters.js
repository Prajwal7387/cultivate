/**
 * Normalization Utilities
 * 
 * Provides consistent formatting for numbers, dates, and currencies
 * based on the active language/locale.
 */

const getLocale = (language) => {
    const map = {
        'en': 'en-IN',
        'hi': 'hi-IN',
        'mr': 'mr-IN',
        'gu': 'gu-IN',
        'kn': 'kn-IN'
    };
    return map[language] || 'en-IN';
};

/**
 * Format a number according to the locale
 */
export const formatNumber = (number, language = 'en') => {
    if (number === null || number === undefined) return '';
    return new Intl.NumberFormat(getLocale(language)).format(number);
};

/**
 * Format a date according to the locale
 */
export const formatDate = (date, language = 'en', options = { month: 'short', day: 'numeric', year: 'numeric' }) => {
    if (!date) return '';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat(getLocale(language), options).format(dateObj);
};

/**
 * Format currency (INR) according to the locale
 */
export const formatCurrency = (amount, language = 'en') => {
    if (amount === null || amount === undefined) return '';
    return new Intl.NumberFormat(getLocale(language), {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(amount);
};
