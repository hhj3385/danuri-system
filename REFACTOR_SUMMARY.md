# 문서 관리 비효율 개선 — 수정 결과 요약서

> 작성일: 2026-03-16
> 목적: 이 파일은 Claude Code(또는 다음 작업 세션의 Claude)에게 오늘 적용된 변경사항 전체를 전달하기 위한 인수인계 문서입니다.

---

## 1. 변경 목적 요약

이 프로젝트의 문서 관리 구조에는 다음 문제가 있었습니다:
- `CLAUDE.md`와 `PROCESS_RULES.md` 사이에 9개 섹션이 중복 존재 → 규칙 변경 시 두 파일을 동시에 수정해야 하는 이중 유지보수 발생
- 구버전 파일명(`Process22Slide.tsx`)과 신버전(`Process_2_2_Slide.tsx`)이 동일 폴더에 혼재하고, `ProcessViewer.tsx`에 사용되지 않는 dead import가 존재
- `.doc.md` 관리 규칙이 150개 파일 전체에 적용되도록 정의되어 있으나 실제로는 4개 파일에만 생성된 상태
- `프로세스_정의서_전체_보고서.md`가 `PROCESS_RULES.md`의 수동 요약본으로 존재하여 이중 유지보수 대상
- `guidelines/Guidelines.md`가 빈 템플릿 상태로 방치

---

## 2. 수정 내역 (파일별)

### 2-1. `src/app/components/ProcessViewer.tsx`

**변경 유형**: 코드 수정

**내용**: 사용되지 않는(dead) import 4개 제거

```diff
- import Process22Slide from "./Process22Slide";
- import Process31Slide from "./Process31Slide";
- import Process32Slide from "./Process32Slide";
- import Process33Slide from "./Process33Slide";
```

**이유**: 이 4개 컴포넌트는 `PROCESS_SLIDES` 배열에 등록되지 않았고, 파일 본문 어디에서도 사용되지 않는 dead import였습니다. 신버전 파일(`Process_2_2_Slide` 등)이 이미 배열에 등록되어 있습니다.

---

### 2-2. `src/app/components/_deprecated/` (신규 폴더)

**변경 유형**: 파일 이동 (9개)

아래 구버전 파일을 `_deprecated/` 폴더로 이동했습니다:

| 이동된 파일 | 대체 신버전 파일 |
|------------|-----------------|
| `Process11Slide.tsx` | `Process_1_1_Slide.tsx` |
| `Process12Slide.tsx` | `Process_1_2_Slide.tsx` |
| `Process21Slide.tsx` | `Process_2_1_Slide.tsx` |
| `Process22Slide.tsx` | `Process_2_2_Slide.tsx` |
| `Process23Slide.tsx` | `Process_2_3_Slide.tsx` |
| `Process31Slide.tsx` | `Process_3_1_Slide.tsx` |
| `Process32Slide.tsx` | `Process_3_2_Slide.tsx` |
| `Process33Slide.tsx` | `Process_3_3_Slide.tsx` |
| `Process34Slide.tsx` | 대응 슬라이드 없음 (미사용) |

`_deprecated/README.md`를 함께 생성하여 이동 경위와 삭제 가능 조건을 기록했습니다.

**이유**: 구버전 파일은 `PROCESS_SLIDES`에 미등록 상태이고, 신버전이 완전히 대체한 상태입니다. 즉시 삭제 대신 이동하여 혹시 필요한 경우 참조 가능하게 유지했습니다.

---

### 2-3. `CLAUDE.md` (전면 재작성)

**변경 유형**: 내용 대폭 축소 (161줄 → 52줄)

**제거된 섹션 (PROCESS_RULES.md 중복 제거)**:

| 섹션 | 이동 위치 |
|------|-----------|
| 필수 스케일 함수 코드 블록 | `PROCESS_RULES.md` §2 |
| 필수 폰트 변수 코드 블록 | `PROCESS_RULES.md` §3 |
| 그룹 색상 시스템 표 | `PROCESS_RULES.md` §8 |
| 플로우차트 색상 제한 표 | `PROCESS_RULES.md` §18 |
| 피드백 루프 SVG 5대 규칙 | `PROCESS_RULES.md` §17 |
| rowSpan 셀 borderBottom 패턴 | `PROCESS_RULES.md` §11 |
| 키보드 이벤트 규칙 | `PROCESS_RULES.md` §12 |

