# Technical design

React 19 + Vite + Tailwind CSS + React Router + Redux Toolkit + Axios + React Hook Form + Recharts + Lucide. Express 5 + Mongoose + JWT in HttpOnly cookies + bcrypt + Zod + Helmet + rate limits. API modules live in `backend/src/{models,routes,controllers,middleware,validators,services,utils,config}`. Production deployment target: static frontend on Vercel, API on Render, MongoDB Atlas and optional Cloudinary.

Tracking currently uses booking reference plus registered phone; the response only returns status and reference. OTP delivery requires an SMS provider and is not configured. Review submission requires moderation. Cloudinary and SMTP activate only when credentials are supplied.
