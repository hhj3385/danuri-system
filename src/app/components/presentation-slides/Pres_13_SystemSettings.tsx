import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_13_SystemSettings() {
  return (
    <PresPlaceholderSlide
      num={13}
      title="시스템 설정"
      subtitle="시스템 설정 상세 구조"
      accent="#374151"
      category="기능 상세"
      description="관리자가 제어할 수 있는 시스템 전반 설정 항목 구조 및 설정 값의 적용 범위"
      sections={['일반 설정', '알림 설정', '연동 설정', '보안 설정']}
    />
  );
}
