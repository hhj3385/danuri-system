import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_04_AdminMenu() {
  return (
    <PresPlaceholderSlide
      num={4}
      title="메뉴 구조도"
      subtitle="관리자 시스템 메뉴구조도"
      accent="#1d4ed8"
      category="시스템 구조"
      description="관리자 시스템의 전체 메뉴 계층 구조 및 접근 권한별 노출 정책"
      sections={['1depth 메뉴 목록', '2depth 세부 메뉴', '권한별 노출 기준', '메뉴 관리 정책']}
    />
  );
}
