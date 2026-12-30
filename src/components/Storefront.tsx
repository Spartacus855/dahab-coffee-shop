'use client';

import React, { useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  Plus,
  SlidersHorizontal,
  Check,
  ArrowRight,
  ArrowLeft,
  Clock,
  X,
} from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import {
  products,
  categories,
  getMinPrice,
  formatMAD,
  Product,
} from '@/data/catalog';
import { dahabStores } from '@/data/stores';

export function Storefront() {
  const {
    locale,
    t,
    universeFilter,
    setUniverseFilter,
    categoryFilter,
    setCategoryFilter,
    searchQuery,
    setSearchQuery,
    selectedStore,
    setSelectedStore,
    storeModalOpen,
    setStoreModalOpen,
    setActiveProduct,
    addToCart,
  } = useShop();

  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [cityFilter, setCityFilter] = useState<string>('all');

  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  const visibleCategories = useMemo(() => {
    if (universeFilter === 'all') return categories;
    return categories.filter((c) => c.universe === universeFilter);
  }, [universeFilter]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (universeFilter !== 'all' && p.universe !== universeFilter) return false;
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (!q) return true;
      const haystack = [
        p.name.fr,
        p.name.ar,
        p.subtitle.fr,
        p.subtitle.ar,
        p.description.fr,
        p.description.ar,
        ...p.variants.map((v) => `${v.label.fr} ${v.label.ar}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [universeFilter, categoryFilter, searchQuery]);

  const storeCities = useMemo(() => {
    const seen = new Map<string, { fr: string; ar: string }>();
    dahabStores.forEach((s) => seen.set(s.city.fr, s.city));
    return Array.from(seen.values());
  }, []);

  const filteredStores = useMemo(() => {
    if (cityFilter === 'all') return dahabStores;
    return dahabStores.filter((s) => s.city.fr === cityFilter);
  }, [cityFilter]);

  const handleCardAction = (product: Product) => {
    if (product.variants.length === 1 && !product.grindSelectable) {
      addToCart(product, product.variants[0], 1);
      setJustAddedId(product.id);
      setTimeout(() => setJustAddedId(null), 1300);
    } else {
      setActiveProduct(product);
    }
  };

  const handleSelectUniverse = (u: 'all' | 'epicerie' | 'coffeeshop') => {
    setUniverseFilter(u);
    setCategoryFilter('all');
  };

  return (
    <>
      <section className="catalog-section" id="boutique">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">{t.catalog.sectionTitle}</h2>
              <p className="section-subtitle">{t.catalog.sectionSubtitle}</p>
            </div>
          </div>

          <div className="controls-bar">
            <div className="universe-tabs" role="tablist" aria-label="Univers boutique">
              <button
                type="button"
                id="tab-universe-all"
                role="tab"
                aria-selected={universeFilter === 'all'}
                className={`universe-tab ${universeFilter === 'all' ? 'active' : ''}`}
                onClick={() => handleSelectUniverse('all')}
              >
                <span>{t.modes.all}</span>
                <small>{products.length} {locale === 'fr' ? 'collections' : 'تشكيلة'}</small>
              </button>
              <button
                type="button"
                id="tab-universe-epicerie"
                role="tab"
                aria-selected={universeFilter === 'epicerie'}
                className={`universe-tab ${universeFilter === 'epicerie' ? 'active' : ''}`}
                onClick={() => handleSelectUniverse('epicerie')}
              >
                <span>{t.modes.epicerie}</span>
                <small>{t.modes.epicerieSub}</small>
              </button>
              <button
                type="button"
                id="tab-universe-coffeeshop"
                role="tab"
                aria-selected={universeFilter === 'coffeeshop'}
                className={`universe-tab ${universeFilter === 'coffeeshop' ? 'active' : ''}`}
                onClick={() => handleSelectUniverse('coffeeshop')}
              >
                <span>{t.modes.coffeeshop}</span>
                <small>{t.modes.coffeeshopSub}</small>
              </button>
            </div>

            <div className="search-box">
              <Search size={17} />
              <input
                id="catalog-search-input"
                type="search"
                className="search-input"
                placeholder={t.nav.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {universeFilter !== 'epicerie' && (
            <div className="store-bar">
              <div className="store-bar-info">
                <span className="store-bar-dot" aria-hidden="true" />
                <div className="store-bar-meta">
                  <span>{t.storeBar.pickupAt}</span>
                  <strong>
                    {selectedStore.name[locale]} ({selectedStore.city[locale]})
                  </strong>
                  <span className="store-bar-time">{t.storeBar.readyIn}</span>
                </div>
              </div>
              <button
                type="button"
                id="open-store-selector-btn"
                className="store-change-btn"
                onClick={() => setStoreModalOpen(true)}
              >
                {t.storeBar.changeStore}
              </button>
            </div>
          )}

          <div className="category-pills">
            <button
              type="button"
              id="cat-pill-all"
              className={`cat-pill ${categoryFilter === 'all' ? 'active' : ''}`}
              onClick={() => setCategoryFilter('all')}
            >
              {t.catalog.allCategories}
            </button>
            {visibleCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                id={`cat-pill-${cat.id}`}
                className={`cat-pill ${categoryFilter === cat.id ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat.id)}
              >
                {cat.label[locale]}
              </button>
            ))}
          </div>

          {filteredProducts.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                background: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p style={{ color: 'var(--ink-secondary)', marginBottom: 16 }}>
                {t.catalog.noResults}
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setUniverseFilter('all');
                  setCategoryFilter('all');
                  setSearchQuery('');
                }}
              >
                {t.catalog.resetFilters}
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => {
                const minPrice = getMinPrice(product);
                const hasMultiple = product.variants.length > 1 || product.grindSelectable;
                const isAdded = justAddedId === product.id;

                return (
                  <article
                    key={product.id}
                    className="product-card"
                    id={`product-card-${product.id}`}
                  >
                    <div
                      className="product-thumb"
                      onClick={() => setActiveProduct(product)}
                      style={{ cursor: 'pointer' }}
                    >
                      <img src={product.image} alt={product.name[locale]} />
                      <div className="product-badges">
                        <span className="badge badge-universe">
                          {product.universe === 'epicerie'
                            ? t.catalog.badgeEpicerie
                            : t.catalog.badgePickup}
                        </span>
                        {product.badge === 'bestseller' && (
                          <span className="badge badge-highlight">{t.catalog.badgeBestseller}</span>
                        )}
                        {product.badge === 'new' && (
                          <span className="badge badge-highlight">{t.catalog.badgeNew}</span>
                        )}
                        {product.badge === 'natural' && (
                          <span className="badge badge-natural">{t.catalog.badgeNatural}</span>
                        )}
                      </div>
                    </div>

                    <div className="product-body">
                      <h3
                        className="product-title"
                        onClick={() => setActiveProduct(product)}
                        style={{ cursor: 'pointer' }}
                      >
                        {product.name[locale]}
                      </h3>
                      <p className="product-subtitle">{product.subtitle[locale]}</p>

                      <div className="variant-preview-row">
                        {product.variants.slice(0, 3).map((v) => (
                          <span key={v.id} className="variant-chip">
                            {v.label[locale]}
                          </span>
                        ))}
                        {product.variants.length > 3 && (
                          <span className="variant-chip">+{product.variants.length - 3}</span>
                        )}
                      </div>

                      <div className="product-footer">
                        <div className="price-block">
                          {product.variants.length > 1 && (
                            <span className="price-from">{t.catalog.fromPrice}</span>
                          )}
                          <span className="price-value">
                            {formatMAD(minPrice)} <span>{t.catalog.currency}</span>
                          </span>
                        </div>

                        <button
                          type="button"
                          id={`product-btn-${product.id}`}
                          className={`card-action-btn ${isAdded ? 'added' : ''}`}
                          onClick={() => handleCardAction(product)}
                        >
                          {isAdded ? (
                            <>
                              <Check size={15} />
                              <span>{t.catalog.added}</span>
                            </>
                          ) : hasMultiple ? (
                            <>
                              <SlidersHorizontal size={14} />
                              <span>{t.catalog.configure}</span>
                            </>
                          ) : (
                            <>
                              <Plus size={15} />
                              <span>{t.catalog.quickAdd}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* EDITORIAL TERROIR BAND */}
      <section className="terroir-section" id="terroir">
        <div className="container">
          <div className="terroir-header">
            <p className="hero-eyebrow">{t.terroir.eyebrow}</p>
            <h2 className="section-title">{t.terroir.title}</h2>
            <p>{t.terroir.desc}</p>
          </div>

          <div className="terroir-grid">
            <div className="terroir-card">
              <img src="/images/el-salvador.jpg" alt={t.terroir.card1Title} />
              <div className="terroir-card-body">
                <h3>{t.terroir.card1Title}</h3>
                <p>{t.terroir.card1Desc}</p>
                <button
                  type="button"
                  className="terroir-link"
                  onClick={() => {
                    const p = products.find((item) => item.id === 'el-salvador-beans');
                    if (p) setActiveProduct(p);
                  }}
                >
                  <span>{t.terroir.card1Cta}</span>
                  <ArrowIcon size={16} />
                </button>
              </div>
            </div>

            <div className="terroir-card">
              <img src="/images/honey-terroir.jpg" alt={t.terroir.card2Title} />
              <div className="terroir-card-body">
                <h3>{t.terroir.card2Title}</h3>
                <p>{t.terroir.card2Desc}</p>
                <button
                  type="button"
                  className="terroir-link"
                  onClick={() => {
                    setUniverseFilter('epicerie');
                    setCategoryFilter('miel');
                    const el = document.getElementById('boutique');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>{t.terroir.card2Cta}</span>
                  <ArrowIcon size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORES LOCATOR SECTION */}
      <section className="stores-section" id="stores">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="hero-eyebrow">{t.storesSection.eyebrow}</p>
              <h2 className="section-title">{t.storesSection.title}</h2>
              <p className="section-subtitle">{t.storesSection.desc}</p>
            </div>
          </div>

          <div className="category-pills">
            <button
              type="button"
              className={`cat-pill ${cityFilter === 'all' ? 'active' : ''}`}
              onClick={() => setCityFilter('all')}
            >
              {t.storeBar.allCities}
            </button>
            {storeCities.map((city) => (
              <button
                key={city.fr}
                type="button"
                className={`cat-pill ${cityFilter === city.fr ? 'active' : ''}`}
                onClick={() => setCityFilter(city.fr)}
              >
                {city[locale]}
              </button>
            ))}
          </div>

          <div className="stores-grid">
            {filteredStores.map((store) => {
              const isSelected = selectedStore.id === store.id;
              return (
                <div
                  key={store.id}
                  className={`store-card ${isSelected ? 'selected' : ''}`}
                >
                  <div className="store-card-top">
                    <span className="store-city">{store.city[locale]}</span>
                    <span className="store-bar-time">{t.storesSection.pickupReady}</span>
                  </div>
                  <h3 className="store-name">{store.name[locale]}</h3>
                  <p className="store-address">
                    <MapPin
                      size={13}
                      style={{ display: 'inline', marginInlineEnd: 5, verticalAlign: '-2px' }}
                    />
                    {store.address[locale]}
                  </p>
                  <div className="store-card-bottom">
                    <span>
                      <Clock
                        size={13}
                        style={{ display: 'inline', marginInlineEnd: 5, verticalAlign: '-2px' }}
                      />
                      {store.hours}
                    </span>
                    <button
                      type="button"
                      className="store-change-btn"
                      onClick={() => setSelectedStore(store)}
                    >
                      {isSelected ? t.storeBar.selected : t.storeBar.selectThisStore}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STORE PICKER MODAL */}
      {storeModalOpen && (
        <div
          className="overlay"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setStoreModalOpen(false);
          }}
        >
          <div className="modal-box" style={{ padding: 28, maxWidth: 680 }}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setStoreModalOpen(false)}
              aria-label="Fermer"
            >
              <X size={18} />
            </button>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 28,
                marginBottom: 18,
              }}
            >
              {t.storeBar.chooseStoreTitle}
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: 12,
                maxHeight: '60vh',
                overflowY: 'auto',
              }}
            >
              {dahabStores.map((store) => {
                const isSelected = store.id === selectedStore.id;
                return (
                  <button
                    key={store.id}
                    type="button"
                    className={`store-card ${isSelected ? 'selected' : ''}`}
                    style={{ textAlign: 'start' }}
                    onClick={() => {
                      setSelectedStore(store);
                      setStoreModalOpen(false);
                    }}
                  >
                    <span className="store-city">{store.city[locale]}</span>
                    <strong style={{ fontSize: 15 }}>{store.name[locale]}</strong>
                    <span style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                      {store.address[locale]}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--emerald)', fontWeight: 600 }}>
                      {store.hours} · {t.storeBar.readyIn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
