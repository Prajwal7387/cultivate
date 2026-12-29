import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/footer.css';

const Footer = () => {
    const { t } = useLanguage();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer">
            <div className="footer-content">
                <div className="platform-info">
                    <span className="brand">{t('FOOTER_BRAND')}</span>
                </div>
                <div className="copyright">
                    {t('FOOTER_COPYRIGHT', { year: currentYear })}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
