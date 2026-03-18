# Claude Code 작업 지시서 v2 — 프로세스 슬라이드 계층 재구성

> **작성일**: 2026-03-18
> **우선순위**: 높음
> **근거 문서**: `DANURI_프로세스 목록.xlsx` (L1프로세스 시트, L3 프로세스 상세 시트)

---

## 슬라이드 계층 설계 원칙

이번 작업은 기존 **"L2 프로세스당 1 슬라이드"** 구조를 **3-계층 아키텍처**로 전환한다.

| 계층 | 슬라이드 수 | 설명 |
|------|------------|------|
| L1 구조도 | 1개 | 전체 4개 그룹 조감도 (기존 `DanuriFullProcessSlide` 유지) |
| L2 그룹 슬라이드 | 그룹당 1~2개 | 각 L1 관리 기능 그룹의 L2 프로세스 흐름 통합 표현 |
| L3 상세 슬라이드 | 필요 시만 | 별도 다이어그램이 필요할 만큼 복잡한 L3만 추가 슬라이드 생성 |

**L3 상세 슬라이드 판단 기준**: 아래 2개만 신규 생성한다.
- `Process_G3_L3_Slide.tsx` — 3.3.1 AI 2-Layer 분류 상세 흐름
- `Process_G4_L3_Slide.tsx` — 4.2 CAB/ECAB 3-트랙 + Loop-back 상세

---

## 목표 1 — 새 슬라이드 파일 목록 및 데이터 소스

### 생성·수정 대상 파일

| 파일 | 구분 | 데이터 소스 |
|------|------|------------|
| `Process_G1_Slide.tsx` | 신규 | `process-docs/Process_G1.md` |
| `Process_G2A_Slide.tsx` | 신규 | `process-docs/Process_G2A.md` |
| `Process_G2B_Slide.tsx` | 신규 | `process-docs/Process_G2B.md` |
| `Process_G3A_Slide.tsx` | 신규 | `process-docs/Process_G3A.md` |
| `Process_G3B_Slide.tsx` | 신규 | `process-docs/Process_G3B.md` |
| `Process_G3_L3_Slide.tsx` | 신규 (조건부) | 아래 §L3 상세 설계 참조 |
| `Process_G4A_Slide.tsx` | 신규 | `process-docs/Process_G4A.md` |
| `Process_G4B_Slide.tsx` | 신규 | `process-docs/Process_G4B.md` |
| `Process_G4_L3_Slide.tsx` | 신규 (조건부) | 아래 §L3 상세 설계 참조 |

### 삭제 대상 파일 (기존 L2 단위 슬라이드 전체)

```
Process_1_1_Slide.tsx  Process_1_2_Slide.tsx
Process_2_1_Slide.tsx  Process_2_2_Slide.tsx  Process_2_3_Slide.tsx
Process_3_1_Slide.tsx  Process_3_2_Slide.tsx  Process_3_3_Slide.tsx
Process_3_4_Slide.tsx  Process_3_5_Slide.tsx
Process_4_1_Slide.tsx  Process_4_2_Slide.tsx  Process_4_3_Slide.tsx
Process_4_4_Slide.tsx  Process_4_5_Slide.tsx
```

> ⚠️ 삭제 전 git commit으로 스냅샷을 남길 것.

---

## 목표 2 — ProcessViewer.tsx 업데이트

### PROCESS_SLIDES 배열 교체 (Group 0 이후 전체)

