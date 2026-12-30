'use client';

import React from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import { products, formatMAD } from '@/data/catalog';

const FREE_SHIPPING_THRESHOLD = 250;

export function CartDrawer() {
  const {
    locale,
    t,
    cart,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateQuantity,
    removeFromCart,
    addToCart,
    subtotal,
    shippingCost,
    totalAmount,
    hasEpicerieItems,
  } = useShop();

  if (!cartOpen) return null;

  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const cookieProduct = products.find((p) => p.id === 'patisserie-miel');
  const honeyProduct = products.find((p) => p.id === 'miel-orange');

  return (
    <div
      className="drawer-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) setCartOpen(false);
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <h2>{t.cart.title}</h2>
          <button
            type="button"
            id="close-cart-drawer"
            onClick={() => setCartOpen(false)}
            aria-label="Fermer le panier"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {cart.length > 0 && hasEpicerieItems && (
          <div className="shipping-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Truck size={15} color="var(--gold-deep)" />
              <span>
                {remainingForFree > 0
                  ? t.cart.freeShippingRemaining.replace(
                      '{amount}',
                      formatMAD(remainingForFree)
                    )
                  : t.cart.freeShippingUnlocked}
              </span>
            </div>
            <div className="shipping-progress-track">
              <div
                className={`shipping-progress-fill ${remainingForFree === 0 ? 'complete' : ''}`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div
              style={{
                margin: 'auto',
                textAlign: 'center',
                padding: '32px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: 'var(--bg-sand)',
                  color: 'var(--gold-deep)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ShoppingBag size={24} />
              </span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>
                {t.cart.emptyTitle}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--ink-secondary)', maxWidth: 280 }}>
                {t.cart.emptyDesc}
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setCartOpen(false)}
              >
                {t.cart.exploreBtn}
              </button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.key} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name[locale]}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <div className="cart-item-title">{item.name[locale]}</div>
                    <div className="cart-item-meta">
                      {item.variantLabel[locale]}
                      {item.grindLabel ? ` · ${item.grindLabel[locale]}` : ''}
                    </div>
                    <div className="cart-item-bottom">
                      <div className="qty-stepper" style={{ transform: 'scale(0.88)', transformOrigin: 'inline-start' }}>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label="Diminuer"
                        >
                          <Minus size={12} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label="Augmenter"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <strong style={{ fontSize: 14.5 }}>
                          {formatMAD(item.unitPrice * item.quantity)} {t.catalog.currency}
                        </strong>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={t.cart.remove}
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Smart Upsell Suggestions */}
              <div className="upsell-box">
                <div className="upsell-title">{t.cart.upsellTitle}</div>
                {cookieProduct && (
                  <div className="upsell-row">
                    <span>
                      {cookieProduct.variants[0].label[locale]} ·{' '}
                      <strong>8 {t.catalog.currency}</strong>
                    </span>
                    <button
                      type="button"
                      className="upsell-add"
                      onClick={() =>
                        addToCart(cookieProduct, cookieProduct.variants[0], 1)
                      }
                    >
                      + {t.catalog.quickAdd}
                    </button>
                  </div>
                )}
                {honeyProduct && (
                  <div className="upsell-row">
                    <span>
                      {honeyProduct.name[locale]} ({honeyProduct.variants[0].label[locale]}) ·{' '}
                      <strong>12 {t.catalog.currency}</strong>
                    </span>
                    <button
                      type="button"
                      className="upsell-add"
                      onClick={() =>
                        addToCart(honeyProduct, honeyProduct.variants[0], 1)
                      }
                    >
                      + {t.catalog.quickAdd}
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>{t.cart.subtotal}</span>
              <span>
                {formatMAD(subtotal)} {t.catalog.currency}
              </span>
            </div>
            <div className="summary-row">
              <span>{t.cart.shipping}</span>
              <span>
                {!hasEpicerieItems
                  ? t.cart.pickupFree
                  : shippingCost === 0
                    ? t.cart.free
                    : `${formatMAD(shippingCost)} ${t.catalog.currency}`}
              </span>
            </div>
            <div className="summary-row total">
              <span>{t.cart.total}</span>
              <span id="cart-total-amount">
                {formatMAD(totalAmount)} {t.catalog.currency}
              </span>
            </div>

            <button
              type="button"
              id="proceed-to-checkout-btn"
              className="btn-primary"
              style={{ width: '100%', marginTop: 6 }}
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
            >
              <ShieldCheck size={17} />
              <span>{t.cart.checkoutBtn}</span>
            </button>

            <div className="secure-caption">
              <ShieldCheck size={13} color="var(--emerald)" />
              <span>{t.cart.secureNote}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
