import React, { createContext, useContext } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Language Context (Adapter for react-i18next)
 * 
 * Provides the same API as the previous custom implementation
 * but delegates to react-i18next for robustness.
 */

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const { t, i18n } = useTranslation();

  // Map i18next API to the expected Context API
  const setLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  // Ensure simple language code (e.g., 'en-US' -> 'en') if necessary, 
  // though our specific codes (hi, mr, etc.) should match.
  const language = i18n.resolvedLanguage || i18n.language || 'en';

  const value = {
    language,
    setLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }

  return context;
}
