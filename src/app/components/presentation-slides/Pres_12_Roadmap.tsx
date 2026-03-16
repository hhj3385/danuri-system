import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_12_Roadmap() {
  return (
    <PresPlaceholderSlide
      num={12}
      title="로드맵"
      subtitle="구현 우선순위 로드맵"
      accent="#226bef"
      category="일정"
      description="기능별 구현 우선순위와 릴리즈 단계별 일정 계획 및 마일스톤 정의"
      sections={['Phase 1 — 핵심 기능', 'Phase 2 — 확장 기능', 'Phase 3 — 고도화', '마일스톤 기준']}
    />
  );
}
