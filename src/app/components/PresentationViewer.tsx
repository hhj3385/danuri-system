import Cover from "../../imports/발표자료표지";
import Sla from "../../imports/발표자료Sla관리상세구조";
import AdminFlow from "../../imports/발표자료관리자전체화면흐름도";
import AdminMenu from "../../imports/발표자료관리자시스템메뉴구조도";
import Solution from "../../imports/발표자료해결방안및대응전략";
import Security from "../../imports/발표자료보안및운영이슈";
import Benefits from "../../imports/발표자료기대효과및핵심강점";
import Auth from "../../imports/발표자료권한관리체계";
import Chatbot from "../../imports/발표자료위젯기반챗봇시스템구조";
import AI from "../../imports/발표자료Ai기술스택";
import Support from "../../imports/발표자료지원요청사항";
import Roadmap from "../../imports/발표자료구현우선순위로드맵";
import SystemSettings from "../../imports/발표자료시스템설정상세구조";
import Statistics from "../../imports/발표자료통계리포트상세구조";
import Knowledge from "../../imports/발표자료지식베이스관리상세구조";
import Mail from "../../imports/발표자료메일관리상세구조";
import FileSlide from "../../imports/발표자료파일관리상세구조";
import MyPage from "../../imports/발표자료마이페이지상세구조";

export const PRES_SLIDE_INFO = [
  { title: "표지",      subtitle: "DANURI ITSM 구현 계획",          Component: Cover },
  { title: "SLA 관리",  subtitle: "SLA 관리 상세 구조",              Component: Sla },
  { title: "화면 흐름도", subtitle: "관리자 전체 화면 흐름도",         Component: AdminFlow },
  { title: "메뉴 구조도", subtitle: "관리자 시스템 메뉴구조도",         Component: AdminMenu },
  { title: "해결방안",  subtitle: "해결방안 및 대응 전략",             Component: Solution },
  { title: "보안 이슈",  subtitle: "보안 및 운영 이슈",               Component: Security },
  { title: "기대효과",  subtitle: "기대효과 및 핵심 강점",             Component: Benefits },
  { title: "권한 관리",  subtitle: "권한 관리 체계",                  Component: Auth },
  { title: "챗봇 구조",  subtitle: "위젯 기반 챗봇 시스템 구조",        Component: Chatbot },
  { title: "AI 기술",   subtitle: "AI 기반 개발 스택",               Component: AI },
  { title: "지원 요청",  subtitle: "지원 요청사항",                   Component: Support },
  { title: "로드맵",    subtitle: "구현 우선순위 로드맵",              Component: Roadmap },
  { title: "시스템 설정", subtitle: "시스템 설정 상세 구조",            Component: SystemSettings },
  { title: "통계/리포트", subtitle: "통계/리포트 상세 구조",            Component: Statistics },
  { title: "지식베이스",  subtitle: "지식베이스 관리 상세 구조",         Component: Knowledge },
  { title: "메일 관리",  subtitle: "메일 관리 상세 구조",              Component: Mail },
  { title: "파일 관리",  subtitle: "파일 관리 상세 구조",              Component: FileSlide },
  { title: "마이페이지", subtitle: "마이페이지 상세 구조",              Component: MyPage },
];

export const PRES_TOTAL = PRES_SLIDE_INFO.length;

interface Props {
  slideIndex: number;
}

export function PresentationViewer({ slideIndex }: Props) {
  const slide = PRES_SLIDE_INFO[Math.min(slideIndex, PRES_TOTAL - 1)];
  if (!slide) return null;
  const { Component } = slide;
  return (
    <div className="size-full">
      <Component />
    </div>
  );
}
