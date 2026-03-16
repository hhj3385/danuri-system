---
file: src/app/components/ProcessLeftPanel.tsx
created: 2026-03-16
updated: 2026-03-16
---

## 목적
모든 `Process_*_Slide.tsx`에서 공유하는 좌측 패널 컴포넌트.
L1(그룹명), L2(프로세스 단계명), L3 노드 박스(LpBox), 화살표(LpArrow),
Lifecycle 배너, 범례(LpStandardLegend)를 조합하여 렌더링.

## 주요 exports

| 이름 | 종류 | 설명 |
|------|------|------|
| `ProcessLeftPanel` | component | 메인 패널 (항상 이것만 사용) |
| `LpBox` | component | L3 노드 박스 |
| `LpArrow` | component | 노드 간 화살표 |
| `LpLifecycle` | component | Lifecycle 배너 |
| `LpStandardLegend` | component | **표준 범례 — 슬라이드에서 반드시 이것만 사용** |
| `LpDefaultArrows` | component | **deprecated — 사용 금지** |
| `LpBoxItem` | interface | LpBox props 타입 |
| `LpArrowItem` | interface | LpArrow props 타입 |
| `ProcessLeftPanelProps` | interface | ProcessLeftPanel props 타입 |

## ProcessLeftPanel Props

| 이름 | 타입 | 설명 |
|------|------|------|
| `title` | string | L2 단계명 |
| `group` | string | 그룹 번호 ("0"~"4") |
| `boxes` | LpBoxItem[] | L3 노드 목록 |
| `arrows` | LpArrowItem[] | 화살표 목록 |
| `selectedIndex` | number | 현재 선택된 L3 인덱스 |
| `onSelect` | (i: number) => void | L3 선택 핸들러 |
| `tabAccentColor` | string | 그룹별 액센트 색상 |

## 절대 금지
- 슬라이드별 커스텀 범례 조합 금지 → `<LpStandardLegend />`만 사용
- `LpDefaultArrows` 사용 금지 (deprecated)

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | doc.md 최초 생성 |
