# /new-slide — 신규 슬라이드 생성

새 Process 슬라이드를 생성할 때 실행. 아래 절차를 순서대로 수행한다.

## 입력 수집

사용자에게 다음을 확인:
1. 슬라이드 번호 (예: `3.5`)
2. 슬라이드 제목 (예: `SR 완료 처리`)
3. 한 줄 부제 (sub)
4. 그룹 번호 (0~4) → `tabAccentColor` 자동 결정
5. L3 노드 목록 (번호, 제목, 타입: screen/backend/lifecycle/mixed)

## 생성 절차

### Step 1 — 파일 생성
`/src/app/components/Process{그룹}{슬라이드}Slide.tsx` 파일 생성.

**필수 포함 요소 (16개 체크리스트):**
- [ ] 파일 최상단 주석: 슬라이드 번호·제목
- [ ] `S`, `LP`, `RP`, `px`, `lp`, `rp`, `cp` 선언
- [ ] `FP`, `FN`, `FM` 선언
- [ ] `ProcessLeftPanel` + `<LpStandardLegend />` 사용
- [ ] `ProcessRightPanel` 사용
- [ ] `tabAccentColor` 그룹 색상 지정
- [ ] 헤더 breadcrumb 구조 (Menu Structure → 그룹명 → 번호+제목 — 설명)
- [ ] 서브 캡션 바 포함
- [ ] `keydown` 이벤트 캡처 (`capture: true`, `stopImmediatePropagation`)
- [ ] L3 데이터 `type` 필드: `"screen" | "backend" | "lifecycle" | "mixed"` 중 하나
- [ ] rowSpan 셀 `borderBottom`: `isLastGroup` 단독 조건
- [ ] 플로우차트 색상: 범례 정의 색상만 사용
- [ ] 피드백 루프 SVG 5개 규칙 준수 (해당 시)
- [ ] `FlowStart`(파란 pill) / `FlowEnd`(검정 pill) 포함
- [ ] 센터 패널 상단 레이블 포함
- [ ] L3 노드 클릭 시 `setSelected` 연동

**그룹별 tabAccentColor:**
- 0.x → `#6b7280`
- 1.x → `#7c3aed`
- 2.x → `#1d4ed8`
- 3.x → `#0f766e`
- 4.x → `#b45309`

### Step 2 — ProcessViewer.tsx 등록
`/src/app/components/ProcessViewer.tsx`의 `PROCESS_SLIDES` 배열에 추가:
```ts
{ group: "X", title: "X.X. 슬라이드 제목", sub: "짧은 부제", Component: ProcessXXSlide }
```

### Step 3 — 검증
생성 완료 후 `/slide-review` 스킬을 자동 실행하여 16개 체크리스트 통과 여부 확인.
