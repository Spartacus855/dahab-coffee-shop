'use client';

import React from 'react';
import { X, Receipt, ShieldCheck, Banknote } from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import { formatMAD } from '@/data/catalog';

export function OrdersModal() {
  const { locale, t, orders, ordersOpen, setOrdersOpen } = useShop();

  if (!ordersOpen) return null;

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={locale === 'fr' ? 'Historique des commandes démo' : 'سجل الطلبات التجريبية'}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOrdersOpen(false);
      }}
    >
      <div className="modal-box" style={{ padding: 28, maxWidth: 680 }}>
        <button
          type="button"
          id="close-orders-modal"
          className="modal-close"
          onClick={() => setOrdersOpen(false)}
          aria-label="Fermer"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <Receipt size={22} color="var(--gold-deep)" />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28 }}>
            {locale === 'fr' ? 'Mes Commandes & Reçus CMI' : 'طلباتي وإيصالات الدفع CMI'}
          </h2>
        </div>
        <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 20 }}>
          {locale === 'fr'
            ? 'Transactions enregistrées localement via votre compte de paiement test CMI (#600008551).'
            : 'المعاملات المسجلة محلياً عبر حساب الدفع التجريبي CMI (#600008551).'}
        </p>

        {orders.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '36px 16px',
              background: 'var(--bg-alabaster)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            {locale === 'fr'
              ? 'Aucune commande test pour le moment. Ajoutez un produit au panier et testez le paiement CMI !'
              : 'لا توجد طلبات تجريبية بعد. أضف منتجاً إلى السلة وجرّب الدفع عبر CMI!'}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxHeight: '60vh', overflowY: 'auto' }}>
            {orders.map((order) => (
              <div
                key={order.orderRef}
                style={{
                  background: 'var(--bg-alabaster)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 12,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <div>
                    <strong style={{ fontSize: 16 }}>{order.orderRef}</strong>
                    <span style={{ fontSize: 12, color: 'var(--ink-muted)', marginInlineStart: 8 }}>
                      {new Date(order.createdAt).toLocaleTimeString(locale === 'ar' ? 'ar-MA' : 'fr-MA', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <strong style={{ fontSize: 16, color: 'var(--gold-deep)' }}>
                    {formatMAD(order.totalAmount)} {t.catalog.currency}
                  </strong>
                </div>

                <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                  {order.customerName} · {order.city}
                  {order.pickupStoreName ? ` · ${order.pickupStoreName[locale]}` : ''}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {order.items.map((item) => (
                    <span key={item.key} className="variant-chip">
                      {item.quantity}× {item.name[locale]} ({item.variantLabel[locale]})
                    </span>
                  ))}
                </div>

                {order.cmiReceipt ? (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: 12,
                      color: 'var(--emerald)',
                      background: 'var(--emerald-soft)',
                      padding: '6px 10px',
                      borderRadius: 8,
                      fontWeight: 600,
                    }}
                  >
                    <ShieldCheck size={14} />
                    <span>
                      {order.cmiReceipt.cardBrand} ({order.cmiReceipt.maskedCard}) · TransId:{' '}
                      {order.cmiReceipt.transId} · Auth: {order.cmiReceipt.authCode}
                    </span>
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12,
                      color: 'var(--ink-secondary)',
                      fontWeight: 600,
                    }}
                  >
                    <Banknote size={14} color="var(--gold-deep)" />
                    <span>{t.checkout.paymentStatusCod}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
