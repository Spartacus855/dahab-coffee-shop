'use client';

import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  CreditCard,
  Banknote,
  CheckCircle2,
  Lock,
  MessageCircle,
  Loader2,
  Sparkles,
  AlertTriangle,
  Receipt,
} from 'lucide-react';
import { useShop, DemoOrder } from '@/context/ShopContext';
import { moroccanCities } from '@/data/i18n';
import { openDahabStores } from '@/data/stores';
import { formatMAD } from '@/data/catalog';

type PaymentMethod = 'cmi' | 'cod';
type CheckoutStep = 'form' | 'cmi_3ds' | 'confirmed';

interface CmiSession {
  mode: 'live' | 'sandbox';
  gatewayUrl: string;
  fields: Record<string, string>;
}

interface FakeTestCard {
  id: string;
  label: { fr: string; ar: string };
  statusTag: { fr: string; ar: string };
  approved: boolean;
  number: string;
  expiry: string;
  cvc: string;
  otp: string;
}

const FAKE_TEST_CARDS: FakeTestCard[] = [
  {
    id: 'visa-ok',
    label: { fr: 'Visa CMI Maroc', ar: 'فيزا CMI المغرب' },
    statusTag: { fr: 'Approuvée', ar: 'مقبولة' },
    approved: true,
    number: '4539 0011 2233 8421',
    expiry: '09/28',
    cvc: '742',
    otp: '123456',
  },
  {
    id: 'mc-ok',
    label: { fr: 'Mastercard Maroc', ar: 'ماستركارد المغرب' },
    statusTag: { fr: 'Approuvée', ar: 'مقبولة' },
    approved: true,
    number: '5204 8810 4490 1102',
    expiry: '11/29',
    cvc: '318',
    otp: '654321',
  },
  {
    id: 'declined',
    label: { fr: 'Carte Test Refusée', ar: 'بطاقة مرفوضة للاختبار' },
    statusTag: { fr: 'Solde insuffisant', ar: 'رصيد غير كافٍ' },
    approved: false,
    number: '4000 0000 0000 0002',
    expiry: '04/27',
    cvc: '999',
    otp: '000000',
  },
];

