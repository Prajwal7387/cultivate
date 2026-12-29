import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * LoadingSpinner Component
 * A themed loading state with a tractor animation.
 */
const LoadingSpinner = ({ message }) => {
    const { t } = useLanguage();
    return (
        <div className="spinner-container">
            <div className="tractor-animation">🚜</div>
            <p className="loading-text">{message || t('LOADING')}</p>
            <style jsx>{`
        .spinner-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          gap: 20px;
          width: 100%;
        }
        .tractor-animation {
          font-size: 50px;
          animation: bounceAndTile 1.5s ease-in-out infinite;
        }
        @keyframes bounceAndTile {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        .loading-text {
          color: #2e7d32;
          font-weight: 600;
          font-size: 1.1rem;
          margin: 0;
        }
      `}</style>
        </div>
    );
};

export default LoadingSpinner;
