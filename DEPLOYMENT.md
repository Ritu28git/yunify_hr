# Deployment Guide — Yunify HR and IT Solutions Private Limited

This project is pre-configured to deploy **Frontend on Vercel** and **Backend on Netlify** (serverless Express + MongoDB Atlas).

---

## Step 1: Prepare MongoDB Atlas (Cloud Database)

Netlify Functions cannot connect to `127.0.0.1` (`localhost`). You need a cloud MongoDB database:

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. In **Database Access**, create a database user with read/write permissions.
3. In **Network Access**, allow access from `0.0.0.0/0` (required for dynamic serverless IPs on Netlify).
4. Copy your connection string (`mongodb+srv://...`).
5. *(Optional, to seed services, clients & admin account once)*: put the Atlas `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` into `backend/.env` locally and run:
   ```bash
   cd backend
   npm run seed
   ```

---

## Step 2: Deploy Backend to Netlify (`backend/`)

`backend/` includes [netlify.toml](backend/netlify.toml) and the serverless Express entry point [netlify/functions/api.js](backend/netlify/functions/api.js).

1. Push `yunify_hr` to a GitHub repository (or deploy `backend/` directly via Netlify CLI).
2. In Netlify → **Add new site** → **Import an existing project** (or **Deploy manually** / CLI):
   - **Base directory:** `backend`
   - **Publish directory:** `backend/public` (handled automatically by `backend/netlify.toml`)
   - **Functions directory:** `backend/netlify/functions` (handled automatically by `backend/netlify.toml`)
   - **Build command:** *(leave blank — no build step needed, Netlify bundles the function with esbuild)*
3. In Netlify **Site configuration → Environment variables**, add:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = `<your MongoDB Atlas connection string>`
   - `JWT_SECRET` = `<long random 64-char secret>`
   - `JWT_EXPIRES_IN` = `1d`
   - `CLIENT_ORIGIN` = `http://localhost:5173` *(update this in Step 4 after Vercel gives you your live URL)*
4. Deploy and verify `https://<your-netlify-site>.netlify.app/api/health` returns `{ "status": "ok", "database": "connected" }`.

---

## Step 3: Deploy Frontend to Vercel (`frontend/`)

`frontend/` includes [vercel.json](frontend/vercel.json) so all React Router routes (`/services`, `/career`, `/about`, `/clients`, `/vision`, `/contact`, `/admin/login`) resolve cleanly on page reload.

1. In Vercel → **Add New Project** → import the same GitHub repository (or run `vercel` inside `frontend/`):
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
2. In Vercel **Project Settings → Environment Variables**, add:
   - `VITE_API_URL` = `https://<your-netlify-site>.netlify.app/api`
3. Deploy and copy your live Vercel URL (e.g. `https://yunify-hr.vercel.app`).

---

## Step 4: Connect CORS Between Vercel & Netlify

1. Go back to **Netlify → Environment variables** for your backend site.
2. Update `CLIENT_ORIGIN` to your live Vercel domain (no trailing slash):
   ```text
   https://yunify-hr.vercel.app
   ```
   *(If you use both a custom domain and `.vercel.app`, comma-separate them: `https://yunify-hr.vercel.app,https://www.yourdomain.com`)*
3. Trigger a quick redeploy on Netlify so the updated `CLIENT_ORIGIN` takes effect.
