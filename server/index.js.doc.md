---
file: server/index.js
created: 2026-03-16
updated: 2026-03-16
---

## 목적
Express API 서버 진입점. 포트 3001에서 실행되며 Vite 개발 서버(5173)의
`/api` 프록시 요청을 받는다. DB 초기화, 파일 감시, 라우터 등록을 담당한다.

## 실행 방법
| 명령 | 설명 |
|------|------|
| `npm run dev:server` | API 서버만 단독 실행 |
| `npm run dev:full` | Vite + API 서버 동시 실행 (권장) |

## 등록된 엔드포인트
| 메서드 | 경로 | 설명 |
|--------|------|------|
| GET | `/api/health` | 서버 상태 확인 |
| GET | `/api/slides` | 전체/섹션별 슬라이드 목록 |
| GET | `/api/slides/:id` | 단일 슬라이드 조회 |
| PATCH | `/api/slides/:id` | 슬라이드 메타데이터 수정 |
| GET | `/api/versions` | 버전 변경 이력 |
| GET | `/api/versions/summary` | 섹션별 최신 버전 요약 |

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | 최초 생성 |
