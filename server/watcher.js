// server/watcher.js
// chokidar로 슬라이드 파일 감시 → 변경 시 DB 버전 자동 업데이트

import chokidar from 'chokidar';
import path from 'path';
import { fileURLToPath } from 'url';
import { db } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// 감시 대상 패턴 (프로젝트 루트 기준)
const WATCH_PATTERNS = [
  'src/app/components/presentation-slides/*.tsx',
  'src/app/components/Process_*_*_Slide.tsx',
  'src/app/components/menu-slides/*.tsx',
];

function normalizePath(filePath) {
  return filePath.replace(/\\/g, '/');
}

function inferSection(filePath) {
  if (filePath.includes('presentation-slides')) return 'presentation';
  if (filePath.includes('menu-slides')) return 'menu';
  if (filePath.includes('Process_')) return 'process';
  return null;
}

function incrementVersion(version) {
  const match = version?.match(/^v(\d+)\.(\d+)$/);
  if (!match) return 'v1.1';
  return `v${match[1]}.${Number(match[2]) + 1}`;
}

function handleChange(event, rawPath) {
  const filePath = normalizePath(path.relative(ROOT, rawPath));
  const section = inferSection(filePath);

  // DB에서 해당 파일 레코드 조회
  const slide = db.prepare('SELECT * FROM slides WHERE file_path = ?').get(filePath);
  const newVersion = incrementVersion(slide?.version ?? 'v1.0');

  // slides 테이블 업데이트
  if (slide) {
    db.prepare(
      `UPDATE slides SET version = ?, updated_at = datetime('now','localtime') WHERE file_path = ?`
    ).run(newVersion, filePath);
  }

  // version_log 기록
  db.prepare(
    `INSERT INTO version_log (file_path, event_type, version, summary, section, slide_num)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(
    filePath,
    event,
    newVersion,
    `${event}: ${path.basename(filePath)}`,
    section,
    slide?.num ?? null
  );

  const label = slide ? `[${slide.title}]` : path.basename(filePath);
  console.log(`[watcher] ${event.toUpperCase().padEnd(7)} ${label} → ${newVersion}`);
}

export function startWatcher() {
  const absolutePatterns = WATCH_PATTERNS.map((p) => path.join(ROOT, p));

  const watcher = chokidar.watch(absolutePatterns, {
    persistent: true,
    ignoreInitial: true,          // 시작 시 기존 파일 무시 (add 이벤트 발생 안 함)
    awaitWriteFinish: {
      stabilityThreshold: 300,    // ms: 파일 쓰기 완료 대기
      pollInterval: 100,
    },
  });

  watcher
    .on('change', (p) => handleChange('change', p))
    .on('add',    (p) => handleChange('add', p))
    .on('unlink', (p) => handleChange('unlink', p))
    .on('error',  (err) => console.error('[watcher] 오류:', err));

  console.log('[watcher] 파일 감시 시작');
  WATCH_PATTERNS.forEach((p) => console.log(`         → ${p}`));
}
