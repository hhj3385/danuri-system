import { PresPlaceholderSlide } from './PresPlaceholderSlide';

export default function Pres_09_Chatbot() {
  return (
    <PresPlaceholderSlide
      num={9}
      title="챗봇 구조"
      subtitle="위젯 기반 챗봇 시스템 구조"
      accent="#0369a1"
      category="AI / 챗봇"
      description="웹 위젯 형태로 제공되는 AI 챗봇의 시스템 구조, 대화 흐름 및 백엔드 연동"
      sections={['챗봇 위젯 구조', '대화 흐름 설계', 'NLP/AI 연동', '관리자 설정 연동']}
    />
  );
}
