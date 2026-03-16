// server/index.js
// Express API 서버 — port 3001
// 실행: node server/index.js  또는  npm run dev:server
// 프론트엔드와 함께 실행: npm run dev:full

import express from 'express';
import cors from 'cors';
import { initDB } from './db.js';
import slidesRouter from './routes/slides.js';
import versionsRouter from './routes/versions.js';
import { startWatcher } from './watcher.js';

const PORT = 3001;
const app = express();

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:4173'] }));
app.use(express.json());

// ── 헬스 체크 ─────────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── 라우터 등록 ───────────────────────────────────────────────────────────────
app.use('/api/slides',   slidesRouter);
app.use('/api/versions', versionsRouter);

// ── 시작 ──────────────────────────────────────────────────────────────────────
initDB();
startWatcher();

app.listen(PORT, () => {
  console.log(`\n[server] API 서버 준비 완료 → http://localhost:${PORT}`);
  console.log('[server] 엔드포인트:');
  console.log('         GET  /api/health');
  console.log('         GET  /api/slides?section=presentation|process|menu');
  console.log('         GET  /api/slides/:id');
  console.log('         PATCH /api/slides/:id');
  console.log('         GET  /api/versions?section=&limit=');
  console.log('         GET  /api/versions/summary\n');
});
