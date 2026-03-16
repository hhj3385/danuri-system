---
file: server/watcher.js
created: 2026-03-16
updated: 2026-03-16
---

## 목적
chokidar로 슬라이드 소스 파일을 감시하고, 파일이 변경될 때마다
`slides.version`을 자동 증가시키고 `version_log`에 이력을 기록한다.

## 감시 대상 경로
| 패턴 | 대상 섹션 |
|------|-----------|
| `src/app/components/presentation-slides/*.tsx` | presentation |
| `src/app/components/Process_*_*_Slide.tsx` | process |
| `src/app/components/menu-slides/*.tsx` | menu |

## 동작 방식
1. 파일 변경(`change`) / 추가(`add`) / 삭제(`unlink`) 이벤트 감지
2. `slides` 테이블에서 `file_path`로 해당 레코드 조회
3. 현재 버전 `v1.X` → `v1.X+1` 으로 증가
4. `slides.version`, `slides.updated_at` 업데이트
5. `version_log`에 이벤트 기록

## 버전 규칙
- 형식: `v{major}.{minor}` (예: `v1.0`, `v1.1`, `v1.12`)
- minor만 증가 (파일 변경 1회 = +1)
- 알 수 없는 형식이면 `v1.1`로 초기화

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | 최초 생성 |
