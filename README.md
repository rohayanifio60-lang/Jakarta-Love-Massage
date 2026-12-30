# Jakarta Love Massage

An international broadsheet-inspired, mobile-ready web application for **Jakarta Love Massage** — a 24-hour private outcall wellness service across Jakarta, Indonesia.

- **Official WhatsApp Concierge:** `+62 814-0161-0376` (`081401610376`)
- **Service Format:** 24 Hours · Private Outcall Only (Hotels, Serviced Apartments, Residences)
- **Therapists:** Certified Male & Female Therapists

## Treatments Featured

1. **Body Massage** — Full-body restorative relaxation and jet-lag recovery.
2. **Massage Lulur** — Traditional Javanese turmeric, sandalwood, and jasmine body scrub ritual.
3. **Massage Totok Wajah** — Indonesian facial and cranial acupressure therapy.
4. **Deep Tissue Massage** — Slow, targeted myofascial muscle release.
5. **Swedish Massage** — Classical European strokes with professional therapists for men and women available 24 hours.
6. **Love Massage (Body to Body)** — Signature warm aromatic oil holistic relaxation in full suite privacy.

## Key Features

- **Editorial Broadsheet Design**: News-journal layout tailored for both international guests and local Jakarta residents, with long-form treatment reports and an interactive full-article reader.
- **Bilingual Switch (ID / EN)**: Instant switching between Bahasa Indonesia and English across all UI text, long-form articles, FAQs, and prefilled WhatsApp messages.
- **Day / Night Mode**: Clean light archival paper theme and dark obsidian theme persisted in `localStorage`.
- **Logo Splash Preloader**: Branded loading screen on entry (skippable via button or `?autostart=1`).
- **Android-Style Bottom Navigation**: Fixed thumb-friendly bottom navigation bar on mobile viewports (`< 768px`) alongside an official bottom-right WhatsApp floating action button.
- **Direct WhatsApp Dispatch (No Public Pricing)**: Every consultation and booking button connects directly to `https://wa.me/6281401610376` with contextual bilingual messages.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification & Production Build

```bash
# Typecheck
npm run lint

# Run unit tests
npx --yes tsx --test src/utils/whatsapp.test.ts

# Production build
npm run build
```

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml`:

1. Push this project to a GitHub repository (`main` or `master` branch).
2. In your GitHub repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. On every push, the workflow automatically runs typechecks, unit tests, builds `dist/` with the correct `VITE_BASE_PATH`, and deploys to GitHub Pages.
