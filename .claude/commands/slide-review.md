# /slide-review — 슬라이드 품질 검증

대상 슬라이드 파일을 읽고 아래 16개 체크리스트를 전부 검사한다.
사용법: `/slide-review Process11Slide.tsx` 또는 인자 없이 실행 시 현재 작업 중인 슬라이드 파일 확인.

## 검사 항목

### [구조]
- [ ] 파일 최상단 주석에 슬라이드 번호·제목 명시
- [ ] `S`, `LP`, `RP`, `px`, `lp`, `rp`, `cp` 함수 선언
- [ ] `FP`, `FN`, `FM` 폰트 변수 선언
- [ ] `ProcessLeftPanel` + `<LpStandardLegend />` 사용 (커스텀 범례 조합 없음)
- [ ] `LpDefaultArrows` 미사용 (deprecated)
- [ ] `ProcessRightPanel` 공유 컴포넌트 사용
- [ ] `tabAccentColor` 그룹 색상 시스템 준수

### [레이아웃]
- [ ] 헤더 breadcrumb: Menu Structure → 그룹명 → 번호+제목 — 한 줄 설명
- [ ] 서브 캡션 바 포함

### [인터랙션]
- [ ] 슬라이드 내부 `keydown` 이벤트 `capture: true` 구현
- [ ] `ArrowLeft` / `ArrowRight` + `e.stopImmediatePropagation()` 구현

### [데이터]
- [ ] L3 데이터 `type` 필드: `"screen" | "backend" | "lifecycle" | "mixed"` 중 하나
- [ ] `ProcessViewer.tsx` `PROCESS_SLIDES`에 등록 완료

### [색상 제한]
- [ ] 플로우차트 색상이 `LpStandardLegend` 정의 색상만 사용
  - 허용: `#555`, `#fff`, `#f0f0f0`, `#374151`, `#9ca3af`, `#d97706`, `#226bef`, `#111`
  - 활성 노드: 그룹 ACCENT 색만 추가 허용
- [ ] rowSpan 셀 `borderBottom`: `isLastGroup` 단독 조건 (isLastItem 조합 금지)

### [SVG 피드백 루프] (해당 슬라이드에 반려 화살표 있을 시)
- [ ] SVG `left: NW` (노드 너비 전체) — 노드와 겹침 없음
- [ ] y좌표 직접 계산 (`NH/2`, `NH + AH + NH/2`) — 퍼센트 추정 없음
- [ ] 색상 `#9ca3af` 단독 사용 (빨강/주황 등 강조색 없음)
- [ ] `<text>` 요소 `dominantBaseline="central"` 속성 존재
- [ ] 레이블 rect x: `SIDE - LW/2`, text `textAnchor="middle"` + `x={SIDE}`

## 출력 형식

```
✅ 통과: 14/16
❌ 실패 항목:
  - rowSpan borderBottom: isLastGroup && isLastItem 패턴 발견 (line 243)
  - 플로우차트 색상: #ef4444 사용 발견 (line 187)

수정 제안:
  [line 243] isLastGroup && isLastItem → isLastGroup
  [line 187] #ef4444 → 해당 그룹 ACCENT 색 또는 #9ca3af
```
