import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { tr } from '../../i18n';
import './Header.css';

export const Header = () => {
  const { getCartCount, getFavoritesCount, searchQuery, setSearchQuery, language, setLanguage, selectedModel, setSelectedModel } = useShop();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  const phoneModels = [
    'Apple iPhone 15 Pro Max',
    'Apple iPhone 15 Pro',
    'Apple iPhone 14 Pro Max',
    'Apple iPhone 14',
    'Apple iPhone 13 Pro',
    'Apple iPhone 13',
    'Apple iPhone 12',
    'Samsung Galaxy S24 Ultra',
    'Samsung Galaxy S23',
    'Xiaomi 14 Pro',
    'Xiaomi 13T Pro',
    'Honor 90 Pro',
  ];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsModelDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/catalog');
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== '/catalog' && e.target.value.length > 0) {
      navigate('/catalog');
    }
  };

  const cartCount = getCartCount();
  const favsCount = getFavoritesCount();

  return (
    <header className="header">
      <div className="container header-container">

        {/* Logo */}
        <Link to="/" className="header-logo" aria-label="iSharlotka – главная">
          <span className="logo-text-i">i</span>
          <span className="logo-text-brand">Sharlotka</span>
        </Link>

        {/* Search Bar */}
        <form className="header-search-form" onSubmit={handleSearchSubmit} role="search">
          <input
            type="search"
            placeholder={tr(language,'search')}
            value={searchQuery}
            onChange={handleSearchChange}
            className="header-search-input"
            aria-label="Поиск товаров"
            id="header-search"
          />
          <button type="submit" className="header-search-btn" aria-label="Начать поиск">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
        </form>

        {/* Desktop Nav */}
        <nav className="desktop-header-nav" aria-label="Основная навигация">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>{tr(language,'home')}</Link>
          <Link to="/catalog" className={`nav-link ${location.pathname === '/catalog' ? 'active' : ''}`}>{tr(language,'catalog')}</Link>
          <Link to="/contacts" className={`nav-link ${location.pathname === '/contacts' ? 'active' : ''}`}>{tr(language,'contacts')}</Link>
          <Link to="/orders" className={`nav-link ${location.pathname === '/orders' ? 'active' : ''}`}>{tr(language,'orderHistory')}</Link>
        </nav>

        {/* Phone Model Selector */}
        <div className="header-device-selector" ref={dropdownRef}>
          <button
            className="device-selector-btn"
            onClick={() => setIsModelDropdownOpen(!isModelDropdownOpen)}
            aria-expanded={isModelDropdownOpen}
            aria-haspopup="listbox"
            id="phone-model-selector"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
              <line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
            <span>{selectedModel || tr(language,'chooseModel')}</span>
            <svg className={`chevron ${isModelDropdownOpen ? 'open' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>

          {isModelDropdownOpen && (
            <div className="device-dropdown-menu" role="listbox" aria-label="Список моделей телефонов">
              {phoneModels.map((model, idx) => (
                <button
                  key={idx}
                  className="dropdown-item"
                  role="option"
                  onClick={() => {
                    setSelectedModel(model);
                    setSearchQuery('');
                    setIsModelDropdownOpen(false);
                    navigate('/catalog');
                  }}
                >
                  {model}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Header Actions */}
        <div className="header-actions">
          <div className="language-switch" aria-label="Language">{['uz','ru','en'].map(code=><button key={code} className={language===code?'active':''} onClick={()=>setLanguage(code)}>{code.toUpperCase()}</button>)}</div>
          {/* Favorites */}
          <Link to="/favorites" className="header-icon-btn" aria-label={`Избранное${favsCount > 0 ? `, ${favsCount} товаров` : ''}`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            {favsCount > 0 && (
              <span className="badge-count" aria-hidden="true">{favsCount}</span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="header-cart-btn" aria-label={`Корзина${cartCount > 0 ? `, ${cartCount} товаров` : ''}`} id="header-cart-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span>{tr(language,'cart')}</span>
            {cartCount > 0 && (
              <span className="cart-badge-inline" aria-hidden="true">{cartCount}</span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Открыть меню"
            aria-expanded={isMobileMenuOpen}
            id="mobile-menu-toggle"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          className="mobile-drawer-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Мобильное меню"
        >
          <div className="mobile-drawer-content" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <span className="drawer-logo">iSharlotka</span>
              <button
                className="close-drawer-btn"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Закрыть меню"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <nav className="mobile-nav" aria-label="Мобильная навигация">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>{tr(language,'home')}</Link>
              <Link to="/catalog" onClick={() => setIsMobileMenuOpen(false)}>{tr(language,'catalog')}</Link>
              <Link to="/favorites" onClick={() => setIsMobileMenuOpen(false)}>
                {tr(language,'favorites')} {favsCount > 0 && `(${favsCount})`}
              </Link>
              <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)}>
                {tr(language,'cart')} {cartCount > 0 && `(${cartCount})`}
              </Link>
              <Link to="/orders" onClick={() => setIsMobileMenuOpen(false)}>{tr(language,'orderHistory')}</Link>
              <Link to="/service-terms" onClick={() => setIsMobileMenuOpen(false)}>{tr(language,'serviceTerms')}</Link>
              <Link to="/contacts" onClick={() => setIsMobileMenuOpen(false)}>{tr(language,'contacts')}</Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};
