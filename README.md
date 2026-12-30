# Dahab Coffee — Boutique E-Commerce Officielle (Next.js / React)

Boutique en ligne sur-mesure pour **Dahab Coffee (Maroc)** :
- **Double univers** : Épicerie & Café en grains (livraison partout au Maroc 24h–48h, offerte dès 250 DH) + Coffee Shop en **Click & Collect** dans les stores Dahab.
- **Bilingue Français & Arabe (RTL natif)** avec basculement instantané.
- **Paiement sécurisé CMI Maroc (ver3 / SHA-512 / 3D-Secure)** prêt pour la production + **Paiement à la livraison (Cash on Delivery)**.

## Démarrage en local

```bash
npm install
npm run dev
```

Ouvrez ensuite `http://localhost:3000`.

## Connexion à la passerelle CMI Maroc (Production / Test)

1. Copiez `.env.example` vers `.env.local` :
   ```bash
   cp .env.example .env.local
   ```
2. Renseignez les identifiants fournis par le **CMI** :
   - `CMI_CLIENT_ID`
   - `CMI_STORE_KEY`
   - `CMI_GATEWAY_URL` (`https://testpayment.cmi.co.ma/fim/est3Dgate` pour les tests ou `https://payment.cmi.co.ma/fim/est3Dgate` en production)
   - `NEXT_PUBLIC_SITE_URL` (votre domaine HTTPS en production)

### Endpoints CMI inclus
- `POST /api/cmi/initiate` : génère et signe les paramètres CMI (`currency=504`, `storetype=3D_PAY_HOSTING`, `hashAlgorithm=ver3`, signature SHA-512 base64).
- `POST /api/cmi/callback` : vérifie la signature cryptographique envoyée par les serveurs CMI et répond `ACTION=POSTAUTH` en cas de validation (`ProcReturnCode=00`).

Sans variables `.env.local`, la boutique utilise automatiquement un **mode Sandbox CMI 3D-Secure interactif** pour tester le parcours d’achat de bout en bout.
