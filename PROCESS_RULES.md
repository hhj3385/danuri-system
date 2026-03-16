# 프로세스 정의서 작성 규칙 (PROCESS DEFINITION RULES)

> 이 파일은 대화 히스토리와 코드베이스를 분석하여 도출한 디자인·코드 기준입니다.  
> 새 슬라이드 작성 시 반드시 이 파일을 기준으로 삼습니다.

---

## 1. 캔버스 & 렌더링 시스템

```
PROC_W = 2353   // 캔버스 전체 너비 (Figma 기준 px)
PROC_H = 1508   // 캔버스 전체 높이 (Figma 기준 px)
```

- 모든 슬라이드는 `transform: scale()` + `transformOrigin: top left` + 시각적 크기 wrapper div 패턴으로 렌더링됨
- 슬라이드 컴포넌트 자체는 `width: 100%, height: 100%`로 작성하고, PresentationViewer가 scale 처리
- PDF 내보내기는 `/src/app/components/processPdfExport.ts` — html2canvas + jsPDF 사용

---

## 2. 스케일 함수 (필수)

모든 슬라이드에서 아래 상수·함수를 최상단에 선언하고 사용:

```ts
const S  = 2.65;          // 전체 기준 스케일
const LP = S * 0.78;      // 좌측 패널(LeftPanel) 스케일
const RP = S * 0.612;     // 우측 패널(RightPanel) 스케일
// cp = 센터 패널, 필요 시: S * 0.60

function px(n: number) { return Math.round(n * S); }    // 전체 기준 px
function lp(n: number) { return Math.round(n * LP); }   // 좌측 패널 px
function rp(n: number) { return Math.round(n * RP); }   // 우측 패널 px
function cp(n: number) { return Math.round(n * S * 0.60); } // 센터 패널 px
```

---

## 3. 폰트 변수 (필수)

```ts
const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif"; // 본문 메인
const FN = "'Noto Sans KR', sans-serif";                                     // 보조 한글
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";                       // 숫자·코드
```

- 제목·본문: `FP` 또는 `FN`
- 번호·배지(num, version, 코드성 텍스트): `FM`
- 영문 세션 레이블(DESCRIPTION, 주요 액션 등): 대문자 + `letterSpacing: "1px"`

---

## 4. 슬라이드 구조 (3-Column Layout)

```
┌──────────────────────────────────────────────────────────────────┐
│  헤더 (브레드크럼 바)  height: px(34)                            │
├──────────────────────────────────────────────────────────────────┤
│  서브 캡션 바          height: px(28)                            │
├──────────────┬─────────────────────────┬──────────────────────────┤
│  LeftPanel   │     CenterPanel         │   RightDetailPanel       │
│  width:      │     flex: 1             │   width: rp(288)         │
│  lp(165.626) │     (플로우차트 영역)   │   (L3 세부 정의)         │
└──────────────┴─────────────────────────┴──────────────────────────┘
```

### 4-1. 헤더 (브레드크럼 바)

```tsx
<div style={{
  height: px(34), flexShrink: 0,
  background: "#fff", borderBottom: `${px(0.667)}px solid #e5e7eb`,
  display: "flex", alignItems: "center", gap: px(8),
  paddingLeft: px(14),
}}>
  <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
  <Divider />
  <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>{그룹명}</span>
  <Divider />
  <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>{슬라이드번호 + 제목}</span>
  <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— {한 줄 설명}</span>
</div>
```

```tsx
function Divider() {
  return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />;
}
```

### 4-2. 서브 캡션 바

```tsx
<div style={{
  height: px(28), flexShrink: 0,
  background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
  display: "flex", alignItems: "center", paddingLeft: px(14),
}}>
  <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
    {프로세스 한 줄 요약}
  </p>
