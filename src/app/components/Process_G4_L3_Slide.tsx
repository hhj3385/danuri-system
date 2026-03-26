// Process_G4_L3_Slide.tsx
// 4-L3. CAB/ECAB 승인 상세 (4.2)
// ProcessL3FlowSlide 베이스 컴포넌트로 마이그레이션

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#b45309";

const NODES: L3Node[] = [
  {
    id: "4.2.1a",
    title: "표준 변경 자동 승인",
    actor: "시스템 자동",
    type: "backend",
    trigger: "표준 변경 유형으로 분류된 경우 자동 실행",
    action: "사전 정의된 표준 변경 유형은 CAB 없이 시스템이 자동으로 승인 처리.",
    branches: [
      { condition: "자동 승인 완료", nextId: "4.2.2", nextLabel: "승인 결정 및 이력 저장" },
    ],
  },
  {
    id: "4.2.1b",
    title: "[승인권자] 일반 변경 CAB 승인",
    actor: "승인권자",
    type: "screen",
    parallelGroup: "approval",
    trigger: "일반 변경 유형으로 분류된 경우",
    action: "변경자문위원회(CAB) 심의를 거쳐 승인 / 조건부 승인 / 반려를 결정.",
    branches: [
      { condition: "승인·조건부 승인", nextId: "4.2.2", nextLabel: "승인 결정 및 이력 저장" },
      { condition: "반려", nextId: "loop-back", nextLabel: "4.1 변경 계획 수립으로 롤백", isExit: true },
    ],
  },
  {
    id: "4.2.1c",
    title: "[승인권자] 긴급 변경 ECAB 승인",
    actor: "승인권자",
    type: "screen",
    parallelGroup: "approval",
    trigger: "장애·긴급 복구 등 ECAB 대상으로 분류된 경우",
    action: "긴급변경자문위원회(ECAB) 우회 승인 프로세스. 1인 이상 승인권자 필수.",
    branches: [
      { condition: "긴급 승인 완료", nextId: "4.2.2", nextLabel: "승인 결정 및 이력 저장" },
      { condition: "반려", nextId: "loop-back", nextLabel: "4.1 변경 계획 수립으로 롤백", isExit: true },
    ],
  },
  {
    id: "4.2.2",
    title: "승인·반려 결정 및 이력 저장",
    actor: "시스템 자동",
    type: "backend",
    trigger: "승인권자 결정 완료 후 자동 실행",
    action: "승인/반려 결과를 Append-only DB에 저장하고 결정 알림을 자동 발송.",
    branches: [
      { condition: "승인", nextId: "4.3", nextLabel: "변경 작업 실행", isExit: true },
      { condition: "반려", nextId: "loop-back", nextLabel: "4.1 변경 계획 수립 롤백", isExit: true },
    ],
    note: "반려 시: 상태값 'Rejected' 전환 → 롤백 트리거 → 반려 이력 저장 → 보정 요청 알림.",
  },
];

export default function Process_G4_L3_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="4"
      l2Num="4.2"
      l2Title="CAB/ECAB 승인 상세"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="4. 변경 관리"
      slideTitle="4-L3. CAB/ECAB 승인 상세"
      slideSubtitle="— 4.2 표준·일반·긴급 변경 승인 플로우"
      caption="표준 변경은 시스템 자동 승인. 일반 변경은 CAB 심의, 긴급 변경은 ECAB 우회 승인. 반려 시 4.1 변경 계획 수립으로 롤백됩니다."
      leftSubject="시스템 / 승인권자"
      leftScreen="CAB 심의 화면 / ECAB 긴급 승인 화면 / 승인 결과 이력 뷰"
      leftDescription="표준 변경은 CAB 심의 없이 자동 승인됩니다. 일반 변경은 CAB, 긴급 변경은 ECAB를 통해 승인권자가 결정합니다. 반려 시 상태가 Rejected로 전환되고 4.1 변경 계획 수립으로 롤백됩니다. 모든 결정 이력은 Append-only로 저장됩니다."
      leftVersion="v2.0 - 2026.03.18"
      flowStartLabel="4.2 변경 승인 단계 진입"
      flowStartSub="4.2.1 승인 유형 분기"
      flowEndLabel="승인 완료 → 4.3 변경 작업 실행"
      onBack={onBack}
    />
  );
}
