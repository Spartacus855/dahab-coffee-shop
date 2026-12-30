'use client';

import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, ShoppingBag, Leaf } from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import { grindOptions, formatMAD } from '@/data/catalog';

export function ProductModal() {
  const { locale, t, activeProduct, setActiveProduct, addToCart, setCartOpen } = useShop();
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [selectedGrindId, setSelectedGrindId] = useState<string>('beans');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (activeProduct) {
      setSelectedVariantId(activeProduct.variants[0]?.id ?? '');
      setSelectedGrindId('beans');
      setQuantity(1);
    }
  }, [activeProduct]);

  if (!activeProduct) return null;

  const variant =
    activeProduct.variants.find((v) => v.id === selectedVariantId) ??
    activeProduct.variants[0];

  const handleAdd = () => {
    if (!variant) return;
    addToCart(
      activeProduct,
      variant,
      quantity,
      activeProduct.grindSelectable ? selectedGrindId : undefined
    );
    setActiveProduct(null);
    setCartOpen(true);
  };

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setActiveProduct(null);
      }}
    >
      <div className="modal-box">
        <button
          type="button"
          id="close-product-modal"
          className="modal-close"
          onClick={() => setActiveProduct(null)}
          aria-label="Fermer"
        >
          <X size={18} />
        </button>

        <div className="product-modal-grid">
          <div className="product-modal-media">
            <img src={activeProduct.image} alt={activeProduct.name[locale]} />
          </div>

          <div className="product-modal-content">
            <div>
              <span className="badge badge-universe" style={{ marginBottom: 10, display: 'inline-block' }}>
                {activeProduct.universe === 'epicerie'
                  ? t.catalog.badgeEpicerie
                  : t.catalog.badgePickup}
              </span>
              <h2
                id="product-modal-title"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 30,
                  lineHeight: 1.15,
                  marginBottom: 6,
                }}
              >
                {activeProduct.name[locale]}
              </h2>
              <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                {activeProduct.description[locale]}
              </p>

              {activeProduct.noAddedSugar && (
                <div
                  style={{
                    marginTop: 10,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--emerald)',
                    background: 'var(--emerald-soft)',
                    padding: '5px 10px',
                    borderRadius: 8,
                  }}
                >
                  <Leaf size={13} />
                  <span>{t.modal.noSugarBadge}</span>
                </div>
              )}
            </div>

            <div>
              <span className="option-group-label">{t.modal.chooseVariant}</span>
              <div className="variant-list">
                {activeProduct.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    id={`modal-variant-${v.id}`}
                    className={`variant-btn ${variant?.id === v.id ? 'active' : ''}`}
                    onClick={() => setSelectedVariantId(v.id)}
                  >
                    <span className="variant-btn-name">{v.label[locale]}</span>
                    <span className="variant-btn-price">
                      {formatMAD(v.price)} {t.catalog.currency}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {activeProduct.grindSelectable && (
              <div>
                <span className="option-group-label">{t.modal.chooseGrind}</span>
                <div className="grind-pills">
                  {grindOptions.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      id={`modal-grind-${g.id}`}
                      className={`grind-pill ${selectedGrindId === g.id ? 'active' : ''}`}
                      onClick={() => setSelectedGrindId(g.id)}
                    >
                      {g.label[locale]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="qty-row">
              <div className="qty-stepper" aria-label={t.modal.quantity}>
                <button
                  type="button"
                  id="modal-qty-minus"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus size={14} />
                </button>
                <span id="modal-qty-value">{quantity}</span>
                <button
                  type="button"
                  id="modal-qty-plus"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                id="modal-add-to-cart-btn"
                className="btn-primary"
                style={{ flex: 1 }}
                onClick={handleAdd}
              >
                <ShoppingBag size={16} />
                <span>
                  {t.modal.addToCart} · {formatMAD((variant?.price ?? 0) * quantity)}{' '}
                  {t.catalog.currency}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
