import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import '../styles/login.css';

/**
 * Premium Login/Register Page (Figma Redesign)
 * 
 * Features:
 * - Split-screen layout
 * - Role selection cards
 * - Demo account quick-login
 * - Form validation and mode switching
 */
const Login = () => {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [userType, setUserType] = useState('farmer');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { showToast } = useToast();
  const { t } = useLanguage();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      setError(t('VALIDATION_REQUIRED_FIELDS'));
      return;
    }

    const users = JSON.parse(localStorage.getItem('cultiv8_users') || '[]');
    if (users.find(u => u.email === formData.email)) {
      setError(t('ERROR_ACCOUNT_EXISTS') || 'An account with this email already exists');
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      type: userType,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      registeredAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('cultiv8_users', JSON.stringify(users));

    setMode('login');
    setError('');
    showToast(t('REGISTRATION_SUCCESS', { role: userType }) || `Registration successful! Please login as ${userType}.`, 'success');
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError(t('ERROR_ENTER_CREDENTIALS') || 'Please enter both email and password');
      return;
    }

    const users = JSON.parse(localStorage.getItem('cultiv8_users') || '[]');
    const user = users.find(u => u.email === formData.email && u.password === formData.password);

    if (!user) {
      setError(t('ERROR_INVALID_CREDENTIALS') || 'Invalid email or password. Try demo login below.');
      return;
    }

    login(user.type, user.name, user.email);
  };

  const quickDemoLogin = (type, name) => {
    login(type, name, `${name.toLowerCase().replace(/\s+/g, '.')}@cultiv8.in`);
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="branding-content">
          <h1 className="brand-logo">Cultiv8</h1>
          <p>{t('BRAND_DESCRIPTION')}</p>
        </div>
      </div>

      {/* Right Authentication Form */}
      <div className="login-right">
        <div className="login-card">
          <div className="login-header">
            <h2>{mode === 'login' ? t('WELCOME_BACK') : t('CREATE_ACCOUNT')}</h2>
            <p>{mode === 'login' ? t('LOGIN_SUBTITLE') : t('REGISTER_SUBTITLE')}</p>
          </div>

          <div className="mode-toggle">
            <button
              className={mode === 'login' ? 'active' : ''}
              onClick={() => { setMode('login'); setError(''); }}
            >
              {t('SIGN_IN')}
            </button>
            <button
              className={mode === 'register' ? 'active' : ''}
              onClick={() => { setMode('register'); setError(''); }}
            >
              {t('REGISTER')}
            </button>
          </div>

          <div className="role-selector">
            <button
              type="button"
              className={`role-btn ${userType === 'farmer' ? 'active' : ''}`}
              onClick={() => setUserType('farmer')}
            >
              <span className="role-icon">👨‍🌾</span>
              <span>{t('FARMER_LABEL')}</span>
            </button>
            <button
              type="button"
              className={`role-btn ${userType === 'buyer' ? 'active' : ''}`}
              onClick={() => setUserType('buyer')}
            >
              <span className="role-icon">🛒</span>
              <span>{t('BUYER_LABEL')}</span>
            </button>
          </div>

          {error && <div className="error-message" style={{ background: '#fef2f2', color: '#dc2626', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem', border: '1px solid #fecaca' }}>{error}</div>}

          {mode === 'register' ? (
            <form onSubmit={handleRegister} className="auth-form">
              <div className="input-group">
                <label>{t('FULL_NAME')}</label>
                <input type="text" name="name" placeholder="Ramesh Kumar" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="input-group">
                <label>{t('EMAIL_ADDRESS')}</label>
                <input type="email" name="email" placeholder="ramesh@example.com" value={formData.email} onChange={handleInputChange} required />
              </div>
              <div className="input-group">
                <label>{t('PHONE_NUMBER')}</label>
                <input type="tel" name="phone" placeholder="9876543210" value={formData.phone} onChange={handleInputChange} required />
              </div>
              <div className="input-group">
                <label>{t('PASSWORD')}</label>
                <input type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleInputChange} required />
              </div>
              <button type="submit" className="submit-btn">{t('CREATE_ACCOUNT')}</button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="auth-form">
              <div className="input-group">
                <label>{t('EMAIL_ADDRESS')}</label>
                <input type="email" name="email" placeholder="your@email.com" value={formData.email} onChange={handleInputChange} required />
              </div>
              <div className="input-group">
                <label>{t('PASSWORD')}</label>
                <input type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleInputChange} required />
              </div>
              <div className="form-addons">
                <label className="remember-me">
                  <input type="checkbox" /> {t('REMEMBER_ME')}
                </label>
                <a href="#" className="forgot-password">{t('FORGOT_PASSWORD')}</a>
              </div>
              <button type="submit" className="submit-btn" style={{ marginTop: '1rem' }}>{t('SIGN_IN')}</button>
            </form>
          )}

          <div className="demo-login">
            <p className="demo-label">{t('QUICK_DEMO')}</p>
            <div className="demo-buttons">
              <button className="demo-btn" onClick={() => quickDemoLogin('farmer', 'Ramesh Kumar')}>
                <span>👨‍🌾</span> {t('FARMER_DEMO')}
              </button>
              <button className="demo-btn" onClick={() => quickDemoLogin('buyer', 'Suresh Patel')}>
                <span>🛒</span> {t('BUYER_DEMO')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
