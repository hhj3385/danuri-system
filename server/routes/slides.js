// server/routes/slides.js
// GET /api/slides, GET /api/slides/:id, PATCH /api/slides/:id

import { Router } from 'express';
import { db } from '../db.js';

const router = Router();

function parseRow(row) {
  if (!row) return null;
  return { ...row, sections: JSON.parse(row.sections_json || '[]') };
}

// GET /api/slides?section=presentation|process|menu
router.get('/', (req, res) => {
  const { section } = req.query;
  const rows = section
    ? db.prepare('SELECT * FROM slides WHERE section = ? ORDER BY num').all(section)
    : db.prepare('SELECT * FROM slides ORDER BY section, num').all();
  res.json(rows.map(parseRow));
});

// GET /api/slides/:id
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM slides WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: '슬라이드를 찾을 수 없습니다.' });
  res.json(parseRow(row));
});

// PATCH /api/slides/:id — status, title, subtitle, description, accent, category 수정 가능
router.patch('/:id', (req, res) => {
  const ALLOWED = ['title', 'subtitle', 'description', 'status', 'version', 'accent', 'category'];
  const updates = Object.fromEntries(
    Object.entries(req.body).filter(([k]) => ALLOWED.includes(k))
  );
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: '수정 가능한 필드가 없습니다.' });
  }

  const sets = Object.keys(updates).map((k) => `${k} = @${k}`).join(', ');
  db.prepare(
    `UPDATE slides SET ${sets}, updated_at = datetime('now','localtime') WHERE id = @id`
  ).run({ ...updates, id: Number(req.params.id) });

  const updated = db.prepare('SELECT * FROM slides WHERE id = ?').get(req.params.id);
  res.json(parseRow(updated));
});

export default router;
