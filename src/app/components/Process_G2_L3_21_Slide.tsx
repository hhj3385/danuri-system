// Process_G2_L3_21_Slide.tsx
// 2.1. 프로젝트 초기 설정 상세 — 신규 생성 → 기본 설정 → 시스템 등록

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#1d4ed8";

const NODES: L3Node[] = [
  {
    id: "2.1.1",
    title: "신규 프로젝트 생성",
    actor: "최고 관리자/사내 임직원",
    type: "screen",
    trigger: "신규 프로젝트 개설 필요 시",
    action: "신규 프로젝트(워크스페이스) 생성 및 프로젝트 오너 지정.",
    branches: [
      { condition: "생성 완료", nextId: "2.1.2", nextLabel: "프로젝트 기본 설정" },
    ],
  },
  {
    id: "2.1.2",
    title: "프로젝트 기본 설정",
    actor: "프로젝트 오너",
    type: "screen",
    trigger: "프로젝트 생성 직후",
    action: "프로젝트명·설명·기간·고객사 매핑 등 기본 메타데이터 설정.",
    branches: [
      { condition: "설정 완료", nextId: "2.1.3", nextLabel: "프로젝트 등록" },
    ],
  },
  {
    id: "2.1.3",
    title: "프로젝트 등록",
    actor: "시스템 자동",
    type: "backend",
    trigger: "기본 설정 저장 완료 후 자동 실행",
    action: "프로젝트 생성 완료 후 시스템 DB에 등록하고 프로젝트 고유 ID를 자동 발번.",
    branches: [
      { condition: "등록 완료", nextId: "2.2", nextLabel: "프로젝트 환경 설정", isExit: true },
    ],
    note: "발번된 프로젝트 ID는 이후 모든 티켓·변경 이력의 기준 식별자로 사용됩니다.",
  },
];

export default function Process_G2_L3_21_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="2"
      l2Num="2.1"
      l2Title="프로젝트 초기 설정"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="2. 프로젝트 관리"
      slideTitle="2.1. 프로젝트 초기 설정 상세"
      slideSubtitle="— 신규 생성 · 기본 설정 · 시스템 자동 등록"
      caption="신규 프로젝트 생성 후 기본 메타데이터를 입력하면 시스템이 고유 ID를 자동 발번합니다. 발번된 ID는 이후 모든 티켓·변경 이력의 기준 식별자로 사용됩니다."
      leftSubject="최고 관리자/사내 임직원 (프로젝트 오너) / 시스템"
      leftScreen="프로젝트 생성 마법사 / 기본 설정 폼 / 시스템 등록 확인"
      leftDescription="최고 관리자 또는 임직원이 신규 프로젝트를 생성하고 프로젝트 오너를 지정합니다. 오너는 프로젝트명·설명·기간·고객사 매핑 등 기본 메타데이터를 설정합니다. 설정 저장 완료 시 시스템이 자동으로 DB에 등록하고 고유 ID를 발번합니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="프로젝트 생성 시작"
      flowStartSub="2.1 프로젝트 초기 설정"
      flowEndLabel="등록 완료 → 2.2 환경 설정"
      onBack={onBack}
    />
  );
}
