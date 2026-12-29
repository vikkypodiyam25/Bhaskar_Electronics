# Setup and deployment

Required API environment: `PORT` (5000), `MONGODB_URI`, `JWT_SECRET` (long random value), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_ORIGIN` (local Vite URL). Optional: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`.

Run `npm install` then `npm run dev`. Run API checks with `npm run test -w backend`; create the frontend bundle with `npm run build`. For production set `NODE_ENV=production`, secure cookie settings and an exact frontend origin. Configure Vercel SPA rewrites and Render environment variables. Replace `example.com` in `frontend/public/sitemap.xml` with the deployed domain. Add Cloudinary credentials to enable image uploads. SMTP credentials enable booking and enquiry email notifications. Never publish `.env`.
