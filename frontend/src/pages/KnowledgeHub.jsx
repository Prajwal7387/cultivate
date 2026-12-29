import React, { useState, useEffect } from 'react';
import KnowledgeCard from '../components/KnowledgeCard';
import { useLanguage } from '../i18n/LanguageContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorState from '../components/ErrorState';
import { getKnowledge, getMarketPrices } from '../services/api';
import '../styles/knowledge.css';

const CATEGORIES = ['ALL', 'PRICE_TIMING', 'STORAGE', 'SCHEMES', 'WEATHER', 'BEST_PRACTICES'];

const KnowledgeHub = () => {
  const [articles, setArticles] = useState([]);
  const [marketTrends, setMarketTrends] = useState([]);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { t, language } = useLanguage();

  const fetchData = async (showLoading = true) => {
    try {
      const cacheKey = `cultiv8_knowledge_${language}`;
      const cachedData = localStorage.getItem(cacheKey);
      const cachedTime = localStorage.getItem(`${cacheKey}_time`);

      if (cachedData) {
        setArticles(JSON.parse(cachedData));
        if (showLoading && (Date.now() - parseInt(cachedTime || 0, 10) < 3600000)) {
          setLoading(false);
          showLoading = false;
        }
      }

      if (showLoading) setLoading(true);

      const data = await getKnowledge({ language });
      setArticles(data);
      localStorage.setItem(cacheKey, JSON.stringify(data));
      localStorage.setItem(`${cacheKey}_time`, Date.now().toString());

      const grains = ['Wheat', 'Maize', 'Paddy', 'Chana'];
      const trends = await Promise.all(grains.map(async g => {
        try {
          const res = await getMarketPrices(g);
          return { name: g, trend: res.insight?.trend || 'STABLE', price: res.insight?.currentPrice };
        } catch {
          return null;
        }
      }));
      setMarketTrends(trends.filter(Boolean));
      setError(null);
    } catch (err) {
      const cacheKey = `cultiv8_knowledge_${language}`;
      if (!localStorage.getItem(cacheKey)) {
        setError(err.message || t('UNABLE_LOAD_KNOWLEDGE'));
      }
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(() => fetchData(false), 600000);
    return () => clearInterval(interval);
  }, [language]); // eslint-disable-line react-hooks/exhaustive-deps

  const getLatestUpdateTime = () => {
    if (!articles || articles.length === 0) return null;
    const dates = articles.map(a => new Date(a.createdAt || a.last_updated || Date.now()).getTime());
    return new Date(Math.max(...dates)).toLocaleTimeString(
      language === 'en' ? 'en-IN' : `${language}-IN`,
      { hour: '2-digit', minute: '2-digit' }
    );
  };

  const filteredArticles = activeCategory === 'ALL'
    ? articles
    : articles.filter(a => (a.category || '').toUpperCase() === activeCategory);

  if (loading) {
    return (
      <div className="knowledge-hub">
        <LoadingSpinner message={t('LOADING')} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="knowledge-hub">
        <ErrorState message={error} onRetry={fetchData} />
      </div>
    );
  }

  const lastUpdate = getLatestUpdateTime();

  return (
    <div className="knowledge-hub">
      <div className="knowledge-header">
        <div className="header-main">
          <h1>{t('KNOWLEDGE_TITLE')}</h1>
          <p>{t('KNOWLEDGE_SUBTITLE')}</p>
        </div>
        {lastUpdate && (
          <div className="update-banner">
            🕒 {t('UPDATED_TODAY_AT') || 'Updated today at'} {lastUpdate}
          </div>
        )}
      </div>

      {marketTrends.length > 0 && (
        <div className="market-snapshot-card">
          <h3>🌾 {t('MARKET_AT_GLANCE') || 'Market at a Glance'}</h3>
          <div className="snapshot-grid">
            {marketTrends.map(g => (
              <div key={g.name} className={`snapshot-item ${g.trend.toLowerCase()}`}>
                <span className="grain-name">{t(g.name) || g.name}</span>
                <span className="grain-trend">
                  {g.trend === 'UP' ? '📈' : g.trend === 'DOWN' ? '📉' : '➖'} {t(`TREND_${g.trend}`) || g.trend}
                </span>
                <span className="grain-price">₹{g.price}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="knowledge-filter-bar">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`knowledge-filter-pill ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      <div className="article-count">
        {filteredArticles.length} {t('ARTICLES_AVAILABLE')}
      </div>

      <div className="articles-list">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <KnowledgeCard key={article?.id || article?._id} article={article} />
          ))
        ) : (
          <div className="no-articles">
            <p>{t('NO_KNOWLEDGE_FOUND') || 'No articles match this category.'}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KnowledgeHub;
