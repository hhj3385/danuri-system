import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_05_Solution() {
  return (
    <PresPlaceholderSlide
      num={5}
      title="해결방안"
      subtitle="해결방안 및 대응 전략"
      accent="#7c3aed"
      category="전략"
      description="기존 운영 이슈 해결을 위한 DANURI ITSM 도입 전략 및 구체적 대응 방안"
      sections={['현행 문제 분석', '해결 방향성', '핵심 대응 전략', '기대 효과']}
    />
  );
}