```ts
// ── 0. 프로세스 정의서 ────── (변경 없음)
{ group: "0", title: "0.1. 프로세스 정의서 개요", sub: "정의서 개요",  Component: ProcessOverviewSlide },
{ group: "0", title: "0.2. 프로세스 목차",         sub: "프로세스 목차", Component: ProcessListSlide },
{ group: "0", title: "0.3. 프로세스 전체 구조도",  sub: "L1 전체 구조", Component: DanuriFullProcessSlide },

// ── 1. 사용자 관리 ────────────────────────────────────────────────
{ group: "1", title: "1. 사용자 관리 프로세스",     sub: "1.1~1.2",      Component: Process_G1_Slide },

// ── 2. 프로젝트 관리 ──────────────────────────────────────────────
{ group: "2", title: "2A. 프로젝트 초기 설정 · 환경 설정", sub: "2.1~2.2", Component: Process_G2A_Slide },
{ group: "2", title: "2B. 권한 및 멤버 관리",              sub: "2.3",     Component: Process_G2B_Slide },

// ── 3. 인시던트/요청(SR) 관리 ────────────────────────────────────
{ group: "3", title: "3A. 대시보드 조회 · SR 등록",    sub: "3.1~3.2",  Component: Process_G3A_Slide },
{ group: "3", title: "3B. 티켓 분류 · 배정 · 처리 종료", sub: "3.3~3.5", Component: Process_G3B_Slide },
{ group: "3", title: "3-L3. AI 2-Layer 분류 상세",    sub: "3.3.1 상세", Component: Process_G3_L3_Slide }, // 조건부

// ── 4. 변경 관리 ──────────────────────────────────────────────────
{ group: "4", title: "4A. 변경 계획 수립 · 승인",   sub: "4.1~4.2",  Component: Process_G4A_Slide },
{ group: "4", title: "4B. 변경 작업 · 테스트 · 배포 종료", sub: "4.3~4.5", Component: Process_G4B_Slide },
{ group: "4", title: "4-L3. CAB/ECAB 승인 상세",    sub: "4.2 상세",  Component: Process_G4_L3_Slide }, // 조건부
```

### GROUP_META 교체

```ts
const GROUP_META: Record<string, { label: string; color: string }> = {
  "0": { label: "프로세스 정의서",           color: "#6b7280" },
  "1": { label: "사용자 관리",               color: "#7c3aed" },
  "2": { label: "프로젝트 관리",             color: "#1d4ed8" },
  "3": { label: "인시던트/요청(SR) 관리",    color: "#0f766e" },
  "4": { label: "변경 관리",                 color: "#b45309" },
};
```

### import 변경

기존 15개 L2 import를 제거하고 아래로 교체:

```ts
import Process_G1_Slide   from "./Process_G1_Slide";
import Process_G2A_Slide  from "./Process_G2A_Slide";
import Process_G2B_Slide  from "./Process_G2B_Slide";
import Process_G3A_Slide  from "./Process_G3A_Slide";
import Process_G3B_Slide  from "./Process_G3B_Slide";
import Process_G3_L3_Slide from "./Process_G3_L3_Slide"; // 조건부
import Process_G4A_Slide  from "./Process_G4A_Slide";
import Process_G4B_Slide  from "./Process_G4B_Slide";
import Process_G4_L3_Slide from "./Process_G4_L3_Slide"; // 조건부
```

### ProcessViewer.tsx.doc.md 변경 이력 추가

```
| 2026-03-18 | 슬라이드 계층 3-tier 전환: L2 단위 15개 → 그룹 단위 7+2개. PROCESS_SLIDES·GROUP_META·import 전면 교체 |
```

---

## 목표 3 — ProcessListSlide.tsx (0.2 목차 슬라이드) 업데이트

### PROCESS_GROUPS 배열 교체 (Group 0 이후 전체)

```ts
{
  id: "1",
  title: "사용자 관리",
  color: "#7c3aed",
  items: [
    { num: "1.1", label: "개별 사용자 회원가입 및 로그인", note: "" },
    { num: "1.2", label: "사용자 관리 기본 설정",          note: "" },
  ],
},
{
  id: "2",
  title: "프로젝트 관리",
  color: "#1d4ed8",
  items: [
    { num: "2.1", label: "프로젝트 초기 설정",   note: "" },
    { num: "2.2", label: "프로젝트 환경 설정",   note: "" },
    { num: "2.3", label: "권한 및 멤버 관리",    note: "" },
  ],
},
{
  id: "3",
  title: "인시던트/요청(SR) 관리",
  color: "#0f766e",
  items: [
    { num: "3.1", label: "대시보드 및 요청 조회", note: "" },
    { num: "3.2", label: "서비스 요청(SR) 등록",  note: "" },
    { num: "3.3", label: "티켓 접수 및 분류",     note: "" },
    { num: "3.4", label: "담당자 배정",           note: "" },
    { num: "3.5", label: "티켓 처리 및 종료",     note: "" },
  ],
},
{
  id: "4",
  title: "변경 관리",
  color: "#b45309",
  items: [
    { num: "4.1", label: "변경 계획 수립",       note: "" },
    { num: "4.2", label: "변경 승인 (CAB/ECAB)", note: "" },
    { num: "4.3", label: "변경 작업 수행",       note: "" },
    { num: "4.4", label: "테스트 및 검증",       note: "" },
    { num: "4.5", label: "배포 및 변경 종료",    note: "" },
  ],
},
```

