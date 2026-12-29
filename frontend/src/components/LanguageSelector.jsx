import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/language.css';

/**
 * LanguageSelector Component (Dropdown Style - Figma Aligned)
 * 
 * Compact dropdown language switcher showing current language.
 * Click to reveal all available languages in native scripts.
 */
const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'mr', label: 'मराठी' },
    { code: 'gu', label: 'ગુજરાતી' },
    { code: 'kn', label: 'ಕನ್ನಡ' }
  ];

  const currentLanguage = languages.find(lang => lang.code === language) || languages[0];

  const handleLanguageChange = (langCode) => {
    try {
      setLanguage(langCode);
      setIsOpen(false);
    } catch (error) {
      console.error('Error changing language:', error);
    }
  };

  const toggleDropdown = () => setIsOpen(!isOpen);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.language-selector')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="language-selector">
      <button 
        className="lang-toggle" 
        onClick={toggleDropdown}
        aria-label="Select language"
      >
        🌐 {currentLanguage.label} {isOpen ? '▴' : '▾'}
      </button>

      {isOpen && (
        <div className="lang-dropdown">
          {languages.map((lang) => (
            <div
              key={lang.code}
              className={`lang-option ${language === lang.code ? 'active' : ''}`}
              onClick={() => handleLanguageChange(lang.code)}
            >
              {lang.label}
              {language === lang.code && <span className="check">✓</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
