import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_15_Knowledge() {
  return (
    <PresPlaceholderSlide
      num={15}
      title="지식베이스"
      subtitle="지식베이스 관리 상세 구조"
      accent="#0f766e"
      category="지식 관리"
      description="FAQ, 매뉴얼, 해결책 등 지식 콘텐츠의 작성·분류·검색·활용 구조"
      sections={['카테고리 분류 체계', '콘텐츠 작성/편집', '검색 및 추천', '챗봇 연동']}
    />
  );
}