</div>
```

---

## 5. LeftPanel — ProcessLeftPanel (공유 컴포넌트)

**파일**: `/src/app/components/ProcessLeftPanel.tsx`

```tsx
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="수행주체"
      screen="관련 화면 명칭"
      description="프로세스 한 줄 설명"
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}
```

### ★ RULE — 범례는 반드시 `<LpStandardLegend />`만 사용

- 슬라이드별 커스텀 범례 조합 **금지**
- 범례 항목 순서·스타일 변경이 필요하면 `LpStandardLegend` 컴포넌트 하나만 수정
- `LpDefaultArrows`는 deprecated — 절대 사용 금지

### LpStandardLegend 항목 (9개, 순서 고정)

| 순서 | 종류 | 레이블 |
|------|------|--------|
| 1 | Box (파란 채움) | 시작 |
| 2 | Box (검정 채움) | 끝 |
| 3 | Box (흰 배경, 실선) | 화면 (프론트) |
| 4 | Box (회색 배경, 실선) | 백엔드 |
| 5 | Box (흰 배경, 점선) | 화면 분기 |
| 6 | Box (연회색 배경, 점선) | 프로그램 분기 |
| 7 | Arrow (실선, #374151) | 액션 흐름 |
| 8 | Arrow (점선, #9CA3AF) | 데이터 흐름 |
| 9 | Lifecycle (주황 점선 원) | 상태 관리 / Lifecycle |

### ProcessLeftPanel 섹션 디자인 규칙

- 배경: `linear-gradient(180deg, #f8faff 0%, #f2f5fc 100%)`
- 우측 border: `0.667px solid #dde4f0`
- **섹션 타이틀**: 그라디언트 바(`linear-gradient(180deg, #226bef 0%, #7c3aed 100%)`) + 텍스트
- **상단 구분선**: `linear-gradient(90deg, #dde4f0 0%, transparent 100%)`
- **하단 구분선**: `linear-gradient(90deg, rgba(34,107,239,0.18) 0%, transparent 100%)`
- **설명 블록**: 좌측 4px solid #226bef border + rgba(34,107,239,0.04) 배경
- MetaRow 라벨: 대문자, `fontSize: lp(9)`, `color: #94a3b8`
- MetaRow 값 (수행주체): `fontWeight: 700`, `color: #1e3a5f`
- MetaRow 값 (Version): `fontFamily: FM`

---

## 6. RightDetailPanel — ProcessRightPanel (공유 컴포넌트)

**파일**: `/src/app/components/ProcessRightPanel.tsx`

```tsx
import { ProcessRightPanel, rpTypeMeta, RpItem } from "./ProcessRightPanel";

const ITEMS: RpItem[] = [
  {
    num: "X.X.1",
    title: "노드 제목",
    description: "설명 텍스트",
    actions: ["액션1", "액션2"],
    ...rpTypeMeta("screen"),  // screen | backend | lifecycle | mixed | custom
    // 선택 옵션:
    tag: "Lifecycle",           // 추가 배지 텍스트
    stateManagement: true,      // Lifecycle 배너 표시
    stateLabel: "...",          // Lifecycle 배너 제목
    stateText: <ReactNode />,   // Lifecycle 배너 본문
    note: "자동 전이 안내 텍스트", // 파란 점선 배너
    extraBadge: { label: "...", color: "...", bg: "..." },
  },
];

<ProcessRightPanel
  items={ITEMS}
  selected={selected}
  onSelect={setSelected}
  tabAccentColor="#226bef"  // 그룹 색상
  extraContent={(item, idx) => <추가렌더링 />}
/>
```

### RightPanel 내 섹션 구조 (순서 고정)

1. **카드 탭 바** — `background: #f8f9fa`, 상단 `paddingTop: rp(8)`
2. **배지 행** — 번호(FM, accent 색), 타입, 태그, extraBadge
3. **제목** — `borderBottom: 2px solid #111`, `paddingBottom: rp(7)`
4. **extraContent 슬롯** (슬라이드별 커스텀)
5. **Description** — `SectionLabel` + 회색 박스(`#f8f9fa` 배경)
6. **주요 액션 및 로직** — `SectionLabel` + 좌측 accent border 카드 목록
7. **Lifecycle 배너** (선택) — 주황 점선 박스 (`stateManagement: true`)
8. **자동 전이 배너** (선택) — 파란 점선 박스 (`note` 있을 때)
9. **하단 이전/다음 네비게이션** — 도트 인디케이터 + ← 이전 / 다음 → 버튼

### 타입별 액센트 색

| type | label | color | accent |
|------|-------|-------|--------|
| screen | 화면 (프론트) | #6b7280 | #226bef |
| backend | 백엔드 | #d97706 | #f59e0b |
| lifecycle | Lifecycle | #d97706 | #f59e0b |
| mixed | 화면 + 백엔드 | #7c3aed | #7c3aed |

---

## 7. CenterPanel — 플로우차트

```tsx
function cp(n: number) { return Math.round(n * S * 0.60); }
```

### 필수 플로우 요소

| 요소 | 스타일 | 용도 |
|------|--------|------|
| `FlowStart` | `borderRadius: 9999`, `background: #226bef`, 파란 pill | 프로세스 시작 |
| `FlowEnd` | `borderRadius: 9999`, `background: #111`, 검정 pill | 프로세스 종료 |
| `FlowNode` | 둥근 pill, 흰/회색/주황(dashed) | L3 클릭 가능 노드 |
| `ArrowDown` | `height: cp(22)`, SVG 화살표 | 노드 간 연결 |
| `FlowAutoTransition` | 파란 점선 원형 배너 + dashed 화살표 | 자동 전이 표시 |

### FlowNode 상태별 스타일

- **기본 (화면)**: `background: #fff`, `border: solid #555`
- **기본 (백엔드)**: `background: #f0f0f0`, `border: solid #888`
- **기본 (Lifecycle)**: `background: #f7f5f2`, `border: dashed #888`
- **활성 (화면)**: `background: rgba(34,107,239,0.07)`, `border: solid #226bef`, ring shadow
- **활성 (Lifecycle)**: `background: rgba(217,119,6,0.08)`, `border: dashed #d97706`

### 센터 패널 상단 레이블

```tsx
<div style={{ marginBottom: cp(18), display: "flex", alignItems: "center", gap: cp(8) }}>
  <span style={{
    fontFamily: FM, fontSize: cp(9.5), color: "#226bef",
    background: "rgba(34,107,239,0.1)",
    padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
  }}>X.X 프로세스명</span>
  <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
</div>
```

---

## 8. 그룹 색상 시스템

| 그룹 | 번호 체계 | 컬러 | 설명 |
|------|-----------|------|------|
| 0 | 0.x | `#6b7280` | 프로세스 정의서 (회색) |
| 1 | 1.x | `#7c3aed` | 회원가입/생성 및 로그인 (보라) |
| 2 | 2.x | `#1d4ed8` | 프로젝트 관리 (남색) |
| 3 | 3.x | `#0f766e` | 인시던트/요청(SR) 관리 (청록) |
| 4 | 4.x | `#b45309` | 변경 관리 (주황갈색) |

- `tabAccentColor`는 그룹 색상을 그대로 사용
- 슬라이드 헤더 breadcrumb 색상도 동일하게 적용

---

## 9. 번호 체계

- 모든 프로세스 번호 앞에 정의서 번호 `2.`이 체번되나, **문서 작성 편의상 생략**
  - 예: 실제 원번호 `2.0.1` → 표기 `0.1`
- L2: `X.X` (그룹.프로세스)
- L3: `X.X.X` (그룹.프로세스.세부단계)
- 번호는 반드시 `FM`(monospace) 폰트 적용

---

## 10. 슬라이드 목록 및 등록 규칙

**파일**: `/src/app/components/ProcessViewer.tsx`의 `PROCESS_SLIDES` 배열

새 슬라이드 추가 시 반드시 여기에 등록:

```ts
{ group: "X", title: "X.X. 슬라이드 제목", sub: "짧은 부제", Component: ProcessXXSlide }
```

**파일명 규칙**: `Process{그룹번호}{슬라이드번호}Slide.tsx` 또는 `Process_{그룹}_{슬라이드}_Slide.tsx`

---

## 11. 표(Table) 작성 규칙 — ProcessListSlide 기준

### 외곽선 규칙

| 위치 | 스타일 |
|------|--------|
| 표 상단 | `borderTop: "2px solid #374151"` (헤더 th) |
| 표 하단 | `borderBottom: "2px solid #374151"` (마지막 행) |
| 표 좌측 | `borderLeft: "2px solid #374151"` (첫 번째 열 헤더) |
| 표 우측 | `borderRight: "2px solid #374151"` (마지막 열) |
| 내부 세로 구분선 | `borderLeft/Right: "1px solid #d1d5db"` |
| 내부 가로 구분선 | `borderBottom: "1px solid #d1d5db"` |

### ★ RULE — rowSpan 셀의 borderBottom

```ts
// ❌ 잘못된 패턴 (rowSpan 셀은 ii===0에서만 렌더링되므로 isLastItem이 항상 false)
borderBottom: isLastGroup && isLastItem ? "2px solid #374151" : "1px solid #d1d5db"

// ✅ 올바른 패턴 (rowSpan 셀은 그룹 전체를 차지하므로 isLastGroup만 체크)
borderBottom: isLastGroup ? "2px solid #374151" : "1px solid #d1d5db"
```

### 구분 셀(rowSpan) 특별 처리

- `borderLeft: "4px solid {group.color}"` (그룹 색상 액센트)
- `borderRight: "1px solid #d1d5db"` (내부 구분선)
- 그룹 번호는 `FM` 폰트, 그룹 타이틀은 `FP` 폰트

### 헤더 셀 스타일

```ts
{
  background: "#f1f5f9",
  fontSize: 20, fontWeight: 700, color: "#374151",
  borderTop: "2px solid #374151",
  borderBottom: "2px solid #374151",
  borderLeft: i === 0 ? "2px solid #374151" : "1px solid #d1d5db",
  borderRight: i === last ? "2px solid #374151" : "1px solid #d1d5db",
}
```

---

## 12. 키보드 네비게이션

### PresentationViewer 레벨 (슬라이드 간 이동)

| 키 | 동작 |
|----|------|
| `ArrowRight` / `ArrowDown` / `Space` / `Enter` | 다음 슬라이드 |
| `ArrowLeft` / `ArrowUp` | 이전 슬라이드 |
| `Escape` | ProcessViewer 종료 (목차로) |

### 슬라이드 내부 레벨 (L3 노드 간 이동)

각 Process*Slide 컴포넌트에서 `keydown` 이벤트 캡처 (`capture: true`):

```ts
React.useEffect(() => {
  const onKey = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement;
    if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
    if (e.key === "ArrowRight") {
      e.stopImmediatePropagation(); // 상위 전파 차단
      setSelected((p) => Math.min(p + 1, L3_ITEMS.length - 1));
    } else if (e.key === "ArrowLeft") {
      e.stopImmediatePropagation();
      setSelected((p) => Math.max(p - 1, 0));
    }
  };
  window.addEventListener("keydown", onKey, true); // capture phase
  return () => window.removeEventListener("keydown", onKey, true);
}, []);
```

---

## 13. 공통 디자인 토큰

### 색상

| 용도 | 값 |
|------|----|
| 주 액센트 (파랑) | `#226bef` |
| 보조 액센트 (보라) | `#7c3aed` |
| 그라디언트 바 | `linear-gradient(180deg, #226bef 0%, #7c3aed 100%)` |
| 본문 텍스트 | `#111827` / `#0a0a0a` |
| 보조 텍스트 | `#374151` |
| 흐림 텍스트 | `#6b7280` / `#9ca3af` |
| 구분선 | `#e5e7eb` / `#e8e8e8` / `#dde4f0` |
| 배경 (밝음) | `#fff` / `#fafafa` / `#f8f9fa` |
| 배경 (좌측패널) | `linear-gradient(180deg, #f8faff 0%, #f2f5fc 100%)` |
| Lifecycle 주황 | `#d97706` / `rgba(217,119,6,0.x)` |

### 배지/칩 공통 패턴

```tsx
// 번호 배지
<span style={{
  background: "rgba(34,107,239,0.1)", color: "#226bef",
  fontFamily: FM, fontSize: rp(9.5), fontWeight: 700,
  padding: `${rp(2)}px ${rp(8)}px`, borderRadius: rp(20),
}}>X.X.X</span>
```

### 섹션 레이블 (DESCRIPTION / 주요 액션 등)

```tsx
<p style={{
  fontFamily: FN, fontSize: rp(9), fontWeight: 700,
  color: "#9ca3af", letterSpacing: "1px",
  textTransform: "uppercase",
}}>Description</p>
```

### 액션 카드 (주요 액션 및 로직)

```tsx
<div style={{
  background: "#fff",
  border: `${px(0.667)}px solid #e8e8e8`,
  borderLeft: `${rp(3)}px solid ${accentColor}`,
  borderRadius: `0 ${rp(6)}px ${rp(6)}px 0`,
  padding: `${rp(9)}px ${rp(11)}px`,
}}>
  <span style={{ fontFamily: FM, color: accentColor, fontWeight: 700 }}>01</span>
  <p style={{ fontFamily: FN, fontSize: rp(10.5), color: "#374151", lineHeight: 1.7 }}>{action}</p>