export function CheckoutModal() {
  const {
    locale,
    t,
    cart,
    subtotal,
    shippingCost,
    totalAmount,
    hasEpicerieItems,
    hasCoffeeShopItems,
    selectedStore,
    setSelectedStore,
    checkoutOpen,
    setCheckoutOpen,
    clearCart,
    recordOrder,
    setOrdersOpen,
  } = useShop();

  const [step, setStep] = useState<CheckoutStep>('form');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cmi');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [address, setAddress] = useState('');
  const [pickupTime, setPickupTime] = useState('now');
  const [error, setError] = useState('');
  const [cmiError, setCmiError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fake CMI 3D-Secure Sandbox state
  const [orderRef, setOrderRef] = useState('');
  const [cmiSession, setCmiSession] = useState<CmiSession | null>(null);
  const [selectedCardId, setSelectedCardId] = useState<string>('visa-ok');
  const [cardNumber, setCardNumber] = useState(FAKE_TEST_CARDS[0].number);
  const [cardExpiry, setCardExpiry] = useState(FAKE_TEST_CARDS[0].expiry);
  const [cardCvc, setCardCvc] = useState(FAKE_TEST_CARDS[0].cvc);
  const [otpCode, setOtpCode] = useState(FAKE_TEST_CARDS[0].otp);
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  if (!checkoutOpen) return null;

  const resetAndClose = () => {
    setStep('form');
    setError('');
    setCmiError('');
    setLoading(false);
    setCmiSession(null);
    setCheckoutOpen(false);
  };

  const fillDemoCustomer = () => {
    setFullName(locale === 'fr' ? 'Karim Benali (Compte Démo)' : 'كريم بنعلي (حساب تجريبي)');
    setPhone('+212 6 61 12 23 34');
    setEmail('karim.demo@dahabcoffee.ma');
    setCity('Casablanca');
    setAddress(
      locale === 'fr'
        ? '14 Boulevard d’Anfa, Quartier Gauthier, Casablanca'
        : '14 شارع أنفا، حي غوتييه، الدار البيضاء'
    );
    setError('');
  };

  const applyTestCard = (card: FakeTestCard) => {
    setSelectedCardId(card.id);
    setCardNumber(card.number);
    setCardExpiry(card.expiry);
    setCardCvc(card.cvc);
    setOtpCode(card.otp);
    setCmiError('');
  };

  const submitFormToLiveCmi = (session: CmiSession) => {
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = session.gatewayUrl;
    Object.entries(session.fields).forEach(([key, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !phone.trim() || (hasEpicerieItems && !address.trim())) {
      setError(t.checkout.requiredError);
      return;
    }

    const generatedOrderId = `DHB-${Date.now().toString().slice(-6)}`;
    setOrderRef(generatedOrderId);

    if (paymentMethod === 'cod') {
      const newOrder: DemoOrder = {
        orderRef: generatedOrderId,
        createdAt: new Date().toISOString(),
        customerName: fullName,
        customerPhone: phone,
        city,
        address: hasEpicerieItems ? address : undefined,
        pickupStoreName: hasCoffeeShopItems ? selectedStore.name : undefined,
        paymentMethod: 'cod',
        totalAmount,
        items: [...cart],
      };
      recordOrder(newOrder);
      setConfirmedOrder(newOrder);
      clearCart();
      setStep('confirmed');
      return;
    }

    // CMI Maroc Secure Payment Initialization (server-side SHA-512 signing)
    setLoading(true);
    try {
      const res = await fetch('/api/cmi/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: generatedOrderId,
          amount: totalAmount,
          customerName: fullName,
          customerEmail: email || 'client@dahabcoffee.ma',
          customerPhone: phone,
          city,
          address: hasEpicerieItems ? address : selectedStore.name[locale],
          lang: locale,
        }),
      });

      if (!res.ok) throw new Error('CMI initiate failed');
      const data: CmiSession = await res.json();
      setCmiSession(data);
      setCmiError('');

      if (data.mode === 'live') {
        submitFormToLiveCmi(data);
      } else {
        setStep('cmi_3ds');
      }
    } catch {
      setError(
        locale === 'fr'
          ? 'Impossible d’initialiser la passerelle CMI. Veuillez réessayer.'
          : 'تعذر الاتصال ببوابة CMI. يرجى المحاولة مرة أخرى.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleValidate3DS = async (e: React.FormEvent) => {
    e.preventDefault();
    setCmiError('');
    setLoading(true);

    try {
      const res = await fetch('/api/cmi/sandbox-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: orderRef,
          amount: totalAmount,
          cardNumber,
          cardHolder: fullName,
          otpCode,
        }),
      });

      const result = await res.json();

      if (!res.ok || !result.approved) {
        setCmiError(
          locale === 'fr'
            ? result.messageFr || 'Paiement refusé par la banque de test.'
            : result.messageAr || 'تم رفض عملية الدفع من طرف البنك التجريبي.'
        );
        return;
      }

      const newOrder: DemoOrder = {
        orderRef,
        createdAt: new Date().toISOString(),
        customerName: fullName,
        customerPhone: phone,
        city,
        address: hasEpicerieItems ? address : undefined,
        pickupStoreName: hasCoffeeShopItems ? selectedStore.name : undefined,
        paymentMethod: 'cmi',
        totalAmount,
        items: [...cart],
        cmiReceipt: {
          merchantId: result.merchantId,
          transId: result.transId,
          authCode: result.authCode,
          maskedCard: result.maskedCard,
          cardBrand: result.cardBrand,
          cmiAction: result.cmiAction,
          hashVerified: result.hashVerified,
        },
      };

      recordOrder(newOrder);
      setConfirmedOrder(newOrder);
      clearCart();
      setStep('confirmed');
    } catch {
      setCmiError(
        locale === 'fr'
          ? 'Erreur de validation avec le simulateur CMI.'
          : 'حدث خطأ أثناء التحقق عبر محاكي CMI.'
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappSummary = encodeURIComponent(
    `Bonjour Dahab Coffee, je viens de passer la commande ${orderRef} (${formatMAD(
      confirmedOrder?.totalAmount ?? 0
    )} DH) au nom de ${fullName}.`
  );

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && step !== 'cmi_3ds') resetAndClose();
      }}
    >
      <div className="modal-box checkout-modal">
        <button
          type="button"
          id="close-checkout-modal"
          className="modal-close"
          onClick={resetAndClose}
          aria-label="Fermer"
        >
          <X size={18} />
        </button>

        {step === 'form' && (
          <>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                paddingInlineEnd: 40,
              }}
            >
              <h2
                id="checkout-modal-title"
                style={{ fontFamily: 'var(--font-display)', fontSize: 32 }}
              >
                {t.checkout.title}
              </h2>
              <button
                type="button"
                id="fill-demo-customer-btn"
                className="store-change-btn"
                onClick={fillDemoCustomer}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Sparkles size={14} />
                <span>
                  {locale === 'fr' ? 'Remplir client démo' : 'تعبئة حساب تجريبي'}
                </span>
              </button>
            </div>

            <div className="checkout-grid">
              <form onSubmit={handleSubmitOrder}>
                <div className="form-grid">
                  <div className="form-field full">
                    <label htmlFor="checkout-name">{t.checkout.fullName} *</label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      placeholder={t.checkout.fullNamePlaceholder}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="checkout-phone">{t.checkout.phone} *</label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      placeholder={t.checkout.phonePlaceholder}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="checkout-email">{t.checkout.email}</label>
                    <input
                      id="checkout-email"
                      type="email"
                      placeholder={t.checkout.emailPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  {hasEpicerieItems && (
                    <>
                      <div className="form-field">
                        <label htmlFor="checkout-city">{t.checkout.city} *</label>
                        <select
                          id="checkout-city"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                        >
                          {moroccanCities.map((c) => (
                            <option key={c.fr} value={c.fr}>
                              {c[locale]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-field full">
                        <label htmlFor="checkout-address">{t.checkout.address} *</label>
                        <input
                          id="checkout-address"
                          type="text"
                          required
                          placeholder={t.checkout.addressPlaceholder}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                        />
                      </div>
                    </>
                  )}

                  {hasCoffeeShopItems && (
                    <>
                      <div className="form-field">
                        <label htmlFor="checkout-store">{t.checkout.pickupStore}</label>
                        <select
                          id="checkout-store"
                          value={selectedStore.id}
                          onChange={(e) => {
                            const found = openDahabStores.find((s) => s.id === e.target.value);
                            if (found) setSelectedStore(found);
                          }}
                        >
                          {Array.from(new Set(openDahabStores.map((s) => s.city.fr))).map((cityFr) => {
                            const group = openDahabStores.filter((s) => s.city.fr === cityFr);
                            return (
                              <optgroup key={cityFr} label={group[0].city[locale]}>
                                {group.map((s) => (
                                  <option key={s.id} value={s.id}>
                                    {s.name[locale]}
                                  </option>
                                ))}
                              </optgroup>
                            );
                          })}
                        </select>
                      </div>

                      <div className="form-field">
                        <label htmlFor="checkout-pickup-time">{t.checkout.pickupTime}</label>
                        <select
                          id="checkout-pickup-time"
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                        >
                          <option value="now">{t.checkout.pickupNow}</option>
                          <option value="20">{t.checkout.pickup20}</option>
                          <option value="30">{t.checkout.pickup30}</option>
                          <option value="60">{t.checkout.pickup60}</option>
                        </select>
                      </div>
                    </>
                  )}
                </div>

                <div style={{ marginTop: 22 }}>
                  <span className="option-group-label">{t.checkout.paymentMethodTitle}</span>
                  <div className="payment-cards">
                    <button
                      type="button"
                      id="pay-method-cmi"
                      className={`payment-option ${paymentMethod === 'cmi' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('cmi')}
                    >
                      <span className="payment-radio" />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
                          <CreditCard size={16} color="var(--gold-deep)" />
                          <span>{t.checkout.cmiTitle}</span>
                        </div>
                        <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 3 }}>
                          {t.checkout.cmiDesc}
                        </p>
                        <div className="cmi-badge-row">
                          <span className="card-brand-chip">CMI TEST #600008551</span>
                          <span className="card-brand-chip">VISA</span>
                          <span className="card-brand-chip">MASTERCARD</span>
                          <span className="card-brand-chip">3D-SECURE</span>
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      id="pay-method-cod"
                      className={`payment-option ${paymentMethod === 'cod' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('cod')}
                    >
                      <span className="payment-radio" />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
                          <Banknote size={16} color="var(--emerald)" />
                          <span>{t.checkout.codTitle}</span>
                        </div>
                        <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 3 }}>
                          {t.checkout.codDesc}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                {error && (
                  <p
                    style={{
                      marginTop: 12,
                      padding: '10px 14px',
                      borderRadius: 10,
                      background: 'var(--danger-soft)',
                      color: 'var(--danger)',
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  id="submit-checkout-btn"
                  className="btn-primary"
                  disabled={loading}
                  style={{ width: '100%', marginTop: 20 }}
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} />
                      <span>{t.checkout.processing}</span>
                    </>
                  ) : (
                    <>
                      <Lock size={16} />
                      <span>
                        {paymentMethod === 'cmi'
                          ? `${t.checkout.payNowBtn} · ${formatMAD(totalAmount)} ${t.catalog.currency}`
                          : `${t.checkout.confirmCodBtn} · ${formatMAD(totalAmount)} ${t.catalog.currency}`}
                      </span>
                    </>
                  )}
                </button>
              </form>

              <aside className="checkout-summary-card">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22 }}>
                  {t.cart.title} ({cart.reduce((a, b) => a + b.quantity, 0)})
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 240, overflowY: 'auto' }}>
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                        fontSize: 13,
                        paddingBottom: 8,
                        borderBottom: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div>
                        <strong>
                          {item.quantity}× {item.name[locale]}
                        </strong>
                        <div style={{ color: 'var(--ink-secondary)', fontSize: 12 }}>
                          {item.variantLabel[locale]}
                          {item.grindLabel ? ` · ${item.grindLabel[locale]}` : ''}
                        </div>
                      </div>
                      <strong style={{ whiteSpace: 'nowrap' }}>
                        {formatMAD(item.unitPrice * item.quantity)} {t.catalog.currency}
                      </strong>
                    </div>
                  ))}
                </div>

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
                  <span>
                    {formatMAD(totalAmount)} {t.catalog.currency}
                  </span>
                </div>
              </aside>
            </div>
          </>
        )}

        {step === 'cmi_3ds' && cmiSession && (
          <div style={{ maxWidth: 620, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <ShieldCheck size={24} color="var(--emerald)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28 }}>
                {t.checkout.cmiGatewayTitle}
              </h2>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
              {locale === 'fr'
                ? `Compte marchand de test CMI #${cmiSession.fields.clientid} · Aucun montant réel n’est débité.`
                : `حساب تاجر تجريبي CMI #${cmiSession.fields.clientid} · لن يتم خصم أي مبلغ حقيقي.`}
            </p>

            {/* Fake Test Cards Preset Selector */}
            <div style={{ marginTop: 16 }}>
              <span className="option-group-label">
                {locale === 'fr'
                  ? 'Choisir une carte de test (Compte Factice CMI)'
                  : 'اختر بطاقة اختبار (حساب دفع تجريبي)'}
              </span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                  gap: 8,
                }}
              >
                {FAKE_TEST_CARDS.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    id={`test-card-${card.id}`}
                    className={`variant-btn ${selectedCardId === card.id ? 'active' : ''}`}
                    onClick={() => applyTestCard(card)}
                  >
                    <span className="variant-btn-name">{card.label[locale]}</span>
                    <span style={{ fontSize: 11.5, fontFamily: 'monospace', color: 'var(--ink-secondary)' }}>
                      •••• {card.number.slice(-4)}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: card.approved ? 'var(--emerald)' : 'var(--danger)',
                      }}
                    >
                      {card.statusTag[locale]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="cmi-sandbox-box">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 12,
                  paddingBottom: 12,
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    {t.checkout.orderRef}
                  </div>
                  <strong>{orderRef}</strong>
                </div>
                <div style={{ textAlign: 'end' }}>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    MAD (ISO 504)
                  </div>
                  <strong style={{ fontSize: 20, color: 'var(--gold-deep)' }}>
                    {formatMAD(totalAmount)} {t.catalog.currency}
                  </strong>
                </div>
              </div>

              <div className="hash-pill">
                <strong>{t.checkout.cmiHashInfo}</strong>
                <br />
                clientid={cmiSession.fields.clientid} · HASH (SHA-512):{' '}
                {cmiSession.fields.HASH?.slice(0, 38)}…
              </div>

              <form onSubmit={handleValidate3DS} className="form-grid">
                <div className="form-field full">
                  <label htmlFor="cmi-card">{t.checkout.cardNumber}</label>
                  <input
                    id="cmi-card"
                    type="text"
                    dir="ltr"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="cmi-exp">{t.checkout.cardExpiry}</label>
                  <input
                    id="cmi-exp"
                    type="text"
                    dir="ltr"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="cmi-cvc">{t.checkout.cardCvc}</label>
                  <input
                    id="cmi-cvc"
                    type="text"
                    dir="ltr"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field full">
                  <label htmlFor="cmi-otp">{t.checkout.otpLabel}</label>
                  <input
                    id="cmi-otp"
                    type="text"
                    dir="ltr"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    required
                  />
                </div>

                {cmiError && (
                  <div
                    id="cmi-decline-error"
                    className="form-field full"
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 14px',
                      borderRadius: 10,
                      background: 'var(--danger-soft)',
                      color: 'var(--danger)',
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    <AlertTriangle size={16} />
                    <span>{cmiError}</span>
                  </div>
                )}

                <div
                  className="form-field full"
                  style={{ display: 'flex', flexDirection: 'row', gap: 10, marginTop: 6 }}
                >
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setStep('form')}
                  >
                    {t.checkout.cancel3ds}
                  </button>
                  <button
                    type="submit"
                    id="validate-cmi-3ds-btn"
                    className="btn-primary"
                    disabled={loading}
                    style={{ flex: 1 }}
                  >
                    {loading ? <Loader2 size={15} /> : <Lock size={15} />}
                    <span>{t.checkout.validate3ds}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {step === 'confirmed' && confirmedOrder && (
          <div className="success-box" id="order-confirmed-view">
            <span className="success-icon">
              <CheckCircle2 size={32} />
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34 }}>
              {t.checkout.orderSuccessTitle}
            </h2>
            <p style={{ color: 'var(--ink-secondary)', maxWidth: 460 }}>
              {t.checkout.orderSuccessDesc}
            </p>

            <div className="order-ref-box" style={{ width: '100%', maxWidth: 460 }}>
              <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                {t.checkout.orderRef}
              </span>
              <strong style={{ fontSize: 22, letterSpacing: '0.06em' }}>
                {confirmedOrder.orderRef}
              </strong>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--emerald)' }}>
                {confirmedOrder.paymentMethod === 'cmi'
                  ? t.checkout.paymentStatusPaid
                  : t.checkout.paymentStatusCod}{' '}
                · {formatMAD(confirmedOrder.totalAmount)} {t.catalog.currency}
              </span>

              {confirmedOrder.cmiReceipt && (
                <div
                  style={{
                    marginTop: 10,
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: 12,
                    color: 'var(--ink-secondary)',
                    display: 'grid',
                    gap: 4,
                    textAlign: 'start',
                  }}
                >
                  <div>
                    <strong>{confirmedOrder.cmiReceipt.cardBrand}</strong> ·{' '}
                    <span dir="ltr">{confirmedOrder.cmiReceipt.maskedCard}</span>
                  </div>
                  <div>
                    TransId: <code>{confirmedOrder.cmiReceipt.transId}</code> · Auth:{' '}
                    <code>{confirmedOrder.cmiReceipt.authCode}</code>
                  </div>
                  <div style={{ color: 'var(--emerald)', fontWeight: 600 }}>
                    ✓ {confirmedOrder.cmiReceipt.cmiAction} · SHA-512{' '}
                    {locale === 'fr' ? 'vérifié' : 'موثّق'}
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 8 }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  resetAndClose();
                  setOrdersOpen(true);
                }}
              >
                <Receipt size={16} />
                <span>{locale === 'fr' ? 'Voir mes reçus' : 'عرض إيصالاتي'}</span>
              </button>
              <a
                href={`https://wa.me/212539707575?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MessageCircle size={16} />
                <span>{t.checkout.whatsappBtn}</span>
              </a>
              <button
                type="button"
                id="continue-shopping-btn"
                className="btn-primary"
                onClick={resetAndClose}
              >
                {t.checkout.continueShopping}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
