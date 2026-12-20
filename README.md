# ProgressFitt 3.2.0

Offline Android workout tracker built with **Capacitor 6** + plain HTML/CSS/JS.

## What it does
- Custom weekly routine (train / rest days, exercises, per-exercise rest)
- Log sets: kg, reps, RPE
- Daily recovery check-in, weekly body weight, monthly measurements
- Progress photos and comparison
- Soft load *options* from your history (helper, not a coach)
- JSON backup export/import
- Dark glass UI with accent colors
- Spanish / English UI
- **Pro** (`www/pro.js`): temas, plantillas, rutinas múltiples, analítica avanzada, objetivos, notas, backup automático, CSV/PDF
- **No login, no ads, no cloud** — data stays on the device

## Requirements
- Node 20+
- JDK 17 (for Android build)
- Android Studio or CI (GitHub Actions workflow included)

## Setup
```bash
npm install
npx cap add android
npx cap sync android
```

Debug APK (local):
```bash
cd android && ./gradlew assembleDebug
```

Or push to `main` and download the artifact from **Actions → Build APK**.

## Project layout
- `www/` — app UI and logic (`index.html`, `app.js`)
- `capacitor.config.json` — app id `com.progressfitt.app`
- `.github/workflows/build-apk.yml` — CI APK build + launcher icons

## Privacy
All training logs, body data and photos are stored **locally** (localStorage / device). Nothing is uploaded by the app. See in-app **Privacy**.

## Version
3.0.0 — sale-ready packaging: About, Privacy, i18n ES/EN, hardened backup.
