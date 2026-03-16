---
file: src/app/components/ProcessRightPanel.tsx
created: 2026-03-16
updated: 2026-03-16
---

## 목적
모든 `Process_*_Slide.tsx`에서 공유하는 우측 패널 컴포넌트.
선택된 L3 노드의 상세 정보(description, 주요 액션, 상태 배너, 자동전이 note)를
탭 카드 방식으로 렌더링.

## 주요 exports

| 이름 | 종류 | 설명 |
|------|------|------|
| `ProcessRightPanel` | component | 메인 패널 |
| `px` | function | `Math.round(n * S)` 스케일 헬퍼 |
| `rp` | function | `Math.round(n * RP_SCALE)` 스케일 헬퍼 |
| `hexToRgba` | function | hex 색상 → rgba 변환 |
| `rpTypeMeta` | function | RpType → 색상/레이블 메타 반환 |
| `RpItem` | interface | 우측 패널 항목 타입 |
| `RpType` | type | `"screen" \| "backend" \| "lifecycle" \| "mixed" \| "custom"` |

## ProcessRightPanel Props

| 이름 | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `items` | RpItem[] | 필수 | L3 노드 목록 |
| `selected` | number | 필수 | 현재 탭 인덱스 |
| `onSelect` | (i: number) => void | 필수 | 탭 선택 핸들러 |
| `tabAccentColor` | string | `"#226bef"` | 그룹별 액센트 색 |
| `extraContent` | () => ReactNode | — | 제목 아래 커스텀 슬롯 |
| `midContent` | () => ReactNode | — | Description 아래 커스텀 슬롯 |

## RpType별 accent 색상
| type | 색상 |
|------|------|
| `screen` | `#226bef` |
| `backend` / `lifecycle` | `#f59e0b` |
| `mixed` | `#7c3aed` |

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | doc.md 최초 생성 |
