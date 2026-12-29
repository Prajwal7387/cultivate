import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * BackButton Component
 * Styled globally via design-system.css.
 */
const BackButton = ({ onClick, label }) => {
    const { t } = useLanguage();
    return (
        <button className="back-btn" onClick={onClick}>
            <span className="icon">←</span> {label || t('BACK_TO_LISTINGS') || 'Back'}
        </button>
    );
};

export default BackButton;
