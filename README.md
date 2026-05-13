# SOULTANA Gerüstbau GmbH — Website

Marketing-Website für die SOULTANA Gerüstbau GmbH (Wiesbaden) auf Basis von
**Astro 6**, **Tailwind v4** und **TypeScript**.

## Lokale Entwicklung

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # erzeugt dist/
npm run preview    # serviert dist/ lokal
npm run test       # Playwright E2E-Tests
```

## Struktur

```
src/
├── pages/             # eine Datei = eine URL
├── components/        # wiederverwendbare Astro-Komponenten
├── layouts/Base.astro # Layout mit Header, Footer, SEO, FAB
├── data/site.ts       # Kontaktdaten, Impressum, Öffnungszeiten
├── data/services.ts   # Leistungen
└── styles/global.css  # Tailwind v4 Theme

public/
├── img/               # Hero + Projektfotos + Team
├── logo.svg           # Platzhalter — durch echtes Logo ersetzen
└── favicon.svg
```

## Deployment

### Option 1: Vercel (empfohlen, kostenlos)

1. Auf [vercel.com](https://vercel.com) anmelden (GitHub-Login)
2. **"Add New Project"** → das Repo `Yassin-Dachdeker-Website2026` importieren
3. Vercel erkennt Astro automatisch → **"Deploy"** klicken
4. Nach ~30 Sekunden ist die Site live unter `*.vercel.app`
5. Jede zukünftige `git push` → automatischer neuer Deploy

### Option 2: Netlify

1. Auf [netlify.com](https://app.netlify.com/drop) gehen
2. Den lokal erzeugten `dist/`-Ordner per Drag&Drop hochladen
3. URL erscheint sofort (kein Login nötig)

### Option 3: Lokal via CLI

```bash
npx vercel       # einmalig: GitHub-Login durchlaufen
npx vercel --prod
```

## Was noch zu tun ist

- [ ] `public/logo.svg` durch echtes Logo (SVG oder PNG) ersetzen
- [ ] Echte Projektfotos in `public/img/projects/p1.jpg` … `p9.jpg` ablegen
- [ ] Echte Telefonnummer in `src/data/site.ts` prüfen (`+4961160895` ist Annahme)
- [ ] WhatsApp-Business-Nummer separat in `src/data/site.ts` eintragen
- [ ] Kontaktformular-Backend einrichten (Netlify Forms, Resend, oder Formspree)
- [ ] Google Maps statt OpenStreetMap (optional, braucht Cookie-Consent)

## Tech-Stack

| Was       | Womit                       |
| --------- | --------------------------- |
| Framework | Astro 6 (statisches SSG)    |
| Styling   | Tailwind CSS v4             |
| Typen     | TypeScript (strict)         |
| SEO       | Sitemap, JSON-LD, OpenGraph |
| Tests     | Playwright                  |
