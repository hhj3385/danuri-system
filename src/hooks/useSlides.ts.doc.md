---
file: src/hooks/useSlides.ts
created: 2026-03-16
updated: 2026-03-16
---

## 목적
`/api/slides` 엔드포인트에서 슬라이드 메타데이터를 가져오는 React 훅.
API 서버(포트 3001)가 실행 중이지 않으면 `error` 상태로 전환되며,
컴포넌트에서 fallback 처리를 담당한다.

## 반환값
| 키 | 타입 | 설명 |
|----|------|------|
| `slides` | `SlideRecord[]` | 슬라이드 메타데이터 배열 |
| `loading` | boolean | 로딩 중 여부 |
| `error` | string \| null | 오류 메시지 (API 오프라인 등) |

## SlideRecord 인터페이스
```ts
interface SlideRecord {
  id, section, num, title, subtitle,
  accent, category, description,
  sections: string[],  // sections_json 파싱된 배열
  status: 'draft' | 'in-progress' | 'ready',
  version, file_path, updated_at
}
```

## 사용 예시
```ts
const { slides, loading, error } = useSlides('presentation');
// API 오프라인 시 error가 설정됨 → 컴포넌트에서 fallback 사용
const source = !loading && slides.length > 0 ? slides : FALLBACK;
```

## 변경 이력
| 날짜 | 변경 내용 |
|------|-----------|
| 2026-03-16 | 최초 생성 |
