---
file: src/app/components/ProcessViewer.tsx
created: 2026-03-16
updated: 2026-03-16
---

## 목적
프로세스 정의서 모드의 슬라이드 목록 관리 및 뷰어 렌더러.
`PROCESS_SLIDES` 배열이 슬라이드 메타+컴포넌트를 연결하며,
`App.tsx`에서 `slideIndex`를 받아 현재 슬라이드를 렌더링.
`ProcessSidebar`(좌측 그룹 목차)와 PDF 내보내기 포함.

## 주요 exports

| 이름 | 타입 | 설명 |
|------|------|------|
| `PROCESS_SLIDES` | 배열 | 슬라이드 메타 + 컴포넌트 목록 (신규 등록 위치) |
| `PROCESS_TOTAL` | number | `PROCESS_SLIDES.length` 자동 계산 |
| `ProcessViewer` | component | `slideIndex`, `onNavigate` props |
| `ProcessSidebar` | component | `slideIndex`, `onChangeSlide`, `onExit` props |

## 슬라이드 등록 절차
`PROCESS_SLIDES` 배열에 항목 추가:
```ts
{ group: "X", title: "X.X. 슬라이드 제목", sub: "짧은 부제", Component: ProcessXXSlide }
```
파일명 규칙: `Process_{그룹}_{슬라이드}_Slide.tsx`

## 파일명 규칙
- **신규**: `Process_{그룹}_{슬라이드}_Slide.tsx` ✅
- **구버전**: `Process{그룹}{슬라이드}Slide.tsx` → `_deprecated/` 폴더에만 존재

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | doc.md 최초 생성 |
| 2026-03-16 | dead import 제거: Process22Slide, Process31Slide, Process32Slide, Process33Slide |
| 2026-03-18 | 슬라이드 계층 3-tier 전환: L2 단위 15개 → 그룹 단위 7+2개. PROCESS_SLIDES·GROUP_META·import 전면 교체 |
