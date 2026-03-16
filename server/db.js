// server/db.js
// SQLite 데이터베이스 초기화 및 전체 슬라이드 시드 데이터

import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import { mkdirSync } from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'danuri.db');

mkdirSync(DATA_DIR, { recursive: true });

export const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');

// ─── 테이블 생성 ──────────────────────────────────────────────────────────────

const CREATE_TABLES = `
  CREATE TABLE IF NOT EXISTS slides (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    section      TEXT    NOT NULL,
    num          INTEGER NOT NULL,
    title        TEXT    NOT NULL,
    subtitle     TEXT,
    accent       TEXT    DEFAULT '#374151',
    category     TEXT,
    description  TEXT,
    sections_json TEXT   DEFAULT '[]',
    status       TEXT    DEFAULT 'draft',
    version      TEXT    DEFAULT 'v1.0',
    file_path    TEXT,
    updated_at   TEXT    DEFAULT (datetime('now', 'localtime')),
    UNIQUE(section, num)
  );

  CREATE TABLE IF NOT EXISTS version_log (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    file_path  TEXT NOT NULL,
    event_type TEXT NOT NULL,
    version    TEXT NOT NULL,
    changed_at TEXT DEFAULT (datetime('now', 'localtime')),
    summary    TEXT,
    section    TEXT,
    slide_num  INTEGER
  );
`;

// ─── 시드 데이터 ──────────────────────────────────────────────────────────────

