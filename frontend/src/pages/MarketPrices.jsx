import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatDate, formatNumber } from '../utils/formatters';
import { getMarketPrices } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorState from '../components/ErrorState';
import '../styles/marketPrices.css';

const marketCache = {};

const PriceTrendChart = ({ chartData, avgPrice, language }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!chartData || chartData.length < 2) return null;

  const width = 680;
  const height = 220;
  const pad = { top: 24, right: 24, bottom: 34, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const modals = chartData.map(d => Number(d.prices.modal));
  const mins = chartData.map(d => Number(d.prices.min));
  const maxs = chartData.map(d => Number(d.prices.max));

  const rawMin = Math.min(...mins, avgPrice || Infinity);
  const rawMax = Math.max(...maxs, avgPrice || -Infinity);
  const margin = Math.max((rawMax - rawMin) * 0.15, 20);
  const yMin = rawMin - margin;
  const yMax = rawMax + margin;

  const xOf = (i) => pad.left + (i / (chartData.length - 1)) * plotW;
  const yOf = (v) => pad.top + ((yMax - v) / (yMax - yMin)) * plotH;

  const linePath = modals
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${xOf(chartData.length - 1).toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${pad.left} ${(pad.top + plotH).toFixed(1)} Z`;

  const rangeBand = [
    ...maxs.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`),
    ...mins.slice().reverse().map((v, rIdx) => {
      const i = chartData.length - 1 - rIdx;
      return `L ${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`;
    }),
    'Z'
  ].join(' ');

  const yTicks = [0, 0.5, 1].map(t => Math.round(yMin + t * (yMax - yMin)));
  const active = hoveredIdx !== null ? chartData[hoveredIdx] : chartData[chartData.length - 1];

  return (
    <div className="trend-chart-card">
      <div className="chart-header-row">
        <div>
          <h3>Price Trend & Daily Range</h3>
          <p className="chart-sub">Hover any point to inspect modal, min & max mandi rates</p>
        </div>
        <div className="chart-tooltip-pill">
          <span className="pill-date">
            {formatDate(active.report_date, language, { month: 'short', day: 'numeric' })}
          </span>
          <strong className="pill-modal">₹{formatNumber(active.prices.modal, language)}</strong>
          <span className="pill-range">
            (₹{formatNumber(active.prices.min, language)} – ₹{formatNumber(active.prices.max, language)})
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="price-svg" role="img" aria-label="Market price trend chart">
        <defs>
          <linearGradient id="priceAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16a34a" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#16a34a" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {yTicks.map(tick => (
          <g key={tick}>
            <line
              x1={pad.left}
              y1={yOf(tick)}
              x2={width - pad.right}
              y2={yOf(tick)}
              stroke="#e2e8f0"
              strokeDasharray="4 4"
            />
            <text
              x={pad.left - 10}
              y={yOf(tick) + 4}
              textAnchor="end"
              fontSize="11"
              fill="#64748b"
              fontWeight="600"
            >
              ₹{tick}
            </text>
          </g>
        ))}

        {/* Min/Max range band */}
        <path d={rangeBand} fill="#bbf7d0" opacity="0.28" />

        {/* 7-Day Average Reference Line */}
        {avgPrice ? (
          <line
            x1={pad.left}
            y1={yOf(avgPrice)}
            x2={width - pad.right}
            y2={yOf(avgPrice)}
            stroke="#d97706"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
        ) : null}

        {/* Modal Price Area & Line */}
        <path d={areaPath} fill="url(#priceAreaGrad)" />
        <path d={linePath} fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Points & X Labels */}
        {chartData.map((d, i) => {
          const cx = xOf(i);
          const cy = yOf(Number(d.prices.modal));
          const isHovered = hoveredIdx === i;
          const showLabel = i === 0 || i === chartData.length - 1 || i % Math.ceil(chartData.length / 5) === 0;
          return (
            <g
              key={d.id || i}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={cx - 16} y={pad.top} width="32" height={plotH} fill="transparent" />
              <circle
                cx={cx}
                cy={cy}
                r={isHovered ? 6 : 3.5}
                fill={isHovered ? '#15803d' : '#ffffff'}
                stroke="#15803d"
                strokeWidth="2.5"
              />
              {showLabel && (
                <text
                  x={cx}
                  y={height - 10}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#64748b"
                  fontWeight="600"
                >
                  {formatDate(d.report_date, language, { month: 'short', day: 'numeric' })}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <div className="chart-legend">
        <span><i className="dot modal" /> Modal Price</span>
        <span><i className="dot band" /> Min–Max Range</span>
        <span><i className="dot avg" /> 7-Day Avg (₹{formatNumber(avgPrice, language)})</span>
      </div>
    </div>
  );
};

const MarketPrices = () => {
  const [selectedCommodity, setSelectedCommodity] = useState('Wheat');
  const [selectedMarket, setSelectedMarket] = useState('Khanna');
  const [priceData, setPriceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { t, language } = useLanguage();

  const commodities = ['Wheat', 'Paddy', 'Maize', 'Chana', 'Soybean', 'Moong', 'Bajra'];
  const marketMap = {
    'Wheat': ['Khanna'],
    'Paddy': ['Karnal'],
    'Maize': ['Lasalgaon'],
    'Chana': ['Nagpur'],
    'Soybean': ['Indore'],
    'Moong': ['Jaipur'],
    'Bajra': ['Nagaur']
  };

  const fetchData = async (commodity, market, forceSpinner = false) => {
    const cacheKey = `${commodity}_${market}`;
    try {
      if (marketCache[cacheKey]) {
        setPriceData(marketCache[cacheKey]);
        setLoading(false);
      } else if (forceSpinner) {
        setLoading(true);
      }

      const data = await getMarketPrices(commodity, market);
      marketCache[cacheKey] = data;
      setPriceData(data);
      setError(null);
    } catch (err) {
      if (!marketCache[cacheKey]) {
        setError(err.message || t('UNABLE_LOAD_MARKET'));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const cacheKey = `${selectedCommodity}_${selectedMarket}`;
    fetchData(selectedCommodity, selectedMarket, !marketCache[cacheKey]);
  }, [selectedCommodity, selectedMarket]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCommodityChange = (e) => {
    const val = e.target.value;
    setSelectedCommodity(val);
    setSelectedMarket(marketMap[val][0]);
  };

  const getTrendMessage = (trend) => {
    switch (trend) {
      case 'UP': return { emoji: '📈', text: t('PRICE_RISING') || 'Rising', advice: t('GOOD_TIME_SELL') || 'Favorable window to sell' };
      case 'DOWN': return { emoji: '📉', text: t('PRICE_FALLING') || 'Falling', advice: t('PRICES_MAY_RISE') || 'Consider holding stock' };
      default: return { emoji: '➖', text: t('PRICE_STABLE') || 'Stable', advice: t('HOLD_FOR_BETTER') || 'Monitor market arrivals' };
    }
  };

  if (loading && !priceData) {
    return (
      <div className="market-prices-page">
        <LoadingSpinner message={t('LOADING')} />
      </div>
    );
  }

  const trendInfo = priceData ? getTrendMessage(priceData.insight.trend) : null;
  const periodLow = priceData ? Math.min(...priceData.chartData.map(r => Number(r.prices.min))) : 0;
  const periodHigh = priceData ? Math.max(...priceData.chartData.map(r => Number(r.prices.max))) : 0;

  return (
    <div className="market-prices-page">
      <header className="market-hero-header">
        <div>
          <h2>{t('MARKET_TITLE') || 'Mandi Market Prices'}</h2>
          <p>{t('MARKET_SUBTITLE') || 'Live grain price discovery, ranges, and trend insights.'}</p>
        </div>

        <div className="selectors-bar">
          <div className="selector-group">
            <label>{t('CROP_NAME') || 'Commodity'}</label>
            <select value={selectedCommodity} onChange={handleCommodityChange}>
              {commodities.map(c => <option key={c} value={c}>{t(c) || c}</option>)}
            </select>
          </div>
          <div className="selector-group">
            <label>{t('MANDI') || 'Mandi'}</label>
            <select value={selectedMarket} onChange={(e) => setSelectedMarket(e.target.value)}>
              {marketMap[selectedCommodity].map(m => <option key={m} value={m}>{t(m) || m}</option>)}
            </select>
          </div>
        </div>
      </header>

      {error ? (
        <ErrorState message={error} onRetry={() => fetchData(selectedCommodity, selectedMarket, true)} />
      ) : priceData ? (
        <>
          {/* KPI Summary Grid */}
          <div className="market-kpi-grid">
            <div className="kpi-card primary">
              <span className="kpi-label">{t('CURRENT_PRICE') || 'Current Modal Price'}</span>
              <div className="kpi-value">
                ₹{formatNumber(priceData.insight.currentPrice, language)}
                <small>/{t('quintal') || 'quintal'}</small>
              </div>
              <span className="kpi-sub">{t(priceData.commodity) || priceData.commodity} • {t(priceData.market) || priceData.market}</span>
            </div>

            <div className="kpi-card">
              <span className="kpi-label">{t('SEVEN_DAY_AVG') || '7-Day Average'}</span>
              <div className="kpi-value dark">₹{formatNumber(priceData.insight.avgPrice, language)}</div>
              <span className="kpi-sub">Rolling modal benchmark</span>
            </div>

            <div className="kpi-card">
              <span className="kpi-label">Period Range</span>
              <div className="kpi-value dark sm">
                ₹{formatNumber(periodLow, language)} – ₹{formatNumber(periodHigh, language)}
              </div>
              <span className="kpi-sub">Lowest to highest arrival rate</span>
            </div>

            <div className={`kpi-card trend-card trend-${priceData.insight.trend.toLowerCase()}`}>
              <span className="kpi-label">Market Trend</span>
              <div className="kpi-trend-row">
                <span>{trendInfo.emoji}</span>
                <strong>{trendInfo.text}</strong>
              </div>
              <span className="kpi-sub">{trendInfo.advice}</span>
            </div>
          </div>

          {/* Interactive SVG Chart */}
          <PriceTrendChart
            chartData={priceData.chartData}
            avgPrice={priceData.insight.avgPrice}
            language={language}
          />

          {/* Historical Price Table */}
          <div className="historical-prices">
            <h3>{t('RECENT_PRICE_HISTORY') || 'Recent Price History'}</h3>
            <div className="price-table-card">
              <div className="price-table-head">
                <span>Date</span>
                <span>Min Rate</span>
                <span>Max Rate</span>
                <span>Modal Rate</span>
              </div>
              {priceData.chartData.slice(-10).reverse().map((record) => (
                <div key={record.id} className="price-item">
                  <span className="date">{formatDate(record.report_date, language, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  <span className="min-max">₹{formatNumber(record.prices.min, language)}</span>
                  <span className="min-max">₹{formatNumber(record.prices.max, language)}</span>
                  <span className="modal-price">₹{formatNumber(record.prices.modal, language)}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
};

export default MarketPrices;
