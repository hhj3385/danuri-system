// Process_G4A_L3_41_Slide.tsx
// 4.1. 변경 계획 수립 상세 — 대상 등록 · 리스크 평가 · 3-트랙 라우팅 판정

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#b45309";

const NODES: L3Node[] = [
  {
    id: "4.1.1",
    title: "[처리 담당자] 변경 대상 자원 지정 및 시나리오 등록",
    actor: "처리 담당자",
    type: "screen",
    trigger: "변경 관리 시작 시",
    action: "변경 대상 CI/시스템 선택, 작업 계획서, 일정 등록.",
    branches: [
      { condition: "등록 완료", nextId: "4.1.2", nextLabel: "영향도·긴급도 평가" },
    ],
  },
  {
    id: "4.1.2",
    title: "[처리 담당자] 영향도/긴급도 평가 및 롤백 계획 작성",
    actor: "처리 담당자",
    type: "screen",
    trigger: "변경 대상 등록 완료 후",
    action: "영향도·긴급도 독립 평가 + 실패 시 롤백 체크리스트 작성.",
    branches: [
      { condition: "평가 완료", nextId: "4.1.3", nextLabel: "3-트랙 승인 라우팅 판정" },
    ],
  },
  {
    id: "4.1.3",
    title: "위험도 기반 3-트랙 승인 라우팅 판정",
    actor: "시스템 자동",
    type: "backend",
    trigger: "영향도×긴급도 평가 완료 후 자동 실행",
    action: "영향도×긴급도 조합으로 표준/일반/긴급 트랙 자동 분기 판정 후 해당 승인 대기함으로 라우팅.",
    branches: [
      { condition: "표준 변경 트랙", nextId: "4.2-표준", nextLabel: "4.2 자동 승인", isExit: true },
      { condition: "일반 변경 트랙", nextId: "4.2-CAB", nextLabel: "4.2 CAB 심의", isExit: true },
      { condition: "긴급 변경 트랙", nextId: "4.2-ECAB", nextLabel: "4.2 ECAB 긴급 승인", isExit: true },
    ],
    note: "영향도(1-3) × 긴급도(1-3) 조합으로 트랙이 결정됩니다. 표준(저위험)·일반(중위험)·긴급(고위험·장애) 3개 트랙 중 하나로 분기됩니다.",
  },
];

export default function Process_G4A_L3_41_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="4"
      l2Num="4.1"
      l2Title="변경 계획 수립"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="4. 변경 관리"
      slideTitle="4.1. 변경 계획 수립 상세"
      slideSubtitle="— 대상 등록 · 리스크 평가 · 3-트랙 승인 라우팅 판정"
      caption="처리 담당자가 변경 대상 자원을 등록하고 영향도·긴급도를 독립 평가합니다. 시스템이 영향도×긴급도 조합으로 표준·일반·긴급 3개 트랙 중 하나로 자동 라우팅합니다."
      leftSubject="처리 담당자 / 시스템"
      leftScreen="변경 계획서 등록 화면 / 영향도·긴급도 평가 폼 / 트랙 분기 결과 화면"
      leftDescription="처리 담당자는 변경 대상 CI·시스템과 작업 계획서·일정을 등록합니다. 이후 영향도와 긴급도를 독립 평가하고 롤백 체크리스트를 작성합니다. 저장 완료 시 시스템이 영향도×긴급도 조합으로 표준·일반·긴급 중 적절한 승인 트랙으로 자동 라우팅합니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="변경 관리 시작"
      flowStartSub="4.1 변경 계획 수립"
      flowEndLabel="트랙 판정 완료 → 4.2 승인 대기"
      onBack={onBack}
    />
  );
}