const SEED_PRESENTATION = [
  { num: 1,  title: '표지',       subtitle: 'DANURI ITSM 구현 계획',          accent: '#226bef', category: 'DANURI ITSM',    description: 'DANURI ITSM 서비스 소개 및 전체 구현 계획 개요',                         sections_json: JSON.stringify(['서비스 소개', '핵심 기능 요약', '구현 범위', '추진 일정']),                        file_path: 'src/app/components/presentation-slides/Pres_01_Cover.tsx' },
  { num: 2,  title: 'SLA 관리',   subtitle: 'SLA 관리 상세 구조',              accent: '#0f766e', category: '운영 관리',       description: '서비스 수준 협약(SLA) 정의, 측정 지표, 위반 알림 및 대응 체계',           sections_json: JSON.stringify(['SLA 정의 및 항목', '측정 지표 구성', '위반 감지 및 알림', '리포트 생성']),         file_path: 'src/app/components/presentation-slides/Pres_02_Sla.tsx' },
  { num: 3,  title: '화면 흐름도', subtitle: '관리자 전체 화면 흐름도',           accent: '#1d4ed8', category: '시스템 구조',     description: '관리자 포털의 전체 화면 간 이동 흐름 및 주요 기능 진입점 구조',            sections_json: JSON.stringify(['로그인/인증 흐름', '대시보드 진입', '기능별 화면 전환', '설정 및 관리']),          file_path: 'src/app/components/presentation-slides/Pres_03_AdminFlow.tsx' },
  { num: 4,  title: '메뉴 구조도', subtitle: '관리자 시스템 메뉴구조도',           accent: '#1d4ed8', category: '시스템 구조',     description: '관리자 시스템의 전체 메뉴 계층 구조 및 접근 권한별 노출 정책',            sections_json: JSON.stringify(['1depth 메뉴 목록', '2depth 세부 메뉴', '권한별 노출 기준', '메뉴 관리 정책']),    file_path: 'src/app/components/presentation-slides/Pres_04_AdminMenu.tsx' },
  { num: 5,  title: '해결방안',   subtitle: '해결방안 및 대응 전략',              accent: '#7c3aed', category: '전략',            description: '기존 운영 이슈 해결을 위한 DANURI ITSM 도입 전략 및 구체적 대응 방안',   sections_json: JSON.stringify(['현행 문제 분석', '해결 방향성', '핵심 대응 전략', '기대 효과']),                  file_path: 'src/app/components/presentation-slides/Pres_05_Solution.tsx' },
  { num: 6,  title: '보안 이슈',  subtitle: '보안 및 운영 이슈',                 accent: '#b45309', category: '보안',            description: '시스템 운영 중 발생 가능한 보안 위협 및 운영 이슈 목록과 대응 방안',      sections_json: JSON.stringify(['보안 위협 분류', '접근 제어 정책', '데이터 암호화', '운영 이슈 대응']),             file_path: 'src/app/components/presentation-slides/Pres_06_Security.tsx' },
  { num: 7,  title: '기대효과',   subtitle: '기대효과 및 핵심 강점',              accent: '#059669', category: '성과',            description: 'DANURI ITSM 도입으로 기대되는 정량적·정성적 효과 및 경쟁 우위 강점',   sections_json: JSON.stringify(['정량적 기대효과', '정성적 기대효과', '핵심 차별점', '도입 사례 비교']),             file_path: 'src/app/components/presentation-slides/Pres_07_Benefits.tsx' },
  { num: 8,  title: '권한 관리',  subtitle: '권한 관리 체계',                    accent: '#7c3aed', category: '접근 제어',       description: '역할 기반 접근 제어(RBAC) 구조 및 권한 등급별 기능 접근 범위 정의',       sections_json: JSON.stringify(['역할 정의 (RBAC)', '권한 등급 체계', '메뉴/기능별 접근 범위', '권한 변경 프로세스']), file_path: 'src/app/components/presentation-slides/Pres_08_Auth.tsx' },
  { num: 9,  title: '챗봇 구조',  subtitle: '위젯 기반 챗봇 시스템 구조',          accent: '#0369a1', category: 'AI / 챗봇',       description: '웹 위젯 형태로 제공되는 AI 챗봇의 시스템 구조, 대화 흐름 및 백엔드 연동', sections_json: JSON.stringify(['챗봇 위젯 구조', '대화 흐름 설계', 'NLP/AI 연동', '관리자 설정 연동']),            file_path: 'src/app/components/presentation-slides/Pres_09_Chatbot.tsx' },
  { num: 10, title: 'AI 기술',    subtitle: 'AI 기반 개발 스택',                 accent: '#0369a1', category: '기술 스택',       description: 'DANURI ITSM에 적용되는 AI/ML 기술 스택 및 각 기술의 역할과 통합 방식', sections_json: JSON.stringify(['AI 기술 스택 개요', 'LLM/NLP 적용 영역', '추천/자동화 기능', '기술 통합 아키텍처']), file_path: 'src/app/components/presentation-slides/Pres_10_AI.tsx' },
  { num: 11, title: '지원 요청',  subtitle: '지원 요청사항',                     accent: '#6b7280', category: '운영',            description: '프로젝트 진행을 위해 필요한 내부/외부 지원 요청사항 및 협업 항목 정리', sections_json: JSON.stringify(['인프라 지원 요청', '인력 지원 요청', '외부 연동 협력', '의사결정 필요 항목']),       file_path: 'src/app/components/presentation-slides/Pres_11_Support.tsx' },
  { num: 12, title: '로드맵',     subtitle: '구현 우선순위 로드맵',               accent: '#226bef', category: '일정',            description: '기능별 구현 우선순위와 릴리즈 단계별 일정 계획 및 마일스톤 정의',        sections_json: JSON.stringify(['Phase 1 — 핵심 기능', 'Phase 2 — 확장 기능', 'Phase 3 — 고도화', '마일스톤 기준']), file_path: 'src/app/components/presentation-slides/Pres_12_Roadmap.tsx' },
  { num: 13, title: '시스템 설정', subtitle: '시스템 설정 상세 구조',              accent: '#374151', category: '기능 상세',       description: '관리자가 제어할 수 있는 시스템 전반 설정 항목 구조 및 설정 값의 적용 범위', sections_json: JSON.stringify(['일반 설정', '알림 설정', '연동 설정', '보안 설정']),                              file_path: 'src/app/components/presentation-slides/Pres_13_SystemSettings.tsx' },
  { num: 14, title: '통계/리포트', subtitle: '통계/리포트 상세 구조',              accent: '#1d4ed8', category: '데이터',          description: 'ITSM 운영 데이터 기반 통계 지표 구성과 리포트 자동 생성 및 내보내기 구조', sections_json: JSON.stringify(['대시보드 지표 구성', '기간별 통계 조회', '리포트 템플릿', '데이터 내보내기']),       file_path: 'src/app/components/presentation-slides/Pres_14_Statistics.tsx' },
  { num: 15, title: '지식베이스',  subtitle: '지식베이스 관리 상세 구조',           accent: '#0f766e', category: '지식 관리',       description: 'FAQ, 매뉴얼, 해결책 등 지식 콘텐츠의 작성·분류·검색·활용 구조',         sections_json: JSON.stringify(['카테고리 분류 체계', '콘텐츠 작성/편집', '검색 및 추천', '챗봇 연동']),            file_path: 'src/app/components/presentation-slides/Pres_15_Knowledge.tsx' },
  { num: 16, title: '메일 관리',  subtitle: '메일 관리 상세 구조',                accent: '#374151', category: '커뮤니케이션',    description: '시스템 알림 이메일 템플릿 관리, 발송 이력 조회 및 수신자 그룹 설정 구조', sections_json: JSON.stringify(['메일 템플릿 관리', '발송 트리거 설정', '수신자 그룹 관리', '발송 이력 조회']),       file_path: 'src/app/components/presentation-slides/Pres_16_Mail.tsx' },
  { num: 17, title: '파일 관리',  subtitle: '파일 관리 상세 구조',                accent: '#374151', category: '파일 관리',       description: '티켓·변경요청 등에 첨부된 파일의 업로드, 저장, 접근 제어 및 만료 처리 구조', sections_json: JSON.stringify(['파일 업로드 정책', '저장소 구조', '접근 권한 제어', '만료/삭제 정책']),              file_path: 'src/app/components/presentation-slides/Pres_17_File.tsx' },
  { num: 18, title: '마이페이지', subtitle: '마이페이지 상세 구조',               accent: '#7c3aed', category: '사용자',          description: '사용자 개인 정보, 알림 설정, 담당 티켓 현황 등 마이페이지 구성 요소 상세', sections_json: JSON.stringify(['프로필 관리', '알림 설정', '담당 티켓 현황', '접속 이력']),                       file_path: 'src/app/components/presentation-slides/Pres_18_MyPage.tsx' },
];

