# Database

Collections: Admin (hashed password, role), Service, Booking, Enquiry, Review, Gallery, BusinessSettings. Bookings use a random human-readable reference, indexed phone/status/date, required customer/device/problem/address fields and one of pending, confirmed, rejected, in_progress, completed, cancelled. Public tracking verifies reference and phone and returns minimal status data. Business settings are seeded with supplied business details on first connection.
