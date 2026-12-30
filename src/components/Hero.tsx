'use client';

import React from 'react';
import { ArrowRight, ArrowLeft, ShieldCheck, Truck, MapPin, Award } from 'lucide-react';
import { useShop } from '@/context/ShopContext';

export function Hero() {
  const { locale, t, setUniverseFilter, setCategoryFilter } = useShop();
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  const exploreShop = (universe: 'epicerie' | 'coffeeshop') => {
    setUniverseFilter(universe);
    setCategoryFilter('all');
    const el = document.getElementById('boutique');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section" id="top">
      <div className="container">
        <div className="hero-grid">
          <div>
            <p className="hero-eyebrow">{t.hero.eyebrow}</p>
            <h1 className="hero-title">{t.hero.title}</h1>
            <p className="hero-subtitle">{t.hero.subtitle}</p>
            <div className="hero-cta-row">
              <button
                type="button"
                id="hero-cta-epicerie"
                className="btn-primary"
                onClick={() => exploreShop('epicerie')}
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowIcon size={17} />
              </button>
              <button
                type="button"
                id="hero-cta-coffeeshop"
                className="btn-secondary"
                onClick={() => exploreShop('coffeeshop')}
              >
                <span>{t.hero.ctaSecondary}</span>
              </button>
            </div>
          </div>

          <div className="hero-media">
            <img
              src="/images/hero-coffee.jpg"
              alt={
                locale === 'fr'
                  ? 'Espresso artisanal Dahab Coffee servi sur marbre travertin'
                  : 'إسبريسو دهب كافيه الفاخر برغوة ذهبية'
              }
            />
            <div className="hero-media-caption">
              <span>
                <strong>El Salvador 100% Arabica</strong> ·{' '}
                {locale === 'fr' ? 'Nouvelle récolte en grains & au bar' : 'محصول جديد حبوب وطازج بالبار'}
              </span>
              <span>70 {t.catalog.currency}</span>
            </div>
          </div>
        </div>

        <div className="trust-strip">
          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <Truck size={18} />
            </span>
            <div>
              <h3>{t.hero.trust1Title}</h3>
              <p>{t.hero.trust1Desc}</p>
            </div>
          </div>

          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <ShieldCheck size={18} />
            </span>
            <div>
              <h3>{t.hero.trust2Title}</h3>
              <p>{t.hero.trust2Desc}</p>
            </div>
          </div>

          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <MapPin size={18} />
            </span>
            <div>
              <h3>{t.hero.trust3Title}</h3>
              <p>{t.hero.trust3Desc}</p>
            </div>
          </div>

          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <Award size={18} />
            </span>
            <div>
              <h3>{t.hero.trust4Title}</h3>
              <p>{t.hero.trust4Desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
