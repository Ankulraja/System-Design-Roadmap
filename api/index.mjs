// Vercel runs this file for every /api/ and /files/ address (see vercel.json).
import { neon } from '@neondatabase/serverless';
import { put, get } from '@vercel/blob';
import { createOnline } from '../app/online.mjs';

let sql;
export default createOnline({
  query: (text, params) => (sql ||= neon(process.env.DATABASE_URL)).query(text, params),
  blob: { put, get },
  password: process.env.APP_PASSWORD,
  secret: process.env.SESSION_SECRET,
});
