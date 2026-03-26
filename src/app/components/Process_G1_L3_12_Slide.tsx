// Process_G1_L3_12_Slide.tsx
// 1.2. 권한 및 승인 관리 상세 — 관리자 계정 등록·고객사 등록·권한 설정·대기열 관리

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#7c3aed";

const NODES: L3Node[] = [
  {
    id: "1.2.1",
    title: "관리자 계정 일괄 등록",
    actor: "최고 관리자(System)",
    type: "screen",
    trigger: "임직원 계정 대량 생성 필요 시",
    action: "CSV 또는 엑셀 파일 업로드로 사내 임직원 계정을 일괄 생성하고 초기 권한을 부여.",
    branches: [
      { condition: "등록 완료", nextId: "1.2.2", nextLabel: "고객사 등록" },
    ],
  },
  {
    id: "1.2.2",
    title: "고객사 등록",
    actor: "최고 관리자(System)",
    type: "screen",
    trigger: "신규 B2B 고객사 온보딩 시",
    action: "신규 고객사 조직을 등록하고 데이터가 격리된 테넌트를 생성. 고객사 계정의 프로젝트 접근 범위를 설정.",
    branches: [
      { condition: "등록 완료", nextId: "1.2.3", nextLabel: "사용자 통계 조회" },
    ],
  },
  {
    id: "1.2.3",
    title: "사용자 통계 조회",
    actor: "최고 관리자(System) / PM",
    type: "screen",
    trigger: "현황 파악 필요 시 (비정기)",
    action: "전체 사용자 현황을 등급별·고객사별·활성/비활성 분포 대시보드로 조회.",
    branches: [
      { condition: "조회 완료", nextId: "1.2.4", nextLabel: "시스템 권한 설정" },
    ],
  },
  {
    id: "1.2.4",
    title: "시스템 권한 설정",
    actor: "최고 관리자(System)",
    type: "screen",
    trigger: "권한 체계 변경 필요 시",
    action: "최고 관리자·임직원·고객사·일반 등 계정 등급별 시스템 접근 권한을 글로벌 설정.",
    branches: [
      { condition: "설정 완료", nextId: "1.2.5", nextLabel: "가입 요청 대기열 관리" },
    ],
  },
  {
    id: "1.2.5",
    title: "가입 요청 대기열 관리",
    actor: "최고 관리자(System) / PM",
    type: "screen",
    trigger: "가입 요청 Pending 항목 발생 시",
    action: "Pending 상태 가입 요청 목록을 검토하고 승인·반려 또는 일괄 권한 매핑 처리.",
    branches: [
      { condition: "처리 완료", nextId: "시스템 반영", nextLabel: "계정 활성화 및 알림 발송", isExit: true },
    ],
    note: "반려 시 사유를 포함한 알림이 신청자에게 자동 발송됩니다.",
  },
];

export default function Process_G1_L3_12_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="1"
      l2Num="1.2"
      l2Title="권한 및 승인 관리"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="1. 사용자 관리"
      slideTitle="1.2. 권한 및 승인 관리 상세"
      slideSubtitle="— 계정 일괄 등록 · 고객사 온보딩 · 권한 설정 · 가입 대기열"
      caption="관리자는 임직원 계정 일괄 등록, 고객사 조직 등록, 글로벌 권한 설정, 가입 요청 대기열 관리를 독립적으로 수행합니다. 사용자 통계 대시보드로 전체 현황을 수시로 확인할 수 있습니다."
      leftSubject="최고 관리자(System) / PM"
      leftScreen="관리자 계정 일괄 등록 화면 / 고객사 등록 폼 / 사용자 통계 대시보드 / 시스템 권한 설정 / 가입 요청 대기열"
      leftDescription="관리자는 CSV/엑셀로 임직원 계정을 일괄 등록하고, 신규 B2B 고객사를 격리 테넌트로 온보딩합니다. 계정 등급별 글로벌 권한을 설정하고, 가입 요청 대기열을 검토·승인·반려 처리합니다. 전체 사용자 현황은 통계 대시보드에서 실시간 조회 가능합니다."
      leftVersion="v2.0 - 2026.03.19"
      flowStartLabel="관리자 계정 관리 진입"
      flowStartSub="1.2 권한 및 승인 관리"
      flowEndLabel="계정 관리 완료"
      onBack={onBack}
    />
  );
}
