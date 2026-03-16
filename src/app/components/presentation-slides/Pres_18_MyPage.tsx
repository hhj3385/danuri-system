import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_18_MyPage() {
  return (
    <PresPlaceholderSlide
      num={18}
      title="마이페이지"
      subtitle="마이페이지 상세 구조"
      accent="#7c3aed"
      category="사용자"
      description="사용자 개인 정보, 알림 설정, 담당 티켓 현황 등 마이페이지 구성 요소 상세"
      sections={['프로필 관리', '알림 설정', '담당 티켓 현황', '접속 이력']}
    />
  );
}
