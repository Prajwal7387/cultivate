import React, { useState, useEffect } from 'react';
import { getListingById, getTrustProfile } from "../services/api";
import { useLanguage } from '../i18n/LanguageContext';
import { useToast } from '../context/ToastContext';
import { formatNumber } from '../utils/formatters';
import BackButton from '../components/BackButton';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorState from '../components/ErrorState';
import TrustSection from '../components/TrustSection';
import CheckoutModal from '../components/CheckoutModal';
import "../styles/listingDetails.css";

const ListingDetails = ({ listingId, listingData, goBack, startChat }) => {
    const { t, language } = useLanguage();
    const { showToast } = useToast();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [trust, setTrust] = useState(null);
    const [trustError, setTrustError] = useState(null);
    const [trustLoading, setTrustLoading] = useState(false);
    const [showCheckout, setShowCheckout] = useState(false);

    const fetchTrust = async (farmerId) => {
        if (!farmerId) return;
        try {
            setTrustLoading(true);
            const result = await getTrustProfile(farmerId);
            setTrust(result);
            setTrustError(null);
        } catch (err) {
            console.error("Trust fetch error:", err);
            setTrustError(t('UNABLE_LOAD_TRUST') || 'Trust profile unavailable for this seller.');
        } finally {
            setTrustLoading(false);
        }
    };

    const fetchData = async () => {
        try {
            setLoading(true);
            if (listingData) {
                setData(listingData);
                if (listingData.farmer_id) fetchTrust(listingData.farmer_id);
                setLoading(false);
                return;
            }
            const result = await getListingById(listingId);
            setData(result);
            if (result.farmer_id) fetchTrust(result.farmer_id);
            setError(null);
        } catch (err) {
            setError(err.message || t('UNABLE_FETCH_DETAILS'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [listingId, listingData]); // eslint-disable-line react-hooks/exhaustive-deps

    if (loading) return <LoadingSpinner message={t('LOADING_LISTING_DETAILS')} />;
    if (error) return <ErrorState message={error} onRetry={fetchData} />;
    if (!data) return null;

    const totalEstimate = Math.round(Number(data.expected_price || 0) * Number(data.quantity || 1));

    return (
        <div className="listing-details-page">
            <BackButton onClick={goBack} />

            <div className="details-layout">
                <div className="details-main">
                    <div className="details-header-card">
                        <div className="image-wrapper">
                            {data.images && data.images.length > 0 ? (
                                <img src={data.images[0]} alt={data.crop_name} className="main-image" />
                            ) : (
                                <div className="image-placeholder">🌾</div>
                            )}
                            <div className="category-badge">{t(data.category) || data.category}</div>
                        </div>

                        <div className="header-info">
                            <div className="title-row">
                                <h2>{t(data.crop_name) || data.crop_name}</h2>
                                <div className="stock-badge">
                                    <span className="dot" />
                                    {formatNumber(data.quantity, language)} {t(data.unit)} {t('AVAILABLE')}
                                </div>
                            </div>

                            <div className="spec-badges">
                                {data.variety && (
                                    <span className="spec-badge">{t('VARIETY_LABEL')}: {t(data.variety) || data.variety}</span>
                                )}
                                <span className="spec-badge">{t('GRADE_LABEL')}: {t(data.grade) || t('STANDARD') || 'Standard'}</span>
                                <span className="spec-badge moisture">💦 {formatNumber(data.moisture_percentage || "12", language)}% {t('MOISTURE_LABEL')}</span>
                            </div>

                            <div className="location-row">
                                <span className="loc-icon">📍</span>
                                <div>
                                    <span className="loc-text">{t(data.location?.village) || data.location?.village}, {t(data.location?.district) || data.location?.district}</span>
                                    <span className="loc-state">{t(data.location?.state) || data.location?.state}{data.location?.pincode ? `, ${data.location.pincode}` : ''}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="description-card">
                        <h3>{t('ABOUT_BATCH')}</h3>
                        <p>{t(data.description) || data.description || t('DEFAULT_DESCRIPTION')}</p>

                        {data.certification_tags && data.certification_tags.length > 0 && (
                            <div className="cert-tags">
                                {data.certification_tags.map((tag, i) => (
                                    <span key={i} className="cert-tag">🛡️ {t(tag) || tag}</span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <aside className="details-sidebar">
                    <div className="price-card">
                        <div className="price-label">{t('EXPECTED_PRICE')}</div>
                        <div className="price-main">
                            <span className="currency">₹</span>
                            <span className="amount">{formatNumber(data.expected_price, language)}</span>
                            <span className="unit">/ {t(data.unit)}</span>
                        </div>

                        <div className="lot-estimate">
                            Estimated full lot: <strong>₹{formatNumber(totalEstimate, language)}</strong>
                        </div>

                        <div className="negotiable-tag">
                            {data.negotiable !== false ? `✅ ${t('NEGOTIABLE')}` : `🔒 ${t('FIXED_PRICE')}`}
                        </div>

                        <button className="buy-now-btn" onClick={() => setShowCheckout(true)}>
                            💳 {t('BUY_NOW')}
                        </button>

                        <button className="negotiate-btn secondary" onClick={() => startChat(data)}>
                            💬 {t('START_NEGOTIATION')}
                        </button>
                    </div>

                    <div className="trust-sidebar-section">
                        <h4>{t('SELLER_TRUST_PROFILE')}</h4>
                        <TrustSection trust={trust} loading={trustLoading} error={trustError} />
                    </div>
                </aside>
            </div>

            {showCheckout && (
                <CheckoutModal
                    listing={data}
                    buyerId={localStorage.getItem('user_id') || 'byr-501'}
                    onClose={() => setShowCheckout(false)}
                    onSuccess={(escrowOrder, _pay, totalAmount) => {
                        setShowCheckout(false);
                        showToast(
                            `Payment secured in escrow (₹${formatNumber(totalAmount, language)}). ID: ${escrowOrder.escrowId}`,
                            'success',
                            5000
                        );
                    }}
                />
            )}
        </div>
    );
};

export default ListingDetails;
