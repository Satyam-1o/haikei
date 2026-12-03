# Deploy (Vercel + Render)

## 1. Deploy server to Render

1. Push repo to GitHub (already done).
2. In Render: **New + > Web Service** > connect `Satyam-1o/haikei`.
3. Settings:
   - **Root Directory**: `server`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
4. Environment variables:
   - `WALLHAVEN_API_KEY` = your Wallhaven API key (optional for SFW, recommended)
   - `CLIENT_ORIGIN` = `https://<your-vercel-domain>` (add multiple origins comma-separated if needed)
   - `CACHE_TTL_SECONDS` = `60`
5. Deploy and verify: `https://<your-render-service>.onrender.com/api/health` returns `{"ok":true,...}`.

> Render free services spin down after inactivity; first request may take ~30-60s.

## 2. Deploy client to Vercel

1. In Vercel: **Add New > Project** > import `Satyam-1o/haikei`.
2. Settings:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Environment variable (optional):
   - `VITE_API_BASE` = `https://<your-render-service>.onrender.com`
   - Leave empty only if you add a Vercel rewrite/proxy for `/api` (not needed with `VITE_API_BASE`).
4. Deploy.

`client/vercel.json` already includes SPA fallback rewrites for React Router.

## 3. Connect CORS

After Vercel gives you a domain, set Render env var:

```text
CLIENT_ORIGIN=https://<project>.vercel.app
```

If you add a custom domain, include both:

```text
CLIENT_ORIGIN=https://<project>.vercel.app,https://yourdomain.com
```

Redeploy Render after env changes.

## Local dev

```bash
npm install --prefix server
npm install --prefix client
cp server/.env.example server/.env
npm run dev:server
npm run dev:client
```

Vite proxies `/api` to `http://localhost:4000` in dev.
