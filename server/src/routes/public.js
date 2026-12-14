import { Router } from 'express';
import Content from '../models/Content.js';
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

export default router;
