// Process_G3B_L3_33_Slide.tsx
// 3.3. 티켓 분류 상세 — 분류 요청 접수 → AI 판정 → 보정 → 이력 저장
// G3B L3 드릴다운 슬라이드

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#0f766e";

const NODES: L3Node[] = [
  {
    id: "3.3.1",
    title: "AI 2-Layer 자동 분류 실행",
    actor: "시스템 자동",
    type: "backend",
    trigger: "3.2 SR 등록 완료 후 자동 트리거",
    action: "1차: 키워드 매칭으로 즉시 분류 시도. 실패 시 2차: LLM 추론으로 카테고리·유형·우선순위 자동 판정.",
    branches: [
      { condition: "분류 결과 생성 완료", nextId: "review", nextLabel: "사람 검토 단계" },
    ],
  },
  {
    id: "3.3.2a",
    title: "[처리 담당자] 분류 보정",
    actor: "처리 담당자",
    type: "screen",
    parallelGroup: "review",
    trigger: "AI 분류 완료 후 보정 화면 제공",
    action: "AI 판정 결과(카테고리·유형·우선순위)를 검토하고 부적절한 항목을 수동으로 수정.",
    branches: [
      { condition: "보정 완료", nextId: "3.3.3", nextLabel: "Append-only 이력 저장" },
      { condition: "판단 불가·이의", nextId: "3.3.2b", nextLabel: "프로젝트 오너 검토", isExit: true },
    ],
  },
  {
    id: "3.3.2b",
    title: "[프로젝트 오너] 우선순위 Override",
    actor: "프로젝트 오너",
    type: "screen",
    parallelGroup: "review",
    trigger: "담당자 이의 제기 또는 오너 독립 평가 시",
    action: "영향도 × 긴급도 기준으로 우선순위를 독립 평가. AI 판정이 부적절하면 Override 적용.",
    branches: [
      { condition: "Override 완료", nextId: "3.3.3", nextLabel: "Append-only 이력 저장" },
    ],
  },
  {
    id: "3.3.2c",
    title: "고객사 분류 결과 열람",
    actor: "고객사 계정",
    type: "screen",
    parallelGroup: "review",
    trigger: "분류 결과 공개 시점 (읽기 전용)",
    action: "소속 프로젝트 티켓의 분류 결과를 조회. 수정 권한 없음 — 이의 시 처리 담당자에게 요청.",
    branches: [
      { condition: "확인 완료", nextId: "3.3.3", nextLabel: "Append-only 이력 저장" },
    ],
  },
  {
    id: "3.3.3",
    title: "분류·보정 이력 자동 저장",
    actor: "시스템 자동",
    type: "backend",
    trigger: "검토 단계 완료 후 자동 실행",
    action: "분류 판정 및 보정 이력 전체를 Append-only DB에 기록. 수정·삭제 불가.",
    branches: [
      { condition: "저장 완료", nextId: "3.4", nextLabel: "담당자 배정", isExit: true },
    ],
    note: "Append-only 원칙: 이력은 누적만 가능. 감사 추적(Audit Trail) 및 분쟁 대비 목적.",
  },
];

export default function Process_G3B_L3_33_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="3"
      l2Num="3.3"
      l2Title="티켓 분류 상세"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="3. 인시던트/요청(SR) 관리"
      slideTitle="3.3. 티켓 분류 상세"
      slideSubtitle="— AI 자동 판정 · 담당자 보정 · 이력 저장 플로우"
      caption="SR 등록 완료 후 AI 2-Layer 분류가 자동 실행됩니다. 처리 담당자·프로젝트 오너·고객사가 각자 역할에 따라 결과를 검토·보정하며, 모든 이력은 수정 불가한 형태로 자동 저장됩니다."
      leftSubject="시스템 / 처리 담당자 / 프로젝트 오너 / 고객사 계정"
      leftScreen="AI 분류 결과 화면 / 티켓 분류 보정 UI / 우선순위 Override 뷰 / 고객사 읽기전용 확인 화면"
      leftDescription="SR 등록 완료 후 AI가 1차 키워드 매칭 → 2차 LLM 추론으로 카테고리·유형·우선순위를 자동 판정합니다. 처리 담당자는 결과를 보정하고, 프로젝트 오너는 우선순위를 독립 평가합니다. 고객사는 읽기 전용으로 확인하며, 모든 분류 이력은 Append-only로 자동 저장됩니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="3.2 SR 등록 완료"
      flowStartSub="3.3 티켓 분류 시작"
      flowEndLabel="분류 완료 → 3.4 담당자 배정"
      onBack={onBack}
    />
  );
}
