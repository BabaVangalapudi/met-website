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

## App & Social Links

Configured in `src/data/appContent.js`:

- **Google Play Store:** `https://play.google.com/store/apps/details?id=com.babav.met`
- **Instagram:** `https://www.instagram.com/m_e_tracker/`
- **YouTube:** `https://www.youtube.com/@m_e_tracker`
- The Privacy Policy and Terms modals are directly linkable via `#privacy` and `#terms` (useful for Google Play Console).
