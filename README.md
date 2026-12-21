# MET Website

Promotional and download website for **MET — Mandate Expense Tracker** (React + Vite), styled to match the app's Glacier Sky, Ice-White, Midnight Steel-Navy, and Spring-Mint palette.

## Commands

```bash
npm install
npm run dev      # Local dev server (http://localhost:5173)
npm run build    # Production build into dist/
npm run preview  # Preview production build
```

## Deploy

- **Vercel:** Import this folder (already includes `vercel.json` for SPA routing) and deploy.
- **Netlify / Cloudflare Pages:** Build command `npm run build`, publish directory `dist`.

## Enabling Direct APK or Play Store Download

- Once live on Google Play, update the download CTA button in `src/App.jsx` to your Play Store listing URL.
- For direct APK downloads, place `MET-v1.2-debug.apk` (or signed release APK) into `public/downloads/` and link the button to `/downloads/MET-v1.2-debug.apk`.
- The Privacy Policy and Terms modals are also directly linkable via `#privacy` and `#terms` (useful for Google Play Console).