---

## 목표 4 — 그룹 슬라이드 구현 가이드

### 4-A. 공통 레이아웃 (모든 그룹 슬라이드 동일)

```
┌──────────────────────────────────────────────────────────────────┐
│  LeftPanel (165px)  │  CenterPanel (플로우차트)  │  RightPanel  │
└──────────────────────────────────────────────────────────────────┘
```

모든 슬라이드는 `PROCESS_RULES.md` §2~§15 를 따른다. (스케일·폰트·색상·컴포넌트 규칙)

### 4-B. LeftPanel 규칙

- 컴포넌트: `ProcessLeftPanel` (필수), `<LpStandardLegend />` (필수 children)
- `group` props: 슬라이드 그룹 번호 (1~4)
- `subject`, `screen`, `description`: `.md` 의 LeftPanel 섹션 값
- `version`: `"v2.0 - 2026.03.18"`

### 4-C. CenterPanel — 그룹 슬라이드용 L2 플로우차트

> **기존 슬라이드와의 차이**: CenterPanel에 L3 노드 대신 **L2 프로세스**가 메인 플로우 노드가 된다.

**L2 노드 스타일링 원칙:**
- 각 L2 프로세스를 하나의 **박스 노드**로 표현한다
- 박스 내에 L2 번호(`2.1`, `3.3` 등)와 L2 이름을 표시한다
- 박스 하단 or 부제 영역에 "포함 L3 수"를 작은 글자로 표시해도 좋다 (예: `3개 세부 액션`)
- 박스 색상: 그룹의 `tabAccentColor` 사용 (아래 색상표 참조)
- 노드 간 화살표로 L2 순서 연결

**분기·Loop-back 처리:**
- 분기가 있는 경우(예: 3.3 병렬 검토, 4.2 3-트랙): 분기 구조를 CenterPanel 내에 표현한다
- Loop-back은 반드시 점선 역방향 화살표로 시각화한다 (실선 금지)
- 분기가 너무 복잡하면 CenterPanel은 단순 직선 흐름을 유지하고, 복잡 분기는 L3 상세 슬라이드로 위임한다

**그룹별 tabAccentColor:**
| 그룹 | tabAccentColor |
|------|---------------|
| 1 | `#7c3aed` |
| 2 | `#1d4ed8` |
| 3 | `#0f766e` |
| 4 | `#b45309` |

### 4-D. RightPanel — L3 노드 (그룹 단위 통합)

그룹 슬라이드의 RightPanel은 해당 슬라이드에 속한 **모든 L3 노드**를 표시한다.

**L2별 섹션 분리 권장:**
```tsx
// L2 섹션 헤더 (RightPanel 내 구분선 + 레이블)
// 예: "─── 3.3 티켓 접수 및 분류 ───"
// 아래에 3.3의 L3 노드 카드들 나열
```

**`RpItem` 인터페이스 필드 매핑 (`.md` 노드 섹션 → RpItem):**
```ts
interface RpItem {
  num: string;        // .md 의 num 값
  title: string;      // .md 의 title 값
  type: RpType;       // .md 의 type 값
  tag?: string;       // .md 의 tag 값 (없으면 생략)
  description: string; // .md 의 description 값
  actions: string[];  // 이번 데이터에는 actions 대신 description 단일 항목 → actions: [description]
}
```

> ⚠️ 이번 그룹 docs의 L3 데이터는 actions 배열이 없고 description 1개다. `actions: [description 값]` 으로 처리한다.

**Loop-back 노드 처리:**
- `type: "alert"` (또는 기존 경고 스타일 타입) 으로 표시
- `tag: "Loop-back"` 으로 시각적으로 구분
- 배경색을 옅은 빨간색 또는 경고 톤으로 강조

---

## 목표 5 — L3 상세 슬라이드 설계

### 5-A. `Process_G3_L3_Slide.tsx` — 3.3.1 AI 2-Layer 분류

**제목**: 3-L3. AI 2-Layer 자동 분류 상세
**데이터 소스**: `process-docs/Process_G3B.md` 의 L2: 3.3 섹션

**CenterPanel 플로우 설계:**
```
[SR 접수 완료]
     ↓
[1차: 키워드 매칭 판정]
     ↓ 매칭 성공          ↓ 매칭 실패 (Bypass)
[카테고리 자동 설정]    [2차: LLM 추론]
     ↓                        ↓
     └──── 분류 결과 생성 ────┘
                ↓
     [사람 검토 분기]
    ↙        ↓         ↘
[처리 담당자  [프로젝트 오너  [고객사 담당자
 카테고리 보정]  우선순위 Override]  결과 확인 (읽기전용)]
                ↓
    [Append-only 이력 자동 저장]
```

