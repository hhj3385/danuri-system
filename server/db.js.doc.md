---
file: server/db.js
created: 2026-03-16
updated: 2026-03-16
---

## 목적
SQLite 데이터베이스 초기화 및 전체 슬라이드 시드 데이터 관리.
`data/danuri.db` 파일에 DB를 생성하며, `initDB()` 호출 시 테이블 생성 + 시드 데이터 INSERT를 수행한다.

## DB 위치
`data/danuri.db` (프로젝트 루트 기준)

## 테이블 구조

### slides
| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | INTEGER PK | 자동 증가 |
| section | TEXT | `presentation` \| `process` \| `menu` |
| num | INTEGER | 섹션 내 슬라이드 번호 |
| title | TEXT | 한글 제목 |
| subtitle | TEXT | 부제목 |
| accent | TEXT | 강조 색상 hex |
| category | TEXT | 카테고리 레이블 |
| description | TEXT | 슬라이드 설명 |
| sections_json | TEXT | 예정 섹션 배열 (JSON) |
| status | TEXT | `draft` \| `in-progress` \| `ready` |
| version | TEXT | `v1.0` 형식, 파일 변경 시 자동 증가 |
| file_path | TEXT | 소스 파일 경로 (프로젝트 루트 기준) |
| updated_at | TEXT | 마지막 수정 시각 |

### version_log
| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | INTEGER PK | 자동 증가 |
| file_path | TEXT | 변경된 파일 경로 |
| event_type | TEXT | `change` \| `add` \| `unlink` |
| version | TEXT | 변경 후 버전 |
| changed_at | TEXT | 변경 시각 |
| summary | TEXT | 변경 요약 텍스트 |
| section | TEXT | 해당 슬라이드 섹션 |
| slide_num | INTEGER | 해당 슬라이드 번호 |

## 시드 데이터
| 섹션 | 슬라이드 수 |
|------|------------|
| presentation | 18개 |
| process | 16개 |
| menu | 3개 |
| **합계** | **37개** |

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | 최초 생성 — 37개 슬라이드 시드 데이터 포함 |