**유지된 섹션 (즉시 참조 필요한 절대 금지 및 절차)**:
- 공유 컴포넌트 절대 금지 사항
- 새 슬라이드 등록 절차
- 파일-문서 쌍 관리 규칙 (범위 축소 포함)
- 구버전 파일 안내

**파일-문서 쌍 규칙 범위 변경**:

이전: 전체 `.tsx` 파일 (150개) → 사실상 미적용
이후: 핵심 공유 컴포넌트 4개만 적용
- `ProcessLeftPanel.tsx`, `ProcessRightPanel.tsx`, `ProcessViewer.tsx`, `App.tsx`
- 슬라이드 파일(`Process_*_Slide.tsx`)은 doc.md 불필요

**파일명 규칙 수정**:

이전: `Process{그룹번호}{슬라이드번호}Slide.tsx` (구버전 패턴)
이후: `Process_{그룹}_{슬라이드}_Slide.tsx` (현재 사용 중인 패턴)

---

### 2-4. `프로세스_정의서_전체_보고서.md`

**변경 유형**: 상단에 deprecated 경고 추가

**내용**: 파일 최상단에 아래 경고를 추가했습니다:

```
⚠️ [DEPRECATED — 2026-03-16]
이 파일은 더 이상 최신 내용을 반영하지 않습니다.
규칙의 단일 출처는 PROCESS_RULES.md이며,
슬라이드 목록은 ProcessViewer.tsx의 PROCESS_SLIDES 배열을 참조하세요.
```

**이유**: 이 파일은 `PROCESS_RULES.md`의 수동 요약본으로, 자동 동기화 수단 없이 이중 유지보수가 필요한 구조였습니다. 삭제 대신 deprecated 마킹으로 처리했습니다. 향후 불필요하다고 판단되면 삭제 가능합니다.

---

### 2-5. `guidelines/Guidelines.md`

**변경 유형**: 전체 내용 대체 (빈 템플릿 → 실제 프로젝트 가이드라인)

**내용**: 작업 흐름(브레인스토밍→양식→구현→검증), 단일 출처 원칙, 코드 스타일, 파일 네이밍 규칙, 신규 슬라이드 체크리스트 안내를 작성했습니다.

**이유**: 기존 파일은 Lovable 플랫폼 기본 템플릿 주석만 있었고 실제 프로젝트 내용이 전혀 없었습니다.

---

## 3. 변경 후 구조 원칙 (Claude Code 준수 사항)

### 규칙 파일 역할 분리

```
CLAUDE.md           ← 즉시 참조용 요약 (절대 금지 + 등록 절차만)
PROCESS_RULES.md    ← 단일 출처 (모든 상세 규칙)
PROCESS_SLIDE_TEMPLATE.md ← 슬라이드 입력 양식
guidelines/Guidelines.md  ← 작업 흐름·파일 네이밍 규칙
```

두 파일에 동일 내용이 있다면 → `PROCESS_RULES.md` 기준이 우선하며,
`CLAUDE.md`에는 "§X 참조"로 포인터만 남깁니다.

### 파일 네이밍 (현재 표준)

```
신규 슬라이드: Process_{그룹}_{슬라이드}_Slide.tsx
구버전(금지):  Process{그룹}{슬라이드}Slide.tsx  ← _deprecated/ 에만 존재
```

### doc.md 적용 범위 (현재 표준)

```
적용 대상 (4개):
  ProcessLeftPanel.tsx
  ProcessRightPanel.tsx
  ProcessViewer.tsx
  App.tsx

비적용: Process_*_Slide.tsx (개별 슬라이드 파일 전체)
```

---

## 4. components/ 재생성 후 즉시 적용할 작업 ⚠️

> 세션 충돌로 `src/app/components/` 폴더가 소실되었습니다.
> Claude Code가 컴포넌트 재생성 완료 후 아래 작업을 반드시 적용하세요.

### 4-1. ProcessViewer.tsx — dead import 4개 제거 (필수)

재생성된 `ProcessViewer.tsx` 상단에 아래 import가 있다면 즉시 제거:

