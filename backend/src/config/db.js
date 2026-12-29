import mongoose from 'mongoose';
import { Admin } from '../models/index.js';
import { seedSettings } from '../services/settings.js';
export async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI);
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const exists = await Admin.findOne({ email: process.env.ADMIN_EMAIL.toLowerCase() });
    if (!exists) await Admin.create({ email: process.env.ADMIN_EMAIL.toLowerCase(), password: process.env.ADMIN_PASSWORD, role: 'admin' });
  }
  await seedSettings();
  console.log('MongoDB connected');
}
