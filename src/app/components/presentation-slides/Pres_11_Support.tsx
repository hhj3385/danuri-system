import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_11_Support() {
  return (
    <PresPlaceholderSlide
      num={11}
      title="지원 요청"
      subtitle="지원 요청사항"
      accent="#6b7280"
      category="운영"
      description="프로젝트 진행을 위해 필요한 내부/외부 지원 요청사항 및 협업 항목 정리"
      sections={['인프라 지원 요청', '인력 지원 요청', '외부 연동 협력', '의사결정 필요 항목']}
    />
  );
}
