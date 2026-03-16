import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_17_File() {
  return (
    <PresPlaceholderSlide
      num={17}
      title="파일 관리"
      subtitle="파일 관리 상세 구조"
      accent="#374151"
      category="파일 관리"
      description="티켓·변경요청 등에 첨부된 파일의 업로드, 저장, 접근 제어 및 만료 처리 구조"
      sections={['파일 업로드 정책', '저장소 구조', '접근 권한 제어', '만료/삭제 정책']}
    />
  );
}
