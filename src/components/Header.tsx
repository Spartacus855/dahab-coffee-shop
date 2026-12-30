'use client';

import React from 'react';
import { Globe, ShoppingBag, Receipt } from 'lucide-react';
import { useShop } from '@/context/ShopContext';

export function Header() {
  const {
    locale,
    toggleLocale,
    t,
    cartCount,
    orders,
    setCartOpen,
    setOrdersOpen,
    setUniverseFilter,
    setCategoryFilter,
  } = useShop();

  const jumpToUniverse = (universe: 'epicerie' | 'coffeeshop') => {
    setUniverseFilter(universe);
    setCategoryFilter('all');
    const el = document.getElementById('boutique');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <div className="zellige-strip" aria-hidden="true" />
      <div className="container header-inner">
        <a href="#top" className="brand-mark" id="brand-home-link" aria-label="Dahab Café">
          <img
            src="/images/logo-dahab.png"
            alt="DAHAB CAFÉ"
            className="brand-logo-img"
          />
        </a>

        <nav
          className="header-nav"
          aria-label={locale === 'fr' ? 'Navigation principale' : 'التنقل الرئيسي'}
        >
          <button
            type="button"
            className="nav-link"
            id="nav-epicerie"
            onClick={() => jumpToUniverse('epicerie')}
          >
            {t.nav.epicerie}
          </button>
          <button
            type="button"
            className="nav-link"
            id="nav-coffeeshop"
            onClick={() => jumpToUniverse('coffeeshop')}
          >
            {t.nav.coffeeshop}
          </button>
          <a href="#terroir" className="nav-link" id="nav-terroir">
            {t.nav.terroir}
          </a>
          <a href="#stores" className="nav-link" id="nav-stores">
            {t.nav.stores}
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            id="open-orders-btn"
            className="lang-toggle"
            onClick={() => setOrdersOpen(true)}
            title={locale === 'fr' ? 'Mes commandes test' : 'طلباتي التجريبية'}
          >
            <Receipt size={15} />
            <span>{orders.length}</span>
          </button>

          <button
            type="button"
            id="lang-toggle-btn"
            className="lang-toggle"
            onClick={toggleLocale}
            aria-label={locale === 'fr' ? 'Passer en Arabe' : 'التحويل إلى الفرنسية'}
          >
            <Globe size={15} />
            <span>{locale === 'fr' ? 'العربية' : 'FR'}</span>
          </button>

          <button
            type="button"
            id="open-cart-btn"
            className="cart-trigger"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={16} />
            <span>{t.nav.cart}</span>
            <span className="cart-badge" id="header-cart-count">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
