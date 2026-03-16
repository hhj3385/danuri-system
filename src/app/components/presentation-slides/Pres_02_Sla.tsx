import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_02_Sla() {
  return (
    <PresPlaceholderSlide
      num={2}
      title="SLA 관리"
      subtitle="SLA 관리 상세 구조"
      accent="#0f766e"
      category="운영 관리"
      description="서비스 수준 협약(SLA) 정의, 측정 지표, 위반 알림 및 대응 체계"
      sections={['SLA 정의 및 항목', '측정 지표 구성', '위반 감지 및 알림', '리포트 생성']}
    />
  );
}
