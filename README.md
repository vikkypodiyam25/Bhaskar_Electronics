# Bhaskar Electronics

Responsive service website and management API for Bhaskar Electronics, Kanker, Chhattisgarh.

## Local setup
1. Install Node.js 20+ and MongoDB (local or Atlas).
2. Copy `backend/.env.example` to `backend/.env` and set a strong `JWT_SECRET`, `MONGODB_URI`, and `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
3. From this directory run `npm install`, then `npm run dev`.
4. Public site: `http://localhost:5173`; API health: `http://localhost:5000/api/health`; admin: `http://localhost:5173/admin/login`.

Cloudinary and SMTP are optional and documented in `docs/SETUP.md`. No credentials are included. The first admin is provisioned from environment variables when the API connects; no public registration exists.

## Project structure
`frontend/` contains the React/Vite public site and admin UI. `backend/` contains the Express API and Mongoose models. See `docs/` for requirements, data model, API and deployment notes.
