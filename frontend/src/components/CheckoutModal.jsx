import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatNumber } from '../utils/formatters';
import { createEscrowOrder, confirmPaymentSuccess } from '../services/api';
import '../styles/checkoutModal.css';

/**
 * CheckoutModal Component
 *
 * Handles buyer checkout with accurate quantity × unit-price calculation
 * and escrow payment creation (demo sandbox mode by default).
 */
const CheckoutModal = ({ listing, buyerId, overrideUnitPrice = null, onClose, onSuccess }) => {
    const { t, language } = useLanguage();
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape' && !processing) onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onClose, processing]);

    if (!listing) {
        return (
            <div className="modal-overlay" onClick={onClose}>
                <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
                    <h2>Error</h2>
                    <p>Unable to load listing data. Please try again.</p>
                    <button className="pay-btn" onClick={onClose}>Close</button>
                </div>
            </div>
        );
    }

    const quantity = Number(listing.quantity) > 0 ? Number(listing.quantity) : 1;
    const unitPrice = overrideUnitPrice !== null ? Number(overrideUnitPrice) : Number(listing.expected_price || 0);
    const totalAmount = Math.round(unitPrice * quantity);

    const handlePayment = async () => {
        try {
            setProcessing(true);
            setError(null);

            const escrowOrder = await createEscrowOrder(
                buyerId,
                listing.farmer_id,
                listing.id || listing._id,
                totalAmount
            );

            // Sandbox demo mode (replace with Razorpay checkout when live keys are configured)
            await new Promise(resolve => setTimeout(resolve, 900));

            const mockPaymentResponse = {
                razorpay_order_id: escrowOrder.orderId,
                razorpay_payment_id: `pay_demo_${Date.now()}`,
                razorpay_signature: 'demo_signature_' + Math.random().toString(36).slice(2)
            };

            await confirmPaymentSuccess(
                mockPaymentResponse.razorpay_order_id,
                mockPaymentResponse.razorpay_payment_id,
                mockPaymentResponse.razorpay_signature
            );

            setProcessing(false);
            onSuccess(escrowOrder, mockPaymentResponse, totalAmount);
        } catch (err) {
            console.error('[Checkout] Error:', err);
            setError(err.message || 'Failed to initiate payment. Please check your connection and try again.');
            setProcessing(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={() => !processing && onClose()}>
            <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose} disabled={processing} aria-label="Close">×</button>

                <h2>🛒 {t('CHECKOUT')}</h2>

                <div className="listing-summary">
                    {listing.images && listing.images[0] ? (
                        <img src={listing.images[0]} alt={listing.crop_name} className="crop-image" />
                    ) : (
                        <div className="crop-image crop-image-fallback">🌾</div>
                    )}
                    <div className="crop-details">
                        <h3>{t(listing.crop_name) || listing.crop_name}</h3>
                        <p>{formatNumber(quantity, language)} {t(listing.unit)}</p>
                        {listing.variety && <p className="variety">{t(listing.variety) || listing.variety}</p>}
                    </div>
                </div>

                <div className="price-breakdown">
                    <div className="price-row">
                        <span>{t('PRICE_PER_UNIT')}</span>
                        <span>₹{formatNumber(unitPrice, language)} / {t(listing.unit)}</span>
                    </div>
                    <div className="price-row">
                        <span>{t('QUANTITY')}</span>
                        <span>{formatNumber(quantity, language)} {t(listing.unit)}</span>
                    </div>
                    <div className="price-row total">
                        <span>{t('TOTAL')}</span>
                        <span>₹{formatNumber(totalAmount, language)}</span>
                    </div>
                </div>

                <div className="security-notice">
                    🔒 {t('PAYMENT_SECURITY_NOTICE')}
                </div>

                {error && (
                    <div className="checkout-error-box">
                        <strong>⚠️ Error:</strong> {error}
                    </div>
                )}

                <button
                    className="pay-btn"
                    onClick={handlePayment}
                    disabled={processing}
                >
                    {processing ? t('PROCESSING') : `💳 ${t('PAY_WITH_RAZORPAY')} • ₹${formatNumber(totalAmount, language)}`}
                </button>

                <p className="escrow-info">
                    {t('ESCROW_INFO_TEXT')}
                </p>
            </div>
        </div>
    );
};

export default CheckoutModal;
