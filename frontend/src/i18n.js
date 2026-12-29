import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { translations } from './i18n/translations';

// Transform the existing translations object into i18next resources format
// The existing format is { en: { KEY: 'Value' }, ... } which is compatible.
const resources = {
    en: { translation: translations.en },
    hi: { translation: translations.hi },
    mr: { translation: translations.mr },
    gu: { translation: translations.gu },
    kn: { translation: translations.kn }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        debug: false,
        interpolation: {
            escapeValue: false, // React already safe from xss
        },
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage'],
            lookupLocalStorage: 'cultiv8_language', // Match existing key
        }
    });

export default i18n;
