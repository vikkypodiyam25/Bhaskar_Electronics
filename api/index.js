import 'dotenv/config';
import app from '../backend/src/app.js';
import { connectDB } from '../backend/src/config/db.js';

let connection;

export default async function handler(req, res) {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    return res.status(500).json({ success: false, message: 'Server configuration error: JWT_SECRET must be at least 32 characters' });
  }

  try {
    if (!connection) {
      connection = connectDB().catch((error) => {
        connection = undefined;
        throw error;
      });
    }
    await connection;
    return app(req, res);
  } catch (error) {
    connection = undefined;
    console.error('API startup failed:', error.message);
    return res.status(503).json({ success: false, message: 'Database connection unavailable' });
  }
}
