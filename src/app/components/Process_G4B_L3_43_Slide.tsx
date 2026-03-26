// Process_G4B_L3_43_Slide.tsx
// 4.3. 변경 작업 수행 상세 — 실제 작업 실행 · Append-only 기록 · 이력 스냅샷

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#b45309";

const NODES: L3Node[] = [
  {
    id: "4.3.1",
    title: "[처리 담당자] 실제 변경 작업 실행 및 형상 이관",
    actor: "처리 담당자",
    type: "screen",
    trigger: "4.2 CAB/ECAB 승인 완료 후",
    action: "승인된 계획대로 실제 시스템 변경 작업 수행 및 형상 배포.",
    branches: [
      { condition: "작업 완료", nextId: "4.3.2", nextLabel: "작업 과정 기록" },
    ],
  },
  {
    id: "4.3.2",
    title: "[처리 담당자] 작업 과정 Append-only 수동 기록",
    actor: "처리 담당자",
    type: "screen",
    trigger: "작업 단계 완료 시 수동 기록",
    action: "작업 단계별 진행 상황·이슈·우회 사항 수동 기록. 수정/삭제 불가, 데이터 불변성 원칙.",
    branches: [
      { condition: "기록 완료", nextId: "4.3.3", nextLabel: "상태값 전환 및 스냅샷" },
    ],
  },
  {
    id: "4.3.3",
    title: "상태값 전환 및 이력 시스템 스냅샷 저장",
    actor: "시스템 자동",
    type: "backend",
    trigger: "기록 완료 후 자동 실행",
    action: "상태값 'In Progress' → 'Implemented' 전환 + 작업 이력 DB 스냅샷 저장.",
    branches: [
      { condition: "스냅샷 완료", nextId: "4.4", nextLabel: "테스트 및 검증", isExit: true },
    ],
    note: "Append-only 원칙: 작업 이력은 누적만 가능하며 수정·삭제할 수 없습니다. 감사 추적 및 분쟁 대비 목적입니다.",
  },
];

export default function Process_G4B_L3_43_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="4"
      l2Num="4.3"
      l2Title="변경 작업 수행"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="4. 변경 관리"
      slideTitle="4.3. 변경 작업 수행 상세"
      slideSubtitle="— 실제 작업 실행 · Append-only 기록 · 상태값 전환"
      caption="승인된 계획에 따라 실제 변경 작업을 수행하고 단계별 진행 상황을 Append-only로 기록합니다. 작업 완료 시 시스템이 상태값을 Implemented로 전환하고 이력 스냅샷을 저장합니다."
      leftSubject="처리 담당자 / 시스템"
      leftScreen="티켓 상세 처리 화면 / 작업 과정 기록 폼 / 이력 스냅샷 뷰"
      leftDescription="처리 담당자는 승인된 계획대로 실제 시스템 변경 작업을 수행하고 형상을 배포합니다. 작업 단계별로 진행 상황·이슈·우회 사항을 수동으로 기록하며, 이 기록은 수정·삭제가 불가합니다. 완료 후 시스템이 상태값을 Implemented로 전환하고 전체 이력을 DB에 스냅샷으로 저장합니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="4.2 승인 완료"
      flowStartSub="4.3 변경 작업 수행"
      flowEndLabel="작업 완료 → 4.4 테스트 및 검증"
      onBack={onBack}
    />
  );
}