const SEED_PROCESS = [
  { num: 1,  title: '0.1. 프로세스 정의서 개요',  subtitle: '정의서 개요',         accent: '#6b7280', category: '프로세스 정의서',  description: '전체 프로세스 정의서의 목적, 범위 및 작성 기준 개요',                    sections_json: JSON.stringify(['문서 목적', '적용 범위', '용어 정의', '작성 기준']),                   status: 'ready', file_path: 'src/app/components/ProcessOverviewSlide.tsx' },
  { num: 2,  title: '0.2. 프로세스 목차',          subtitle: '목차',               accent: '#6b7280', category: '프로세스 정의서',  description: '전체 프로세스 정의서 목차 구성',                                          sections_json: JSON.stringify(['그룹별 목차', '슬라이드 목록']),                                        status: 'ready', file_path: 'src/app/components/ProcessListSlide.tsx' },
  { num: 3,  title: '0.3. 전체 프로세스 구조도',    subtitle: '전체 구조도',         accent: '#6b7280', category: '프로세스 정의서',  description: 'DANURI ITSM 전체 프로세스 흐름 구조도',                                   sections_json: JSON.stringify(['전체 흐름도', '그룹별 연계']),                                           status: 'ready', file_path: 'src/app/components/DanuriFullProcessSlide.tsx' },
  { num: 4,  title: '1.1. 회원가입/생성',           subtitle: '회원가입/생성',       accent: '#7c3aed', category: '회원가입/로그인',  description: '신규 사용자 계정 생성 및 초기 설정 프로세스',                              sections_json: JSON.stringify(['회원가입 흐름', '이메일 인증', '초기 프로필 설정', '권한 기본값 부여']),  status: 'ready', file_path: 'src/app/components/Process_1_1_Slide.tsx' },
  { num: 5,  title: '1.2. 로그인',                  subtitle: '로그인',             accent: '#7c3aed', category: '회원가입/로그인',  description: '사용자 인증 및 세션 관리 프로세스',                                        sections_json: JSON.stringify(['로그인 흐름', '인증 실패 처리', '세션 관리', '비밀번호 재설정']),         status: 'ready', file_path: 'src/app/components/Process_1_2_Slide.tsx' },
  { num: 6,  title: '2.1. 프로젝트 생성',           subtitle: '프로젝트 생성',       accent: '#1d4ed8', category: '프로젝트 관리',   description: '신규 프로젝트 생성 및 기본 설정 프로세스',                                 sections_json: JSON.stringify(['프로젝트 정보 입력', '기본 설정', '멤버 초기 구성', '프로젝트 활성화']),  status: 'ready', file_path: 'src/app/components/Process_2_1_Slide.tsx' },
  { num: 7,  title: '2.2. 환경 설정',               subtitle: '환경 설정',          accent: '#1d4ed8', category: '프로젝트 관리',   description: '프로젝트별 운영 환경 및 연동 설정 프로세스',                               sections_json: JSON.stringify(['환경 변수 설정', '알림 설정', '연동 서비스 설정', 'SLA 설정']),           status: 'ready', file_path: 'src/app/components/Process_2_2_Slide.tsx' },
  { num: 8,  title: '2.3. 권한/멤버 관리',          subtitle: '권한/멤버 관리',      accent: '#1d4ed8', category: '프로젝트 관리',   description: '프로젝트 멤버 초대, 역할 부여 및 접근 권한 관리 프로세스',                  sections_json: JSON.stringify(['멤버 초대', '역할 부여', '권한 수정', '멤버 제거']),                       status: 'ready', file_path: 'src/app/components/Process_2_3_Slide.tsx' },
  { num: 9,  title: '3.1. SR 등록',                 subtitle: 'SR 등록',            accent: '#0f766e', category: '인시던트/SR 관리', description: '서비스 요청(SR) 접수 및 초기 등록 프로세스',                               sections_json: JSON.stringify(['SR 작성', '카테고리 분류', '우선순위 설정', '담당자 배정 요청']),          status: 'ready', file_path: 'src/app/components/Process_3_1_Slide.tsx' },
  { num: 10, title: '3.2. 티켓 접수/분류',          subtitle: '티켓 접수/분류',      accent: '#0f766e', category: '인시던트/SR 관리', description: '접수된 티켓의 유형 분류 및 라우팅 프로세스',                               sections_json: JSON.stringify(['티켓 접수', '유형 자동 분류', '수동 분류 조정', '라우팅 처리']),            status: 'ready', file_path: 'src/app/components/Process_3_2_Slide.tsx' },
  { num: 11, title: '3.3. 담당자 배정',             subtitle: '담당자 배정',         accent: '#0f766e', category: '인시던트/SR 관리', description: '티켓 담당자 자동/수동 배정 및 에스컬레이션 프로세스',                       sections_json: JSON.stringify(['자동 배정 규칙', '수동 배정', '에스컬레이션', '배정 알림']),               status: 'ready', file_path: 'src/app/components/Process_3_3_Slide.tsx' },
  { num: 12, title: '4.1. 변경 계획 수립',          subtitle: '변경 계획 수립',      accent: '#b45309', category: '변경 관리',       description: '변경 요청 접수 및 변경 계획서 작성 프로세스',                              sections_json: JSON.stringify(['변경 요청 등록', '변경 유형 분류', '변경 계획서 작성', '영향도 분석']),    status: 'ready', file_path: 'src/app/components/Process_4_1_Slide.tsx' },
  { num: 13, title: '4.2. 변경 승인',               subtitle: '변경 승인',          accent: '#b45309', category: '변경 관리',       description: '변경 계획 검토 및 승인 위원회(CAB) 의사결정 프로세스',                     sections_json: JSON.stringify(['검토자 배정', '변경 위원회 검토', '승인/반려 처리', '승인 알림']),         status: 'ready', file_path: 'src/app/components/Process_4_2_Slide.tsx' },
  { num: 14, title: '4.3. 변경 작업 수행/이력',     subtitle: '변경 작업 수행/이력', accent: '#b45309', category: '변경 관리',       description: '승인된 변경 작업 실행 및 이력 기록 프로세스',                              sections_json: JSON.stringify(['작업 시작 알림', '변경 실행', '이력 기록', '완료 보고']),                  status: 'ready', file_path: 'src/app/components/Process_4_3_Slide.tsx' },
  { num: 15, title: '4.4. 테스트/검증',             subtitle: '테스트/검증',         accent: '#b45309', category: '변경 관리',       description: '변경 작업 완료 후 기능 검증 및 품질 확인 프로세스',                        sections_json: JSON.stringify(['검증 체크리스트', '기능 테스트', '롤백 기준 확인', '검증 결과 기록']),     status: 'ready', file_path: 'src/app/components/Process_4_4_Slide.tsx' },
  { num: 16, title: '4.5. 배포/변경 종료',          subtitle: '배포/변경 종료',      accent: '#b45309', category: '변경 관리',       description: '최종 배포 및 변경 요청 종료 처리 프로세스',                                sections_json: JSON.stringify(['배포 실행', '모니터링 확인', '변경 종료 처리', '사후 리뷰']),              status: 'ready', file_path: 'src/app/components/Process_4_5_Slide.tsx' },
];

