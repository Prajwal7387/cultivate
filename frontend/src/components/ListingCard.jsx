import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatNumber } from '../utils/formatters';

/**
 * ListingCard Component
 * 
 * A reusable card component to display individual produce listings.
 * Receives 'listing' object as a prop based on the Produce Listing contract.
 */
const ListingCard = ({ listing, onViewDetails }) => {
  const { t, language } = useLanguage();
  const {
    id,
    crop_name,
    category,
    variety,
    quantity,
    unit,
    expected_price,
    location,
    images,
    status,
    moisture_percentage,
    created_at,
    certification_tags
  } = listing;

  // Show "NEW" tag if created within last 24h
  const isNew = created_at &&
    (Date.now() - new Date(created_at).getTime() < 24 * 60 * 60 * 1000);

  // Auto-assign image logic (using verified local files in public/images)
  const getCropImage = (name) => {
    const crop = (name || '').toLowerCase();
    if (crop.includes("soy")) return "/images/soybean.jpg";
    if (crop.includes("chickpea") || crop.includes("chana")) return "/images/chana.png";
    return null; // Return null to fallback to emoji placeholder cleanly
  };

  // Fallback emoji icon
  const getFallbackIcon = (name) => {
    const crop = name.toLowerCase();
    if (crop.includes('wheat')) return '🌾';
    if (crop.includes('rice') || crop.includes('paddy')) return '🍚';
    if (crop.includes('corn') || crop.includes('maize')) return '🌽';
    if (crop.includes('soy') || crop.includes('pulse')) return '🫘';
    if (crop.includes('millet')) return '🌾';
    return '🌿';
  };

  const imageSrc = (images && images.length > 0) ? images[0] : getCropImage(crop_name);
  const fallbackEmoji = getFallbackIcon(crop_name);

  return (
    <div className="listing-card">
      {isNew && <div className="new-tag">{t('NEW') || 'NEW'}</div>}

      <div className="card-image">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={crop_name}
            className="listing-image"
            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
          />
        ) : null}

        {/* Fallback to emoji if imageSrc is null OR if img Load fails (handled by onError above) */}
        <div className="image-placeholder" style={{ display: imageSrc ? 'none' : 'flex' }}>
          <span className="placeholder-icon">{fallbackEmoji}</span>
        </div>

        <span className={`status-badge ${status}`}>{status}</span>
      </div>

      <div className="card-content">
        <div className="card-top" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="listing-category">{t(category) || t(`CATEGORY_${category?.toUpperCase()}`) || category || t("Grains")}</div>
          <h3 className="crop-name">{t(crop_name)}</h3>
          {variety && <span className="variety-tag">{t(variety)}</span>}
        </div>

        <div className="listing-price">
          ₹{formatNumber(expected_price, language)}
          <span className="listing-unit">/{t(unit)}</span>
        </div>

        <div className="specs-grid">
          <div className="spec-item">
            <span className="spec-label">{t("QUANTITY")}:</span>
            <span className="spec-value">{formatNumber(quantity, language)} {t(unit)}</span>
          </div>
          {moisture_percentage && (
            <div className="moisture-badge">{formatNumber(moisture_percentage, language)}% {t('MOISTURE_LABEL')}</div>
          )}
        </div>

        <div className="location-info" style={{ marginTop: '10px' }}>
          <span className="icon">📍</span> {t(location?.district)}, {t(location?.state)}
        </div>

        {certification_tags && certification_tags.length > 0 && (
          <div className="tags-container">
            {certification_tags.slice(0, 2).map((tag, index) => (
              <span key={index} className="cert-tag">{t(tag)}</span>
            ))}
          </div>
        )}

        <button
          className="view-btn"
          onClick={() => onViewDetails(id)}
        >
          {t("VIEW_DETAILS")}
        </button>
      </div>
    </div>
  );
};

export default ListingCard;
