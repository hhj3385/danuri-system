# DANURI 상세 기획서 — Claude 작업 규칙

## 프로젝트 개요

- React + TypeScript + Vite 기반 슬라이드 뷰어
- Figma 원본: `https://www.figma.com/design/SaBFFLMI1IcTn149GDuHPW/`
- 캔버스: `2353 × 1508px` (Figma 기준)

> **⚠️ 작업 전 필독**: 슬라이드 관련 작업은 반드시 `PROCESS_RULES.md`를 먼저 참조할 것.
> 아래 규칙은 "절대 금지" 및 "등록 절차"만 요약한 것이며, 상세 기준은 모두 PROCESS_RULES.md가 단일 출처다.

---

## 공유 컴포넌트 — 절대 금지 사항

- 좌측 패널: `ProcessLeftPanel` + `<LpStandardLegend />` 반드시 사용 (`ProcessLeftPanel.tsx`)
- 우측 패널: `ProcessRightPanel` 반드시 사용 (`ProcessRightPanel.tsx`)
- 슬라이드별 커스텀 범례 금지 → `<LpStandardLegend />`만 허용 (0.1 슬라이드 제외)
- `LpDefaultArrows` 사용 금지 (deprecated)

> 색상·스케일·폰트·피드백루프·rowSpan·키보드 상세 규칙 → `PROCESS_RULES.md` §2~§18

---

## 새 슬라이드 등록 절차

1. 파일 생성: `src/app/components/Process_{그룹}_{슬라이드}_Slide.tsx`
2. `ProcessViewer.tsx`의 `PROCESS_SLIDES` 배열에 추가:

```ts
{ group: "X", title: "X.X. 슬라이드 제목", sub: "짧은 부제", Component: Process_X_X_Slide }
```

3. 입력 양식 → `PROCESS_SLIDE_TEMPLATE.md` 참조
4. 체크리스트 검증 → `PROCESS_RULES.md` §16

---

## 파일-문서 쌍 관리 (핵심 파일 한정)

**적용 대상 (4개 파일만)**:
- `ProcessLeftPanel.tsx`, `ProcessRightPanel.tsx`, `ProcessViewer.tsx`, `App.tsx`

개별 슬라이드 파일(`Process_*_Slide.tsx`)은 doc.md 불필요.

**작업 순서**:
1. 위 4개 파일 수정 시 → 해당 `.doc.md` 먼저 읽기
2. 수정 완료 후 → `.doc.md` 변경 이력 추가

**doc.md 구조**:

```md
---
file: {원본 파일 경로}
created: YYYY-MM-DD
updated: YYYY-MM-DD
---
## 목적
## 주요 상태/Props
## 변경 이력
| 날짜 | 변경 내용 |
```

---

## 구버전 파일 안내

`src/app/components/_deprecated/` — 구 네이밍(`Process22Slide.tsx` 등) 9개 파일 보관.
신버전(`Process_2_2_Slide.tsx`)이 모두 대체 완료되어 PROCESS_SLIDES에 미등록 상태.
