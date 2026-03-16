import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_16_Mail() {
  return (
    <PresPlaceholderSlide
      num={16}
      title="메일 관리"
      subtitle="메일 관리 상세 구조"
      accent="#374151"
      category="커뮤니케이션"
      description="시스템 알림 이메일 템플릿 관리, 발송 이력 조회 및 수신자 그룹 설정 구조"
      sections={['메일 템플릿 관리', '발송 트리거 설정', '수신자 그룹 관리', '발송 이력 조회']}
    />
  );
}