```diff
- import Process22Slide from "./Process22Slide";
- import Process31Slide from "./Process31Slide";
- import Process32Slide from "./Process32Slide";
- import Process33Slide from "./Process33Slide";
```

이유: 이 컴포넌트들은 `PROCESS_SLIDES` 배열에 없으며 파일 자체도 삭제됨.

### 4-2. 핵심 파일 doc.md 3개 생성 (필수)

`components/` 재생성 후 아래 3개 파일을 생성해야 합니다.
각 파일의 내용 구조는 `CLAUDE.md`의 doc.md 구조 참조.

#### ProcessLeftPanel.tsx.doc.md

```md
---
file: src/app/components/ProcessLeftPanel.tsx
created: 2026-03-16
updated: 2026-03-16
---
## 목적
모든 Process_*_Slide.tsx에서 공유하는 좌측 패널.
프로세스 개요(수행주체·버전·관련화면·설명)와 범례를 렌더링한다.

## 주요 상태/Props
| 이름 | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| subject | string | 필수 | 수행주체 |
| version | string | "v1.0 - 2026.03.03" | 버전 |
| screen | string | 필수 | 관련 화면 |
| description | string | 필수 | 프로세스 설명 |
| legendTitle | string | "범례" | 범례 섹션 제목 |
| children | ReactNode | — | <LpStandardLegend /> 전달 |

주요 export: ProcessLeftPanel, LpStandardLegend, LpBox, LpArrow, LpLifecycle
deprecated export: LpDefaultArrows (사용 금지)

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | doc.md 최초 생성 (컴포넌트 재생성 후 재작성) |
```

#### ProcessRightPanel.tsx.doc.md

```md
---
file: src/app/components/ProcessRightPanel.tsx
created: 2026-03-16
updated: 2026-03-16
---
## 목적
모든 Process_*_Slide.tsx에서 공유하는 우측 패널.
L3 노드 목록을 탭 카드 방식으로 렌더링. description, 주요 액션,
상태관리 배너(Lifecycle), 자동전이 배너(note) 포함.

## 주요 상태/Props
| 이름 | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| items | RpItem[] | 필수 | L3 노드 목록 |
| selected | number | 필수 | 현재 탭 인덱스 |
| onSelect | (i)=>void | 필수 | 탭 선택 핸들러 |
| tabAccentColor | string | "#226bef" | 그룹별 액센트 색 |
| extraContent | fn | — | 제목 아래 커스텀 슬롯 |
| midContent | fn | — | Description 아래 커스텀 슬롯 |

타입별 accent: screen=#226bef / backend·lifecycle=#f59e0b / mixed=#7c3aed

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | doc.md 최초 생성 (컴포넌트 재생성 후 재작성) |
```

#### ProcessViewer.tsx.doc.md

```md
---
file: src/app/components/ProcessViewer.tsx
created: 2026-03-16
updated: 2026-03-16
---
## 목적
프로세스 정의서 모드의 슬라이드 목록 관리 및 뷰어 렌더러.
PROCESS_SLIDES 배열이 슬라이드 메타+컴포넌트를 연결하며,
App.tsx에서 slideIndex를 받아 현재 슬라이드를 렌더링.
ProcessSidebar(좌측 그룹 목차)와 PDF 내보내기 포함.

## 주요 상태/Props
| 이름 | 타입 | 설명 |
|------|------|------|
| PROCESS_SLIDES | 배열 | 슬라이드 메타 목록 (신규 등록 위치) |
| PROCESS_TOTAL | number | 배열 길이 자동 계산 |
| GROUP_META | Record | 그룹별 label·color |
| ProcessViewer | component | slideIndex + scale props |
| ProcessSidebar | component | slideIndex + onChangeSlide + onExit props |

슬라이드 추가 절차: CLAUDE.md 참조

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | doc.md 최초 생성 |
| 2026-03-16 | dead import 제거: Process22Slide, Process31Slide, Process32Slide, Process33Slide |
```

---

## 5. 잔여 권고사항

| 항목 | 설명 | 우선순위 |
|------|------|---------|
| `프로세스_정의서_전체_보고서.md` 삭제 | deprecated 처리했으나 파일 자체가 토큰 낭비. 불필요 시 삭제 | 낮음 |
