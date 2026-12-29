import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * ErrorState Component
 * Standardized error display with retry functionality.
 */
const ErrorState = ({ message, onRetry }) => {
    const { t } = useLanguage();
    return (
        <div className="error-state-container">
            <div className="error-icon">⚠️</div>
            <h3 className="error-title">{t('ERROR')}</h3>
            <p className="error-message">{message || t('UNABLE_FETCH_DETAILS') || 'Something went wrong.'}</p>

            {onRetry && (
                <button onClick={onRetry} className="retry-btn">
                    🔄 {t('RETRY') || 'Try Again'}
                </button>
            )}

            <style jsx>{`
        .error-state-container {
          padding: 48px 24px;
          text-align: center;
          background: white;
          border-radius: 16px;
          border: 1px solid #fee2e2;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          max-width: 500px;
          margin: 40px auto;
        }
        .error-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }
        .error-title {
          color: #b91c1c;
          margin: 0 0 8px 0;
          font-size: 1.25rem;
        }
        .error-message {
          color: #64748b;
          margin: 0 0 24px 0;
          line-height: 1.6;
        }
        .retry-btn {
          padding: 10px 24px;
          background: #2e7d32;
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .retry-btn:hover {
          background: #25632a;
        }
      `}</style>
        </div>
    );
};

export default ErrorState;
