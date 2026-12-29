# Bhaskar Electronics

Responsive service website and management API for Bhaskar Electronics, Kanker, Chhattisgarh.

## Local setup
1. Install Node.js 20+ and MongoDB (local or Atlas).
2. Copy `backend/.env.example` to `backend/.env` and set a strong `JWT_SECRET`, `MONGODB_URI`, and `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
3. From this directory run `npm install`, then `npm run dev`.
4. Public site: `http://localhost:5173`; API health: `http://localhost:5000/api/health`; admin: `http://localhost:5173/admin/login`.

Cloudinary and SMTP are optional and documented in `docs/SETUP.md`. No credentials are included. The first admin is provisioned from environment variables when the API connects; no public registration exists.

## Deploy to Vercel
Import this repository as one Vercel Services project and keep the project root set to the repository root. The root `vercel.json` defines the `backend/` Express service and `frontend/` Vite service, routes `/api/*` to the backend, and sends frontend deep links to the SPA entry point so routes such as `/contact` also load on direct visits and refreshes. The frontend uses same-origin `/api` in production, so `VITE_API_URL` is not required.

In Vercel Project Settings → Environment Variables, set `MONGODB_URI` to a reachable MongoDB Atlas connection string, `JWT_SECRET` to a random secret of at least 32 characters, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`. Add `CLIENT_ORIGIN` as the deployed site origin (for example `https://your-project.vercel.app`). Set optional Cloudinary and SMTP variables if those features are needed. Redeploy after adding or changing environment variables. The first successful database connection provisions the admin account if it does not already exist.

## Project structure
`frontend/` contains the React/Vite public site and admin UI. `backend/` contains the Express API and Mongoose models. See `docs/` for requirements, data model, API and deployment notes.
