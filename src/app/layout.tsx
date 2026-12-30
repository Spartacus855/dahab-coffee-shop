import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Amiri, Tajawal } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-serif-latin',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-latin',
  display: 'swap',
});

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-serif-arabic',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700'],
  variable: '--font-sans-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dahab Coffee — Boutique Officielle | Café, Miel, Amlou & Click & Collect Maroc',
  description:
    'Commandez en ligne les cafés en grains Dahab (El Salvador 100% Arabica, Moka Prestige, Brésil), miels naturels, Amlou & Huile d’Argan du Maroc, ou vos boissons barista en Click & Collect. Paiement sécurisé CMI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`${cormorant.variable} ${jakarta.variable} ${amiri.variable} ${tajawal.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
