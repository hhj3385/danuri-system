import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_01_Cover() {
  return (
    <PresPlaceholderSlide
      num={1}
      title="표지"
      subtitle="DANURI ITSM 구현 계획"
      accent="#226bef"
      category="DANURI ITSM"
      description="DANURI ITSM 서비스 소개 및 전체 구현 계획 개요"
      sections={['서비스 소개', '핵심 기능 요약', '구현 범위', '추진 일정']}
    />
  );
}
