import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_10_AI() {
  return (
    <PresPlaceholderSlide
      num={10}
      title="AI 기술"
      subtitle="AI 기반 개발 스택"
      accent="#0369a1"
      category="기술 스택"
      description="DANURI ITSM에 적용되는 AI/ML 기술 스택 및 각 기술의 역할과 통합 방식"
      sections={['AI 기술 스택 개요', 'LLM/NLP 적용 영역', '추천/자동화 기능', '기술 통합 아키텍처']}
    />
  );
}
