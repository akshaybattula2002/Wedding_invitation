import 'dotenv/config';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
// import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import cookieParser from 'cookie-parser';
// import Admin from './models/Admin.js';
import publicRoutes, { loadContent } from './routes/public.js';
import adminRoutes from './routes/admin.js';
import { UPLOAD_DIR } from './utils/storage.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';
const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  if (isProd) throw new Error('JWT_SECRET must be set (32+ characters) in production.');
  console.warn('⚠️ Using an insecure development JWT_SECRET. Set JWT_SECRET in server/.env');
  process.env.JWT_SECRET = 'dev-only-insecure-secret-change-me-please-0123456789';
}

const app = express();
app.set('trust proxy', 1);
app.use(
  helmet({
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'script-src': ["'self'"],
        'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        'font-src': ["'self'", 'https://fonts.gstatic.com'],
        'img-src': ["'self'", 'data:', 'blob:', 'https://res.cloudinary.com'],
        'media-src': ["'self'", 'blob:', 'https://res.cloudinary.com'],
        'frame-src': ["'self'", 'https://www.google.com', 'https://maps.google.com'],
        'upgrade-insecure-requests': isProd ? [] : null,
      },
    },
  })
);
app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));
if (process.env.CLIENT_ORIGIN) app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/admin', adminRoutes);
app.use('/api', publicRoutes);
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d', immutable: true }));

/* ---------- serve the built React app (production) ---------- */
const DIST = path.resolve(__dirname, '../../client/dist');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (base, u) => (!u ? '' : /^https?:/i.test(u) ? u : base + u);

if (fs.existsSync(DIST)) {
  app.use(express.static(DIST, { index: false, maxAge: '7d' }));
  const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

  // Inject SEO + WhatsApp/Open Graph tags on the server so link previews show the right names/photo.
  app.get('*', async (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    try {
      const c = await loadContent();
      const base = (process.env.SITE_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
      const title = c.meta.title.en;
      const desc = c.meta.description.en;
      const img = abs(base, c.media.ogImage || c.media.coverImage || c.media.gallery?.[0]?.url);
      const ld = {
        '@context': 'https://schema.org', '@type': 'Event', name: title, description: desc,
        startDate: `${c.wedding.date}T${c.wedding.time}:00${c.wedding.utcOffset}`,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: { '@type': 'Place', name: c.venue.name.en, address: c.venue.address.en },
        ...(img ? { image: [img] } : {}),
      };
      const tags = [
        `<title>${esc(title)}</title>`,
        `<meta name="description" content="${esc(desc)}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:title" content="${esc(title)}" />`,
        `<meta property="og:description" content="${esc(desc)}" />`,
        `<meta property="og:url" content="${esc(base + req.path)}" />`,
        img ? `<meta property="og:image" content="${esc(img)}" />` : '',
        `<meta name="twitter:card" content="${img ? 'summary_large_image' : 'summary'}" />`,
        `<meta name="theme-color" content="${esc(c.theme.burgundy)}" />`,
        `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
      ].join('\n    ');
      res.set('Cache-Control', 'no-cache').type('html').send(template.replace('<!--SEO-->', tags));
    } catch {
      res.type('html').send(template);
    }
  });
}

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

// async function ensureAdmin() {
//   const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
//   const password = process.env.ADMIN_PASSWORD;
//   if ((await Admin.countDocuments()) > 0) return;
//   if (!email || !password) return console.warn('⚠️ No admin exists. Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env and restart.');
//   await Admin.create({ email, passwordHash: await bcrypt.hash(password, 12) });
//   console.log(`✅ Admin account created for ${email}`);
// }

// mongoose
//   .connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/wedding-invite')
//   .then(async () => {
//     await ensureAdmin();
//     app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
//   })
//   .catch((e) => {
//     console.error('MongoDB connection failed:', e.message);
//     process.exit(1);
//   });
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
