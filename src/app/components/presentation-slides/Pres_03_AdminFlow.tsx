import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_03_AdminFlow() {
  return (
    <PresPlaceholderSlide
      num={3}
      title="화면 흐름도"
      subtitle="관리자 전체 화면 흐름도"
      accent="#1d4ed8"
      category="시스템 구조"
      description="관리자 포털의 전체 화면 간 이동 흐름 및 주요 기능 진입점 구조"
      sections={['로그인/인증 흐름', '대시보드 진입', '기능별 화면 전환', '설정 및 관리']}
    />
  );
}
