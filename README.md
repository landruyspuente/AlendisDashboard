# Alendis AI — Dashboard & App (static)

Static prototype. No build step, no dependencies.

## Structure
```
index.html        → entry (redirects to web/Dashboard.html)
web/*.html        → screens
web/*.js          → plan gating, freemium bar, toasts
assets/           → brand, photos, metric icons, fonts
vercel.json       → cache headers (immutable assets, no-cache HTML)
```

## Deploy to Vercel
1. Push this folder to GitHub as the repo root (or keep it as a subfolder — see step 3).
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework Preset: **Other**. Build Command: *(empty)*. Output Directory: *(empty)*.
   If `deploy/` is a subfolder in the repo, set **Root Directory** to `deploy`.
4. Deploy.

`vercel.json` is already configured — no other settings needed.

## Local preview
```
cd deploy && python3 -m http.server 8000
```
Then open http://localhost:8000
