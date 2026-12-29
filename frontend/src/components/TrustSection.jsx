import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatNumber } from '../utils/formatters';

/**
 * TrustSection Component
 * Displays farmer trust metrics, ratings, and badges (styled via design-system.css).
 */
const TrustSection = ({ trust, loading, error }) => {
    const { t, language } = useLanguage();

    if (error) return <div className="trust-error-msg">{error}</div>;
    if (loading) return <div className="trust-skeleton">{t('LOADING_TRUST') || 'Loading trust profile...'}</div>;
    if (!trust) return null;

    return (
        <div className="trust-mini-card">
            <div className="mini-rating">
                <span className="stars">⭐ {formatNumber(trust.average_rating, language)}</span>
                <span className="count">({formatNumber(trust.total_reviews, language)} {t('REVIEWS') || 'reviews'})</span>
            </div>
            <div className="mini-badges">
                {trust.verified_badges?.slice(0, 3).map((b, i) => (
                    <span key={i} className="mini-badge">✓ {b.replace(/_/g, " ")}</span>
                ))}
            </div>
            <div className="mini-tags">
                {trust.quality_tags?.slice(0, 3).map((tag, i) => (
                    <span key={i} className="mini-tag">#{tag.replace(/_/g, " ")}</span>
                ))}
            </div>
        </div>
    );
};

export default TrustSection;
