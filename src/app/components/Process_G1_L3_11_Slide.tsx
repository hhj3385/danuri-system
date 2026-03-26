// Process_G1_L3_11_Slide.tsx
// 1.1. 가입 및 로그인 상세 — 서비스 접속 → 로그인/가입 분기 → 승인 → 라우팅

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#7c3aed";

const NODES: L3Node[] = [
  {
    id: "1.1.1",
    title: "통합 로그인/회원가입 진입",
    actor: "전체 사용자",
    type: "screen",
    trigger: "서비스 접속 시",
    action: "기존 계정 여부에 따라 로그인 또는 회원가입 경로로 분기.",
    branches: [
      { condition: "기존 계정 보유", nextId: "1.1.2a", nextLabel: "로그인 인증" },
      { condition: "신규 계정 필요", nextId: "1.1.2b", nextLabel: "회원가입 정보 입력" },
    ],
  },
  {
    id: "1.1.2a",
    title: "로그인 인증",
    actor: "전체 사용자",
    type: "screen",
    parallelGroup: "auth",
    trigger: "기존 계정 로그인 선택 시",
    action: "이메일 또는 소셜 로그인으로 인증. 성공 시 계정 등급 확인 후 대시보드 자동 라우팅.",
    branches: [
      { condition: "인증 성공", nextId: "1.1.5a/5b", nextLabel: "대시보드 라우팅", isExit: true },
      { condition: "인증 실패", nextId: "1.1.2a", nextLabel: "재시도 (3회 초과 시 잠금)", isExit: true },
    ],
  },
  {
    id: "1.1.2b",
    title: "회원가입 정보 입력",
    actor: "전체 사용자",
    type: "screen",
    parallelGroup: "auth",
    trigger: "신규 계정 회원가입 선택 시",
    action: "이메일·이름·소속·역할 입력 후 관리자 검토 요청 제출.",
    branches: [
      { condition: "정보 제출 완료", nextId: "1.1.3", nextLabel: "가입 요청 접수 및 대기" },
    ],
  },
  {
    id: "1.1.3",
    title: "가입 요청 접수 및 대기",
    actor: "시스템 자동",
    type: "backend",
    trigger: "신규 가입 정보 제출 완료 시",
    action: "가입 요청을 DB에 저장하고 상태를 Pending으로 설정. 관리자에게 검토 알림 자동 발송.",
    branches: [
      { condition: "관리자 검토 요청 완료", nextId: "1.1.4", nextLabel: "가입 승인 및 권한 매핑" },
    ],
  },
  {
    id: "1.1.4",
    title: "가입 승인 및 권한 매핑",
    actor: "최고 관리자(System) / PM",
    type: "screen",
    trigger: "가입 요청 대기열 검토 시",
    action: "신규 가입 요청 내용 검토 후 승인 또는 반려. 승인 시 계정 등급과 시스템 접근 권한을 매핑.",
    branches: [
      { condition: "승인", nextId: "1.1.5", nextLabel: "대시보드 라우팅" },
      { condition: "반려", nextId: "종료", nextLabel: "가입 불가 알림 발송", isExit: true },
    ],
  },
  {
    id: "1.1.5a",
    title: "관리자 대시보드 라우팅",
    actor: "시스템 자동",
    type: "backend",
    parallelGroup: "routing",
    trigger: "내부 임직원 계정으로 승인 또는 로그인 완료 시",
    action: "관리자 통합 대시보드로 자동 이동. 전사 설정·사용자 관리·전체 프로젝트 데이터 접근.",
    branches: [
      { condition: "라우팅 완료", nextId: "대시보드", nextLabel: "관리자 대시보드 진입", isExit: true },
    ],
  },
  {
    id: "1.1.5b",
    title: "고객사 대시보드 라우팅",
    actor: "시스템 자동",
    type: "backend",
    parallelGroup: "routing",
    trigger: "고객사 계정으로 승인 또는 로그인 완료 시",
    action: "격리된 고객사 전용 대시보드로 자동 이동. 소속 프로젝트 데이터만 접근 가능.",
    branches: [
      { condition: "라우팅 완료", nextId: "대시보드", nextLabel: "고객사 대시보드 진입", isExit: true },
    ],
  },
];

export default function Process_G1_L3_11_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="1"
      l2Num="1.1"
      l2Title="가입 및 로그인"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="1. 사용자 관리"
      slideTitle="1.1. 가입 및 로그인 상세"
      slideSubtitle="— 서비스 접속 → 인증 분기 → 승인 → 대시보드 라우팅"
      caption="서비스 접속 시 기존 계정 여부로 로그인·회원가입이 분기됩니다. 신규 가입은 관리자 승인 후 권한이 매핑됩니다. 로그인 성공 또는 가입 승인 후 계정 등급에 따라 대시보드로 자동 라우팅됩니다."
      leftSubject="전체 사용자 / 최고 관리자(System) / PM / 시스템"
      leftScreen="통합 로그인 화면 / 회원가입 입력 폼 / 관리자 가입 승인 화면 / 관리자·고객사 대시보드"
      leftDescription="서비스 접속 시 기존 계정 여부로 로그인 또는 회원가입으로 분기됩니다. 로그인은 이메일·소셜 인증을 지원하며 성공 시 즉시 대시보드로 이동합니다. 신규 가입은 관리자 검토 후 승인되며, 승인 즉시 계정 등급에 따른 대시보드로 라우팅됩니다."
      leftVersion="v2.0 - 2026.03.19"
      flowStartLabel="서비스 접속"
      flowStartSub="로그인 / 회원가입 분기"
      flowEndLabel="대시보드 진입 완료"
      onBack={onBack}
    />
  );
}
