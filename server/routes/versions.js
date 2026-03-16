// server/routes/versions.js
// GET /api/versions, GET /api/versions/summary, POST /api/versions (수동 기록)

import { Router } from 'express';
import { db } from '../db.js';

const router = Router();

// GET /api/versions?section=presentation&limit=50
router.get('/', (req, res) => {
  const { section, limit = 50 } = req.query;
  const rows = section
    ? db.prepare(
        'SELECT * FROM version_log WHERE section = ? ORDER BY changed_at DESC LIMIT ?'
      ).all(section, Number(limit))
    : db.prepare(
        'SELECT * FROM version_log ORDER BY changed_at DESC LIMIT ?'
      ).all(Number(limit));
  res.json(rows);
});

// GET /api/versions/summary — 섹션별 최신 버전 + 변경 횟수 요약
router.get('/summary', (req, res) => {
  const rows = db.prepare(`
    SELECT
      s.id, s.section, s.num, s.title, s.version, s.status, s.updated_at,
      COUNT(v.id) AS change_count
    FROM slides s
    LEFT JOIN version_log v ON v.file_path = s.file_path
    GROUP BY s.id
    ORDER BY s.updated_at DESC
    LIMIT 50
  `).all();
  res.json(rows);
});

// POST /api/versions — 수동 변경 이력 입력
// body: { file_path, summary, section, slide_num }
router.post('/', (req, res) => {
  const { file_path, summary, section, slide_num } = req.body;
  if (!file_path) return res.status(400).json({ error: 'file_path 필수' });

  const slide = db.prepare('SELECT * FROM slides WHERE file_path = ?').get(file_path);

  function incrementVersion(v) {
    const m = v?.match(/^v(\d+)\.(\d+)$/);
    if (!m) return 'v1.1';
    return `v${m[1]}.${Number(m[2]) + 1}`;
  }

  const newVersion = incrementVersion(slide?.version ?? 'v1.0');

  if (slide) {
    db.prepare(
      `UPDATE slides SET version = ?, updated_at = datetime('now','localtime') WHERE file_path = ?`
    ).run(newVersion, file_path);
  }

  const result = db.prepare(
    `INSERT INTO version_log (file_path, event_type, version, summary, section, slide_num)
     VALUES (?, 'manual', ?, ?, ?, ?)`
  ).run(file_path, newVersion, summary ?? '수동 변경', section ?? slide?.section ?? null, slide_num ?? slide?.num ?? null);

  res.json({ id: result.lastInsertRowid, version: newVersion });
});

export default router;