</div>
```

---

## 14. 특수 배너 패턴

### Lifecycle / 상태 관리 배너 (주황 점선)

```tsx
{stateManagement && (
  <div style={{
    background: "rgba(217,119,6,0.05)",
    border: `${px(0.667)}px dashed rgba(217,119,6,0.35)`,
    borderRadius: rp(8),
    padding: `${rp(10)}px ${rp(12)}px`,
  }}>
    {/* 주황 도트 + 대문자 레이블 */}
    {/* 본문 설명 */}
  </div>
)}
```

### 자동 전이 배너 (파란 점선)

```tsx
{note && (
  <div style={{
    background: "rgba(34,107,239,0.04)",
    border: `${px(0.667)}px dashed rgba(34,107,239,0.25)`,
    borderRadius: rp(8),
    padding: `${rp(9)}px ${rp(12)}px`,
    display: "flex", alignItems: "center", gap: rp(8),
  }}>
    {/* 파란 도트 (ring shadow 포함) */}
    {/* note 텍스트, color: #1d4ed8 */}
  </div>
)}
```

---

## 15. ProcessOverviewSlide (0.1) 특이 사항

- 0.1 슬라이드는 공유 컴포넌트(`ProcessLeftPanel`)를 사용하지 않고 자체 `FigmaLeftPanel` 구현
- 이유: Figma 원본 디자인 충실도 유지 (다크 헤더 카드, 가이드 이미지 등 특수 요소)
- 우측에는 `LegendPanel` + `FlowchartPanel` + `TocPanel` 3-column 구조
- **예외 허용** — 0.1은 커스텀 범례(`LegendPanel`) 사용 가능 (이미 구현 완료된 상태)
- 1.1 이후 모든 슬라이드는 반드시 `ProcessLeftPanel` + `LpStandardLegend` 패턴 준수

---

## 16. 새 슬라이드 체크리스트

신규 Process*Slide.tsx 작성 시 반드시 확인:

- [ ] 파일 최상단 주석에 슬라이드 번호·제목 명시
- [ ] `S`, `LP`, `RP`, `px`, `lp`, `rp`, `cp` 함수 선언
- [ ] `FP`, `FN`, `FM` 폰트 변수 선언
- [ ] `ProcessLeftPanel` + `<LpStandardLegend />` 사용
- [ ] `ProcessRightPanel` (공유 컴포넌트) 사용
- [ ] `tabAccentColor`에 그룹 색상 지정
- [ ] 헤더 breadcrumb 구조 준수
- [ ] 서브 캡션 바 포함
- [ ] 슬라이드 내부 `keydown` 이벤트 캡처 구현 (ArrowLeft/Right + `stopImmediatePropagation`)
- [ ] `ProcessViewer.tsx`의 `PROCESS_SLIDES` 배열에 등록
- [ ] L3 데이터의 `type` 필드는 `"screen" | "backend" | "lifecycle" | "mixed"` 중 하나
- [ ] rowSpan 셀의 `borderBottom`은 `isLastGroup` 단독 조건 사용
- [ ] **플로우차트 색상이 범례(LpStandardLegend)에 정의된 값만 사용하는지 확인**
- [ ] **피드백 루프 SVG 작성 규칙 5개 항목 준수 여부 확인** (섹션 17 참고)

---

## 17. 피드백 루프(반려 화살표) SVG 작성 규칙

### ★ RULE — 5가지 필수 규칙

1. **겹침 금지**: SVG `position: absolute`의 `left` 값은 반드시 `NW`(노드 너비 전체)로 설정. 노드 오른쪽 끝 바깥에서 시작해야 하며, 노드 위에 올라오면 안 됨.
   ```ts
   style={{ position: "absolute", left: NW, top: 0 }}  // ✅
   style={{ position: "absolute", left: Math.round(NW / 2), top: 0 }}  // ❌ 노드 절반과 겹침
   ```

2. **y 좌표 직접 계산**: 노드 중심 y 좌표는 `svgH * 0.72` 등 퍼센트 추정 금지. `NH`(노드 높이)와 `AH1`(화살표 높이)로 직접 계산.
   ```ts
   const y1 = Math.round(NH / 2);                 // ✅ 상단 노드 중심 (직접 계산)
   const y2 = NH + AH1 + Math.round(NH / 2);     // ✅ 하단 노드 중심 (직접 계산)
   const startY = Math.round(svgH * 0.72);        // ❌ 퍼센트 추정 (오차 발생)
   ```

3. **색상 제한**: 피드백 루프의 모든 선·화살촉·레이블 텍스트·레이블 배경의 색상은 **범례에 정의된 `#9ca3af`(데이터 흐름)만 사용**. 빨강·주황 등 강조색 절대 금지.
   ```ts
   stroke="#9ca3af"  // ✅
   stroke="#ef4444"  // ❌ 범례 외 색상
   ```

