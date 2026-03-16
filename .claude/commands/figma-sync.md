# /figma-sync — Figma → 슬라이드 코드 변환

Figma 디자인을 기준으로 슬라이드 코드를 작성하거나 기존 코드와 비교 검증한다.
Figma Dev Mode MCP + Chrome DevTools MCP가 연결된 환경에서 최대 효과.

## 사용법
```
/figma-sync [슬라이드번호]
예: /figma-sync 3.4
```

## 실행 절차

### Phase 1 — Figma 분석
Figma Dev Mode MCP가 연결된 경우:
1. 대상 슬라이드 프레임을 Figma에서 선택
2. 컴포넌트 구조, 색상 토큰, 레이아웃 수치 추출
3. `PROCESS_RULES.md` 기준과 대조:
   - 색상이 허용 팔레트 내에 있는가
   - 폰트가 `FP / FN / FM` 체계에 맞는가
   - 레이아웃이 3-Column 구조를 따르는가

Figma MCP 미연결 시: 사용자에게 해당 프레임 스크린샷 또는 수치 입력 요청.

### Phase 2 — 코드 작성 / 업데이트
1. Figma 수치를 스케일 함수로 변환:
   - 전체 기준: `px(n)` (S = 2.65)
   - 좌측 패널: `lp(n)` (LP = S × 0.78)
   - 우측 패널: `rp(n)` (RP = S × 0.612)
   - 센터 패널: `cp(n)` (S × 0.60)
2. `new-slide` 스킬의 체크리스트에 따라 컴포넌트 구성
3. L3 노드 데이터를 `RpItem[]` 형식으로 구조화

### Phase 3 — 렌더링 검증
Chrome DevTools MCP가 연결된 경우:
1. `npm run dev` 개발 서버에서 해당 슬라이드 열기
2. 스크린샷 캡처 → Figma 원본과 시각적 비교
3. 불일치 항목 목록화:
   - 색상 차이
   - 정렬/간격 오차 (허용 오차: ±2px)
   - 폰트 크기/굵기 차이

Chrome DevTools MCP 미연결 시: 사용자에게 브라우저 스크린샷 요청.

### Phase 4 — 최종 검증
`/slide-review` 스킬 자동 실행 → 16개 체크리스트 통과 확인.

## 출력 형식

```
[Phase 1] Figma 분석 완료
  - 색상: 5/5 허용 팔레트 일치
  - 폰트: FP(제목), FN(본문), FM(번호) 확인

[Phase 2] 코드 작성: Process34Slide.tsx
  - L3 노드: 4개 (screen×2, backend×1, lifecycle×1)

[Phase 3] 렌더링 검증
  - 불일치: 헤더 breadcrumb 간격 +3px 오차 → 수정 적용

[Phase 4] 체크리스트: 16/16 통과 ✅
```
