import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 4000,
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@ats.com',
  adminPassword: process.env.ADMIN_PASSWORD || 'admin123',
};


