# DANURI 상세 기획서 — 프로젝트 가이드라인

## 작업 흐름

이 프로젝트의 작업 순서는 다음과 같습니다:

1. **브레인스토밍** — 슬라이드 구조·콘텐츠 초안을 자연어로 논의
2. **양식 작성** — `PROCESS_SLIDE_TEMPLATE.md`를 기반으로 슬라이드 입력 정보 정리
3. **구현** — 입력 양식 → `Process_{그룹}_{슬라이드}_Slide.tsx` 파일 생성 및 `PROCESS_SLIDES` 등록
4. **검증** — `PROCESS_RULES.md` §16 체크리스트 확인

---

## 문서 파일 단일 출처 원칙

| 문서 | 역할 |
|------|------|
| `CLAUDE.md` | Claude 작업 시 즉시 참조하는 최소 규칙 요약 + 포인터 |
| `PROCESS_RULES.md` | **단일 출처** — 모든 설계·코딩 규칙의 원본 |
| `PROCESS_SLIDE_TEMPLATE.md` | 새 슬라이드 입력 양식 |

두 파일에 같은 내용이 있을 경우 `PROCESS_RULES.md`가 항상 우선합니다.

---

## 코드 스타일

- 절대 위치(`position: absolute`) 기반 레이아웃 — Figma 캔버스 크기(2353×1508)를 기준으로 작성
- 스케일 함수(`px`, `lp`, `rp`, `cp`) 외 하드코딩 px 값 사용 금지
- 범례 외 색상 절대 사용 금지 (상세 → `PROCESS_RULES.md` §18)
- 파일 1개 = 슬라이드 1개 원칙 유지

---

## 파일 네이밍 규칙

| 유형 | 패턴 | 예시 |
|------|------|------|
| 프로세스 슬라이드 | `Process_{그룹}_{슬라이드}_Slide.tsx` | `Process_3_2_Slide.tsx` |
| 공유 컴포넌트 | `Process{역할}.tsx` | `ProcessLeftPanel.tsx` |
| 핵심 파일 문서 | `{파일명}.doc.md` | `ProcessViewer.tsx.doc.md` |

구버전 패턴(`Process22Slide.tsx`)은 `_deprecated/` 폴더로 이동됨.

---

## 신규 슬라이드 추가 시 필수 확인

- `PROCESS_RULES.md` §16 체크리스트 전항목 통과 필수
- `PROCESS_SLIDES` 배열 등록 순서 = 뷰어 표시 순서
- 그룹 색상 `tabAccentColor`는 `PROCESS_RULES.md` §8 기준 (임의 색상 금지)
