// Process_G3_L3_Slide.tsx
// 3-L3. AI 2-Layer 자동 분류 상세 (3.3.1)
// ProcessL3FlowSlide 베이스 컴포넌트로 마이그레이션

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#0f766e";

const NODES: L3Node[] = [
  {
    id: "3.3.1",
    title: "AI 2-Layer 자동 분류",
    actor: "시스템 자동",
    type: "backend",
    trigger: "SR 접수 완료 후 자동 실행",
    action: "1차 키워드 매칭으로 즉시 분류. 실패 시 2차 LLM 추론으로 카테고리·유형·우선순위를 AI가 자동 판정.",
    branches: [
      { condition: "분류 결과 생성 완료", nextId: "review-step", nextLabel: "사람 검토 단계" },
    ],
  },
  {
    id: "3.3.2a",
    title: "[처리 담당자] 분류 결과 보정",
    actor: "처리 담당자",
    type: "screen",
    parallelGroup: "review",
    trigger: "3.3.1 AI 분류 완료 후",
    action: "AI 분류 결과를 확인하고 카테고리·우선순위가 잘못된 경우 수동으로 수정.",
    branches: [
      { condition: "보정 완료", nextId: "3.3.3", nextLabel: "Append-only 이력 자동 저장" },
      { condition: "이의 제기·판단 불가", nextId: "3.3.2b", nextLabel: "프로젝트 오너 검토", isExit: true },
    ],
  },
  {
    id: "3.3.2b",
    title: "[프로젝트 오너] 우선순위 Override",
    actor: "프로젝트 오너",
    type: "screen",
    parallelGroup: "review",
    trigger: "처리 담당자 이의 제기 또는 독립 평가 요청 시",
    action: "영향도×긴급도 기준으로 우선순위를 독립 평가하고 AI 판정이 부적절하면 Override.",
    branches: [
      { condition: "Override 완료", nextId: "3.3.3", nextLabel: "Append-only 이력 자동 저장" },
    ],
  },
  {
    id: "3.3.2c",
    title: "고객사 분류 결과 확인",
    actor: "고객사 계정",
    type: "screen",
    parallelGroup: "review",
    trigger: "분류 결과 공개 후 (읽기 전용)",
    action: "소속 프로젝트 내 티켓의 분류 결과를 조회. 수정 권한 없음 — 이의가 있으면 담당자에게 요청.",
    branches: [
      { condition: "확인 완료", nextId: "3.3.3", nextLabel: "Append-only 이력 자동 저장" },
    ],
  },
  {
    id: "3.3.3",
    title: "Append-only 이력 자동 저장",
    actor: "시스템 자동",
    type: "backend",
    trigger: "분류·보정 완료 후 자동 실행",
    action: "분류 및 보정 이력을 단방향 메모(DB)로 자동 기록. 수정·삭제 불가 — 데이터 불변성 원칙.",
    branches: [
      { condition: "저장 완료", nextId: "3.4", nextLabel: "담당자 배정", isExit: true },
    ],
    note: "Append-only: 이력 삭제·덮어쓰기 불가. 감사 추적(Audit Trail) 목적.",
  },
];

export default function Process_G3_L3_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="3"
      l2Num="3.3.1"
      l2Title="AI 2-Layer 자동 분류 상세"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="3. 인시던트/요청(SR) 관리"
      slideTitle="3-L3. AI 2-Layer 자동 분류 상세"
      slideSubtitle="— 3.3.1 키워드 매칭 · LLM 추론 2단계 분류"
      caption="1차 키워드 매칭이 성공하면 즉시 분류. 실패 시 2차 LLM 추론. 이후 처리 담당자·오너·고객사가 각 역할로 검토·보정하며, 최종 이력은 Append-only로 자동 저장됩니다."
      leftSubject="시스템 / 처리 담당자 / 프로젝트 오너 / 고객사 계정"
      leftScreen="AI 분류 결과 화면 / 티켓 분류 보정 UI / 우선순위 Override 뷰 / 고객사 읽기전용 확인 화면"
      leftDescription="접수된 SR에 대해 1차 키워드 매칭이 성공하면 즉시 카테고리가 설정됩니다. 실패 시 2차 LLM 추론을 거쳐 분류 결과를 생성합니다. 이후 처리 담당자는 결과를 보정하고, 프로젝트 오너는 우선순위를 독립 평가하며, 고객사는 읽기 전용으로 확인합니다. 최종 이력은 Append-only로 자동 저장됩니다."
      leftVersion="v2.0 - 2026.03.18"
      flowStartLabel="SR 접수 완료"
      flowStartSub="3.3.1 AI 2-Layer 분류 시작"
      flowEndLabel="분류 완료 → 3.4 담당자 배정"
      onBack={onBack}
    />
  );
}
