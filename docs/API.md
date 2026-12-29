# API

All responses use `{ success, data }` or `{ success: false, message, errors? }`.

Public: `GET /api/health`, `GET /api/services`, `GET /api/services/:slug`, `POST /api/bookings`, `POST /api/bookings/track`, `POST /api/enquiries`, `GET /api/reviews`, `POST /api/reviews`, `GET /api/gallery`, `GET /api/settings`.

Admin (JWT HttpOnly cookie): `POST /api/admin/auth/login`, `POST /api/admin/auth/logout`, `GET /api/admin/auth/me`, `GET /api/admin/dashboard`, `GET /api/admin/customers`, booking list/detail/status, service CRUD, enquiry list/update, review moderation, gallery CRUD and settings update under `/api/admin`.
