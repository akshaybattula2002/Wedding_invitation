import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Content from '../models/Content.js';
import Rsvp from '../models/Rsvp.js';
import { defaultContent } from '../defaultContent.js';
import { deepMerge } from '../utils/merge.js';

const router = Router();

export async function loadContent() {
  const doc = await Content.findOne({ key: 'main' }).lean();
  return deepMerge(defaultContent, doc?.data || {});
}

router.get('/content', async (_req, res, next) => {
  try {
    res.set('Cache-Control', 'no-cache');
    res.json(await loadContent());
  } catch (e) {
    next(e);
  }
});

const rsvpLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 15, standardHeaders: true, legacyHeaders: false });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

router.post('/rsvp', rsvpLimiter, async (req, res, next) => {
  try {
    const content = await loadContent();
    const cfg = content.rsvp;
    if (!cfg.enabled) return res.status(403).json({ error: 'RSVP is closed.' });
    if (cfg.deadline && new Date() > new Date(`${cfg.deadline}T23:59:59${content.wedding.utcOffset || '+05:30'}`)) {
      return res.status(403).json({ error: 'The RSVP deadline has passed.' });
    }

    const b = req.body || {};
    if (b.website) return res.json({ ok: true }); // honeypot – bots fill hidden fields

    const name = String(b.name || '').trim().slice(0, 100);
    const email = String(b.email || '').trim().slice(0, 160);
    const attending = b.attending === 'yes' || b.attending === 'no' ? b.attending : null;
    const message = String(b.message || '').trim().slice(0, 1000);
    const language = b.language === 'te' ? 'te' : 'en';
    let guests = parseInt(b.guests, 10);

    if (!name) return res.status(400).json({ error: 'Please enter your name.' });
    if (!attending) return res.status(400).json({ error: 'Please tell us if you will attend.' });
    if (email && !EMAIL.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
    if (cfg.askEmail && !email) return res.status(400).json({ error: 'Please enter your email address.' });

    const max = Math.min(Number(cfg.maxGuests) || 10, 50);
    if (attending === 'no') guests = 0;
    else if (!Number.isInteger(guests) || guests < 1 || guests > max)
      return res.status(400).json({ error: `Number of guests must be between 1 and ${max}.` });

    await Rsvp.create({ name, email, attending, guests, message, language });
    res.status(201).json({ ok: true });
  } catch (e) {
    next(e);
  }
});

export default router;