**RightPanel**: `Process_G3B.md` 의 3.3 L3 노드 전체 (3.3.1 ~ 3.3.3) 표시

### 5-B. `Process_G4_L3_Slide.tsx` — 4.2 CAB/ECAB 승인 상세

**제목**: 4-L3. 변경 승인 트랙 상세 (CAB/ECAB)
**데이터 소스**: `process-docs/Process_G4A.md` 의 L2: 4.2 섹션

**CenterPanel 플로우 설계:**
```
[4.1.3 3-트랙 라우팅 완료]
         ↓
[분기: 어떤 트랙?]
  ↙         ↓         ↘
[표준 변경]  [일반 변경]  [긴급 변경]
[자동 승인]  [CAB 심의]  [ECAB 우회]
  ↘         ↓         ↙
    [승인/반려 결정 및 이력 저장]
         ↓            ↑ (Loop-back)
    [승인 → 4.3으로]  [반려 → 4.1로]
```

**RightPanel**: `Process_G4A.md` 의 4.2 L3 노드 전체 (4.2.1a ~ Loop-back) 표시

---

## 작업 순서 (권장)

```
1. PROCESS_RULES.md 정독 (스케일·색상·컴포넌트 규칙)
2. ProcessLeftPanel.tsx.doc.md, ProcessRightPanel.tsx.doc.md 확인
3. git commit --message "snapshot: before slide restructure v2"
4. 기존 L2 슬라이드 15개 삭제
5. 그룹 슬라이드 7개 신규 작성 (G1 → G2A → G2B → G3A → G3B → G4A → G4B)
   → 각 슬라이드 작성 전 대응 process-docs/*.md 를 먼저 읽기
6. L3 상세 슬라이드 2개 신규 작성 (G3_L3, G4_L3)
7. ProcessViewer.tsx 업데이트 (import · PROCESS_SLIDES · GROUP_META)
8. ProcessListSlide.tsx 업데이트 (PROCESS_GROUPS)
9. ProcessViewer.tsx.doc.md 변경 이력 추가
10. npm run build — 에러 0건 확인
11. git add + git commit
    "feat: 슬라이드 계층 재구성 (L2→그룹 단위, 3-tier 아키텍처 적용)"
```

---

## 절대 금지

- `<LpStandardLegend />` 이외의 커스텀 범례 금지
- `LpDefaultArrows` 사용 금지
- 하드코딩 색상 금지 → `tabAccentColor` 변수 사용
- `.md` 에 없는 노드/액션 임의 추가 금지
- 캔버스 크기 변경 금지 (`PROC_W=2353`, `PROC_H=1508`)

---

## 검증 체크리스트

- [ ] `npm run build` 에러 0건
- [ ] PROCESS_SLIDES 총 항목 수: 3(Group 0) + 1(G1) + 2(G2) + 3(G3) + 3(G4) = **12개** (L3 상세 포함 시)
- [ ] GROUP_META `"1"` label = `"사용자 관리"` 확인
- [ ] 각 그룹 슬라이드 RightPanel L3 노드 수가 `.md` 와 일치
  - G1: 7개 (1.1.1~1.1.3 + 1.2.1~1.2.4)
  - G2A: 8개 (2.1.1~2.1.3 + 2.2.1~2.2.5)
  - G2B: 3개 (2.3.1~2.3.3)
  - G3A: 10개 (3.1.1a~3.1.3 + 3.2.1a~3.2.4)
  - G3B: 12개 (3.3.1~3.3.3 + 3.4.1~3.4.3 + 3.5.1~3.5.3)
  - G4A: 8개 (4.1.1~4.1.3 + 4.2.1a~4.2.2 + Loop-back)
  - G4B: 10개 (4.3.1~4.3.3 + 4.4.1~4.4.2b + Loop-back + 4.5.1a~4.5.3)
- [ ] Loop-back 노드가 시각적으로 강조(alert 스타일)되어 있음
- [ ] ProcessListSlide.tsx Group 3 항목 5개 (3.1~3.5) 확인
- [ ] ProcessViewer.tsx.doc.md 변경 이력 업데이트됨
- [ ] git commit 완료