4. **텍스트 수직 정렬**: SVG `<text>` 요소는 반드시 `dominantBaseline="central"` 속성을 사용해 수직 중앙 정렬. `y` 값에 임의 offset을 더하는 방식 금지.
   ```tsx
   <text y={mY} dominantBaseline="central">인증 실패 ↩</text>  // ✅
   <text y={mY + cp(4)}>인증 실패 ↩</text>                    // ❌ baseline 오프셋
   ```

5. **레이블 배치**: 레이블 rect의 수평 중심은 수직선 x(`SIDE`)와 일치시킴. `x = SIDE - Math.round(LW / 2)`, `textAnchor="middle"` + `x={SIDE}`.

### 표준 구현 패턴

```tsx
{(() => {
  const y1 = Math.round(NH / 2);
  const y2 = NH + AH1 + Math.round(NH / 2);
  const mY = Math.round((y1 + y2) / 2);
  const LW = cp(48); const LH = cp(18);
  return (
    <svg
      width={SIDE + cp(4)} height={y2 + Math.round(NH / 2)}
      style={{ position: "absolute", left: NW, top: 0, overflow: "visible", pointerEvents: "none" }}
    >
      <path d={`M 0 ${y2} H ${SIDE} V ${y1} H 0`}
        stroke="#9ca3af" strokeWidth={cp(1.5)}
        strokeDasharray={`${cp(5)} ${cp(3)}`} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${cp(7)} ${y1-cp(4)} L 0 ${y1} L ${cp(7)} ${y1+cp(4)}`}
        stroke="#9ca3af" strokeWidth={cp(1.5)} fill="none" strokeLinecap="round" />
      <rect x={SIDE - Math.round(LW/2)} y={mY - Math.round(LH/2)}
        width={LW} height={LH} rx={cp(4)}
        fill="rgba(156,163,175,0.10)" stroke="rgba(156,163,175,0.30)" strokeWidth={cp(0.7)} />
      <text x={SIDE} y={mY} dominantBaseline="central" textAnchor="middle"
        fill="#9ca3af" fontSize={cp(8.5)} fontFamily="'Noto Sans KR', sans-serif" fontWeight="700">
        반려 레이블 ↩
      </text>
    </svg>
  );
})()}
```

---

## 18. 범례(LpStandardLegend) 색상 제한 규칙

### ★ RULE — 플로우차트에서 사용 가능한 색상

플로우차트(CenterPanel) 내 모든 색상은 아래 범례 정의 색상에서만 선택:

| 용도 | 허용 색상 | 범례 항목 |
|------|-----------|-----------|
| 노드 border (비활성) | `#555` | 화면/백엔드/분기 노드 공통 |
| 노드 배경 (화면) | `#fff` | 화면 (프론트) |
| 노드 배경 (백엔드) | `#f0f0f0` | 백엔드 |
| 노드 배경 (분기) | `#f9f9f9` | 프로그램 분기 |
| 액션 흐름 화살표 | `#374151` | 액션 흐름 |
| 데이터/피드백 화살표 | `#9ca3af` | 데이터 흐름 |
| Lifecycle 강조 | `#d97706` | 상태 관리 / Lifecycle |
| 시작 노드 배경 | `#226bef` | 시작 |
| 종료 노드 배경 | `#111` (black) | 끝 |

### 활성 상태(selected) 노드는 그룹 ACCENT 색 한정 허용

- 활성 노드 border·텍스트: 해당 그룹의 `ACCENT` 색상 (섹션 8 그룹 색상 시스템 참조)
- 활성 ring shadow: `rgba(ACCENT, 0.12)`
- **`#0f766e` (청록), `#ef4444` (빨강) 등 범례 외 색상은 활성 상태에서도 사용 불가**