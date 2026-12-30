'use client';

import React from 'react';
import { Phone, Mail, Globe, ShieldCheck } from 'lucide-react';
import { useShop } from '@/context/ShopContext';

export function Footer() {
  const { t, setUniverseFilter, setCategoryFilter } = useShop();

  const jumpTo = (universe: 'epicerie' | 'coffeeshop') => {
    setUniverseFilter(universe);
    setCategoryFilter('all');
    const el = document.getElementById('boutique');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark" style={{ marginBottom: 16 }}>
              <img
                src="/images/logo-dahab-light.png"
                alt="DAHAB CAFÉ"
                className="brand-logo-img footer-logo-img"
              />
            </div>
            <p className="footer-text">{t.footer.about}</p>
          </div>

          <div>
            <h3 className="footer-title">{t.footer.linksTitle}</h3>
            <ul className="footer-list">
              <li>
                <button type="button" onClick={() => jumpTo('epicerie')}>
                  {t.nav.epicerie}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => jumpTo('coffeeshop')}>
                  {t.nav.coffeeshop}
                </button>
              </li>
              <li>
                <a href="#terroir">{t.nav.terroir}</a>
              </li>
              <li>
                <a href="#stores">{t.nav.stores}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">{t.footer.contactTitle}</h3>
            <ul className="footer-list">
              <li>
                <a
                  href="tel:+212539707575"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <Phone size={14} color="#e4bd77" />
                  <span dir="ltr">05 39 70 75 75</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@cafesdahab.com"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <Mail size={14} color="#e4bd77" />
                  <span>info@cafesdahab.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://dahabcoffee.ma"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <Globe size={14} color="#e4bd77" />
                  <span>www.dahabcoffee.ma</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">{t.footer.securityTitle}</h3>
            <p className="footer-text" style={{ marginBottom: 14 }}>
              {t.footer.securityText}
            </p>
            <div className="cmi-badge-row">
              <span className="card-brand-chip">CMI MAROC</span>
              <span className="card-brand-chip">VISA</span>
              <span className="card-brand-chip">MASTERCARD</span>
              <span className="card-brand-chip" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <ShieldCheck size={12} /> 3DS
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.rights}</span>
          <span>@dahab.industrie · {t.tagline}</span>
        </div>
      </div>
      <div className="zellige-strip" aria-hidden="true" />
    </footer>
  );
}
