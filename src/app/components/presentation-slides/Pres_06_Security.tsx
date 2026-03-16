import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_06_Security() {
  return (
    <PresPlaceholderSlide
      num={6}
      title="보안 이슈"
      subtitle="보안 및 운영 이슈"
      accent="#b45309"
      category="보안"
      description="시스템 운영 중 발생 가능한 보안 위협 및 운영 이슈 목록과 대응 방안"
      sections={['보안 위협 분류', '접근 제어 정책', '데이터 암호화', '운영 이슈 대응']}
    />
  );
}
