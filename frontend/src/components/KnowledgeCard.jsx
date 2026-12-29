import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/knowledge.css';

/**
 * KnowledgeCard Component
 * 
 * Displays a single knowledge article with grain, category, and actionable tip.
 * Designed for quick scanning on mobile devices.
 */
const KnowledgeCard = ({ article }) => {
  const { t } = useLanguage();

  if (!article) return null;

  const {
    title,
    summary,
    grain,
    category,
    actionable_tip,
    language
  } = article;

  const categoryLabels = {
    STORAGE: '🏪 Storage',
    SELLING: '💰 Selling',
    PRICE_TIMING: '📈 Price Timing',
    SCHEMES: '🎁 Schemes',
    BEST_PRACTICES: '🌾 Best Practices',
    WEATHER: '🌦️ Weather',
    MSP_UPDATE: '📢 MSP Update'
  };

  const displaySummary = summary || (article.content_text ? `${article.content_text.slice(0, 140)}${article.content_text.length > 140 ? '…' : ''}` : '');

  const [expanded, setExpanded] = React.useState(false);

  return (
    <div className={`knowledge-card ${expanded ? 'expanded' : ''}`}>
      {/* Header with grain and category badges */}
      <div className="card-header">
        <span className="grain-badge">🌾 {grain}</span>
        <span className={`category-badge category-${(category || 'OTHER').toLowerCase()}`}>
          {categoryLabels[category] || category || 'Other'}
        </span>
        {language !== 'en' && (
          <span className="language-badge">{language.toUpperCase()}</span>
        )}
        {(() => {
          const createdDate = new Date(article.createdAt || article.last_updated || Date.now());
          const diffHours = (new Date() - createdDate) / (1000 * 60 * 60);
          return diffHours < 12 ? (
            <span className="freshness-badge new">{t('NEW_TODAY') || 'NEW_TODAY'}</span>
          ) : (
            <span className="freshness-badge recent">{t('RECENT') || 'RECENT'}</span>
          );
        })()}
      </div>

      {/* Article title */}
      <h3 className="article-title">{title}</h3>

      {/* Summary / Body */}
      <div className="article-body">
        <p className="article-summary">{expanded ? (summary || '') : displaySummary}</p>

        {expanded && (
          <div className="article-content-full animation-fade-in">
            <hr className="content-divider" />
            <p className="content-text">{article.content_text}</p>
          </div>
        )}

        <button
          className="read-more-btn"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? t('READ_LESS') || 'Read Less ↑' : t('READ_MORE') || 'Read More ↓'}
        </button>
      </div>

      {/* Actionable Tip - Highlighted */}
      <div className="actionable-tip">
        <div className="tip-icon">💡</div>
        <div className="tip-content">
          <span className="tip-label">{t('QUICK_TIP')}:</span>
          <p className="tip-text">{actionable_tip}</p>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeCard;
