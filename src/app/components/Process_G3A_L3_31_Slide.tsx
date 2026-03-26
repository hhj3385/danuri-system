// Process_G3A_L3_31_Slide.tsx
// 3.1. 대시보드 및 요청 조회 상세 — 역할별 5-way 분기 + 실시간 SLA 집계

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#0f766e";

const NODES: L3Node[] = [
  {
    id: "3.1.1a",
    title: "[총괄 관리자] 통합 대시보드 조회",
    actor: "총괄 관리자",
    type: "screen",
    parallelGroup: "dashboard",
    trigger: "총괄 관리자 계정 접속 시",
    action: "전체 프로젝트 티켓 현황·SLA 달성률·처리 지연 건 모니터링.",
    branches: [
      { condition: "조회 완료", nextId: "3.1.3", nextLabel: "SLA 현황 집계" },
    ],
  },
  {
    id: "3.1.1b",
    title: "[처리 담당자] 담당 티켓 워크스페이스 조회",
    actor: "처리 담당자",
    type: "screen",
    parallelGroup: "dashboard",
    trigger: "처리 담당자 계정 접속 시",
    action: "본인 배정 티켓 목록·우선순위별 정렬·처리 기한 확인.",
    branches: [
      { condition: "조회 완료", nextId: "3.1.3", nextLabel: "SLA 현황 집계" },
    ],
  },
  {
    id: "3.1.1c",
    title: "[프로젝트 오너] KPI 대시보드 조회",
    actor: "프로젝트 오너",
    type: "screen",
    parallelGroup: "dashboard",
    trigger: "프로젝트 오너 계정 접속 시",
    action: "해당 프로젝트의 처리율·평균 해결 시간·카테고리별 분포 조회.",
    branches: [
      { condition: "조회 완료", nextId: "3.1.3", nextLabel: "SLA 현황 집계" },
    ],
  },
  {
    id: "3.1.1d",
    title: "고객사 전용 대시보드 조회",
    actor: "고객사 계정",
    type: "screen",
    trigger: "고객사 계정 접속 시 (격리된 뷰)",
    action: "소속 고객사 프로젝트의 티켓 현황 및 SLA 모니터링. 타사 데이터 격리 보장.",
    branches: [
      { condition: "조회 완료", nextId: "3.1.3", nextLabel: "SLA 현황 집계" },
    ],
  },
  {
    id: "3.1.3",
    title: "실시간 SLA 현황 집계",
    actor: "시스템 자동",
    type: "backend",
    trigger: "대시보드 조회 시 자동 실행 (모든 역할 공통)",
    action: "프로젝트별 SLA 임계치 자동 산출 및 위반 임박 건 플래그 처리.",
    branches: [
      { condition: "집계 완료", nextId: "3.2", nextLabel: "SR 등록", isExit: true },
    ],
    note: "요청자(일반 계정)는 내 요청 내역(SR) 추적 뷰에서 본인 등록 SR의 처리 상태·담당자·진행률을 실시간 조회합니다.",
  },
];

export default function Process_G3A_L3_31_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="3"
      l2Num="3.1"
      l2Title="대시보드 및 요청 조회"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="3. 인시던트/요청(SR) 관리"
      slideTitle="3.1. 대시보드 및 요청 조회 상세"
      slideSubtitle="— 역할별 맞춤 대시보드 · 실시간 SLA 현황 집계"
      caption="접속한 계정 역할에 따라 총괄 관리자·처리 담당자·프로젝트 오너·고객사 전용 대시보드가 각각 렌더링됩니다. 모든 뷰에서 실시간 SLA 현황이 자동 집계되며 위반 임박 건이 플래그 처리됩니다."
      leftSubject="총괄 관리자 / 처리 담당자 / 프로젝트 오너 / 고객사 계정 / 시스템"
      leftScreen="관리자 통합 대시보드 / 담당 티켓 워크스페이스 / KPI 대시보드 / 고객사 격리 대시보드 / 내 요청 목록 뷰"
      leftDescription="총괄 관리자는 전체 프로젝트 현황·SLA·지연 건을 한눈에 모니터링합니다. 처리 담당자는 본인 배정 티켓을 우선순위별로 관리하고, 프로젝트 오너는 KPI를 조회합니다. 고객사는 소속 프로젝트만 접근 가능한 격리된 대시보드에서 확인합니다. 요청자는 본인 SR의 처리 진행 상태를 추적합니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="시스템 접속"
      flowStartSub="3.1 대시보드 및 요청 조회"
      flowEndLabel="조회 완료 → 3.2 SR 등록"
      onBack={onBack}
    />
  );
}
