import { Router } from 'express';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import Admin from '../models/Admin.js';
import Content from '../models/Content.js';
import { COOKIE, cookieOptions, requireAdmin, signToken } from '../middleware/auth.js';
import { defaultContent } from '../defaultContent.js';
import { deepMerge } from '../utils/merge.js';
import { ALLOWED, saveFile } from '../utils/storage.js';
import { loadContent } from './public.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 10, standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many login attempts. Try again in 15 minutes.' },
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => (ALLOWED[file.mimetype] ? cb(null, true) : cb(new Error('Unsupported file type'))),
});

/* ---------- auth ---------- */
router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').toLowerCase().trim();
    const password = String(req.body?.password || '');
    const admin = await Admin.findOne({ email });
    // Compare against a dummy hash when the user doesn't exist to keep timing similar.
    const hash = admin?.passwordHash || '$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv';
    const ok = await bcrypt.compare(password, hash);
    if (!admin || !ok) return res.status(401).json({ error: 'Incorrect email or password.' });
    res.cookie(COOKIE, signToken(admin), cookieOptions());
    res.json({ email: admin.email });
  } catch (e) {
    next(e);
  }
});

router.post('/logout', (_req, res) => {
  res.clearCookie(COOKIE, { ...cookieOptions(), maxAge: undefined });
  res.json({ ok: true });
});

router.get('/me', requireAdmin, (req, res) => res.json({ email: req.admin.email }));

router.post('/password', requireAdmin, async (req, res, next) => {
  try {
    const { currentPassword = '', newPassword = '' } = req.body || {};
    if (String(newPassword).length < 10) return res.status(400).json({ error: 'New password must be at least 10 characters.' });
    const admin = await Admin.findById(req.admin.id);
    if (!admin || !(await bcrypt.compare(String(currentPassword), admin.passwordHash)))
      return res.status(400).json({ error: 'Current password is incorrect.' });
    admin.passwordHash = await bcrypt.hash(String(newPassword), 12);
    await admin.save();
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

/* ---------- content ---------- */
router.get('/content', requireAdmin, async (_req, res, next) => {
  try {
    res.json(await loadContent());
  } catch (e) {
    next(e);
  }
});

router.put('/content', requireAdmin, async (req, res, next) => {
  try {
    const incoming = req.body?.content;
    if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming))
      return res.status(400).json({ error: 'Invalid content payload.' });
    const merged = deepMerge(defaultContent, incoming);
    await Content.findOneAndUpdate({ key: 'main' }, { data: merged }, { upsert: true, new: true });
    res.json(merged);
  } catch (e) {
    next(e);
  }
});

router.post('/content/reset', requireAdmin, async (_req, res, next) => {
  try {
    await Content.deleteOne({ key: 'main' });
    res.json(defaultContent);
  } catch (e) {
    next(e);
  }
});

/* ---------- uploads ---------- */
router.post('/upload', requireAdmin, (req, res, next) => {
  upload.single('file')(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message || 'Upload failed' });
    if (!req.file) return res.status(400).json({ error: 'No file received.' });
    try {
      const url = await saveFile(req.file);
      res.status(201).json({ url, kind: ALLOWED[req.file.mimetype].kind });
    } catch (e) {
      next(e);
    }
  });
});

export default router;
