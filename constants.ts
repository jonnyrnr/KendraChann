import type { User } from './types';

export const ADMIN_USER: User = {
  // Demo-only admin login, configured at build time via .env.local
  // (ADMIN_EMAIL / ADMIN_PASSWORD). Admin login is disabled when unset.
  // NOTE: this is client-side auth for a demo; use a real backend for production.
  email: process.env.ADMIN_EMAIL || 'admin@enigma.com',
  password: process.env.ADMIN_PASSWORD || '',
  role: 'admin',
};
