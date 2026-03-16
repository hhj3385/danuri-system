---
file: src/app/App.tsx
created: 2026-03-16
updated: 2026-03-16
---

## 목적
전체 앱의 최상위 컴포넌트. 4가지 모드(main/presentation/menuStructure/process) 간 전환,
스케일 계산, 키보드 네비게이션, 하단 내비게이션 바를 담당한다.

## 주요 상태
| 상태 | 타입 | 초기값 | 설명 |
|------|------|--------|------|
| `mode` | AppMode | `"main"` | 현재 활성 모드 |
| `mainSlide` | number | `2` | main 모드 현재 슬라이드 (0=표지, 1=변경이력, **2=목차**) |
| `presSlide` | number | `0` | 발표 자료 현재 슬라이드 인덱스 |
| `menuSlide` | number | `0` | 메뉴 구조도 현재 슬라이드 인덱스 |
| `procSlide` | number | `0` | 프로세스 정의서 현재 슬라이드 인덱스 |
| `scale` | number | 계산값 | 캔버스 스케일 비율 |

## 캔버스 크기
| 모드 | 너비 | 높이 | 사이드바 |
|------|------|------|---------|
| main | 1440 | 900 | 없음 |
| presentation | 1920 | 1080 | 없음 |
| menuStructure | 1920 | 1080 | 220px |
| process | 2353 | 1508 | 240px |

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | `mainSlide` 초기값 0→2로 변경 (최초 화면을 목차로 변경) |
