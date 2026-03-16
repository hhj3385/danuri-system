import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_08_Auth() {
  return (
    <PresPlaceholderSlide
      num={8}
      title="권한 관리"
      subtitle="권한 관리 체계"
      accent="#7c3aed"
      category="접근 제어"
      description="역할 기반 접근 제어(RBAC) 구조 및 권한 등급별 기능 접근 범위 정의"
      sections={['역할 정의 (RBAC)', '권한 등급 체계', '메뉴/기능별 접근 범위', '권한 변경 프로세스']}
    />
  );
}
