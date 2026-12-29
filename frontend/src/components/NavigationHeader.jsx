import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const NavigationHeader = ({ userRole, activePage, onLogout, onToggleRole, onNavigate, onAddListing }) => {
    const { language, setLanguage, t } = useLanguage();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const navItems = [
        { id: 'listings', icon: '🌾', label: t('NAV_LISTINGS') || 'Listings' },
        { id: 'market', icon: '📈', label: t('NAV_MARKET') || 'Market Prices' },
        { id: 'chat', icon: '💬', label: t('NAV_CHAT') || 'Deal Room' },
        { id: 'knowledge', icon: '📚', label: t('NAV_KNOWLEDGE') || 'Knowledge Hub' }
    ];

    const isActive = (id) => activePage === id || (id === 'listings' && (activePage === 'details' || activePage === 'create'));

    return (
        <header className="app-header">
            <div className="header-container">
                <div className="logo-section" onClick={() => onNavigate('listings')}>
                    <div className="logo-badge">🌿</div>
                    <div className="logo-text-wrap">
                        <h1 className="logo-text">Cultiv8</h1>
                        <span className="logo-tag">Agri Exchange</span>
                    </div>
                </div>

                <nav className="header-nav-pills" aria-label="Main navigation">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            className={`nav-pill-btn ${isActive(item.id) ? 'active' : ''}`}
                            onClick={() => onNavigate(item.id)}
                        >
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="nav-actions">
                    {userRole === 'FARMER' && onAddListing && (
                        <button className="header-add-btn" onClick={onAddListing}>
                            + List Crop
                        </button>
                    )}

                    <button
                        className={`role-chip-btn ${userRole === 'BUYER' ? 'buyer' : 'farmer'}`}
                        onClick={onToggleRole}
                        title="Click to switch role"
                    >
                        <span>{userRole === 'FARMER' ? '👨‍🌾' : '🛒'}</span>
                        <span>{userRole === 'FARMER' ? t('FARMER_LABEL') || 'Farmer' : t('BUYER_LABEL') || 'Buyer'}</span>
                    </button>

                    <div className="profile-section" ref={menuRef}>
                        <div className="user-greeting" onClick={() => setDropdownOpen(prev => !prev)}>
                            <span className="greeting-text">{language.toUpperCase()}</span>
                            <div className="avatar-circle">
                                {userRole === 'FARMER' ? '👨‍🌾' : '🛒'}
                            </div>
                        </div>

                        {dropdownOpen && (
                            <div className="profile-dropdown">
                                <div className="dropdown-item" onClick={() => { onToggleRole(); setDropdownOpen(false); }}>
                                    🔄 {t('SWITCH_TO') || 'Switch to'} {userRole === 'FARMER' ? t('BUYER_LABEL') || 'Buyer' : t('FARMER_LABEL') || 'Farmer'}
                                </div>

                                <div className="dropdown-divider" />

                                <div className="language-selector">
                                    <p className="dropdown-label">{t('SELECT_LANGUAGE') || 'Language'}</p>
                                    <div className="lang-grid">
                                        {['en', 'hi', 'mr', 'gu', 'kn'].map(lang => (
                                            <button
                                                key={lang}
                                                className={`lang-option ${language === lang ? 'active' : ''}`}
                                                onClick={() => { setLanguage(lang); setDropdownOpen(false); }}
                                            >
                                                {lang.toUpperCase()}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="dropdown-divider" />

                                <div className="dropdown-item logout" onClick={onLogout}>
                                    🚪 {t('LOGOUT') || 'Logout'}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <nav className="mobile-nav-strip" aria-label="Mobile navigation">
                {navItems.map(item => (
                    <button
                        key={item.id}
                        className={`nav-pill-btn ${isActive(item.id) ? 'active' : ''}`}
                        onClick={() => onNavigate(item.id)}
                    >
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>
        </header>
    );
};

export default NavigationHeader;