const SEED_MENU = [
  { num: 1, title: '위젯 전체 구조도',   subtitle: 'Widget Full Structure',    accent: '#2563eb', category: '메뉴 구조도', description: '챗봇 위젯 전체 화면 구성 및 기능 구조',     sections_json: JSON.stringify(['위젯 레이아웃', '기능 목록', '화면 전환 흐름']), status: 'ready', file_path: 'src/app/components/menu-slides/WidgetFullSlide.tsx' },
  { num: 2, title: '관리자 메뉴 구조도', subtitle: 'Admin Menu Structure',     accent: '#2563eb', category: '메뉴 구조도', description: '관리자 시스템 전체 메뉴 계층 구조',          sections_json: JSON.stringify(['1depth 메뉴', '2depth 메뉴', '권한별 노출']),    status: 'ready', file_path: 'src/app/components/menu-slides/AdminMenuSlide.tsx' },
  { num: 3, title: '챗봇 위젯 구조도',   subtitle: 'Chatbot Widget Structure', accent: '#2563eb', category: '메뉴 구조도', description: 'AI 챗봇 위젯의 화면 구성 및 인터랙션 구조', sections_json: JSON.stringify(['위젯 진입점', '대화 화면', '설정 화면']),         status: 'ready', file_path: 'src/app/components/menu-slides/ChatbotWidgetSlide.tsx' },
];

// ─── 초기화 함수 ──────────────────────────────────────────────────────────────

export function initDB() {
  db.exec(CREATE_TABLES);

  const insert = db.prepare(`
    INSERT OR IGNORE INTO slides
      (section, num, title, subtitle, accent, category, description, sections_json, status, file_path)
    VALUES
      (@section, @num, @title, @subtitle, @accent, @category, @description, @sections_json, @status, @file_path)
  `);

  const seedMany = db.transaction((section, rows) => {
    for (const row of rows) {
      insert.run({ section, status: 'draft', ...row });
    }
  });

  seedMany('presentation', SEED_PRESENTATION);
  seedMany('process',      SEED_PROCESS);
  seedMany('menu',         SEED_MENU);

  const count = db.prepare('SELECT COUNT(*) as n FROM slides').get();
  console.log(`[db] 초기화 완료 — 슬라이드 ${count.n}개 | ${DB_PATH}`);
}
