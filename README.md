# Morocco Explorer v2

افتح الملف `index.html` بنقرتين (double-click) — يعمل بدون إنترنت وبدون سيرفر.

Open `index.html` by double-clicking it. No server, no build step, works offline.

## Structure
- `index.html` — the page
- `css/style.css` — all styles (EN / FR / AR with RTL)
- `js/data.js` — destinations, quiz, food, phrases, stats (add a new city here)
- `js/i18n.js` — English / French / Arabic texts
- `js/planner.js` — rule-based trip planner (routes, budget, season check, share link, print)
- `js/map.js`, `js/geo.js` — offline map (Leaflet + bundled geography)
- `js/app.js` — interface logic
- `images/cities/` — optimized photos, `fonts/` — bundled fonts, `vendor/leaflet/` — map library

## Notes
- The planner is rule-based (no AI / no server). Budgets and season comfort are estimates.
- The street-map toggle needs an internet connection; everything else works offline.
