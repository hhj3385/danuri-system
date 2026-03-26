// Process_G3B_L3_35_Slide.tsx
// 3.5. 티켓 처리 및 종료 상세 — 조치 등록 → 결과 확인 → 티켓 종료

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#0f766e";

const NODES: L3Node[] = [
  {
    id: "3.5.1",
    title: "[처리 담당자] 단순 요청 조치 및 답변 등록",
    actor: "처리 담당자",
    type: "screen",
    trigger: "담당자 배정 완료 후",
    action: "할당된 티켓에 대해 조치 사항 기록 및 요청자에게 답변 전달.",
    branches: [
      { condition: "답변 등록 완료", nextId: "3.5.2a/b", nextLabel: "결과 확인 단계" },
    ],
  },
  {
    id: "3.5.2a",
    title: "요청자 조치 결과 확인 (고객사)",
    actor: "고객사 계정",
    type: "screen",
    parallelGroup: "confirm",
    trigger: "처리 담당자 답변 등록 후",
    action: "고객사 담당자가 처리 결과를 확인하고 수용/반려 피드백 제출.",
    branches: [
      { condition: "수용", nextId: "3.5.3", nextLabel: "티켓 종료 처리" },
      { condition: "반려", nextId: "3.5.1", nextLabel: "재처리 요청", isExit: true },
    ],
  },
  {
    id: "3.5.2b",
    title: "요청자 조치 결과 확인 및 만족도 평가 (일반)",
    actor: "요청자 (일반 계정)",
    type: "screen",
    parallelGroup: "confirm",
    trigger: "처리 담당자 답변 등록 후",
    action: "처리 결과 수용/반려 및 만족도 평가 제출.",
    branches: [
      { condition: "수용 + 평가 완료", nextId: "3.5.3", nextLabel: "티켓 종료 처리" },
      { condition: "반려", nextId: "3.5.1", nextLabel: "재처리 요청", isExit: true },
    ],
  },
  {
    id: "3.5.3",
    title: "티켓 종료 처리 및 상태값 변경",
    actor: "시스템 자동",
    type: "backend",
    trigger: "요청자 수용 확인 완료 후 자동 실행",
    action: "종료 이력 Append-only 저장 + 상태값 'Closed' 전환 + 만족도 통계 집계.",
    branches: [
      { condition: "종료 완료", nextId: "티켓 Closed", nextLabel: "티켓 생애주기 종료", isExit: true },
    ],
    note: "반려 시 담당자에게 재처리 알림이 자동 발송되며, 처리 이력은 Append-only로 누적됩니다.",
  },
];

export default function Process_G3B_L3_35_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="3"
      l2Num="3.5"
      l2Title="티켓 처리 및 종료"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="3. 인시던트/요청(SR) 관리"
      slideTitle="3.5. 티켓 처리 및 종료 상세"
      slideSubtitle="— 조치 답변 · 고객사/일반 결과 확인 · 종료 처리"
      caption="처리 담당자가 조치 답변을 등록하면 고객사와 일반 요청자가 각각 결과를 확인하고 수용/반려 피드백을 제출합니다. 수용 시 시스템이 티켓을 Closed 상태로 전환하고 이력을 저장합니다."
      leftSubject="처리 담당자 / 고객사 계정 / 요청자 / 시스템"
      leftScreen="티켓 처리 상세 화면 / 처리 결과 확인 뷰 / 만족도 평가 모달"
      leftDescription="처리 담당자가 조치 사항을 기록하고 요청자에게 답변을 전달합니다. 고객사 계정은 결과를 확인하고 수용/반려 피드백을 제출하며, 일반 요청자는 추가로 만족도를 평가합니다. 수용 시 시스템이 자동으로 Closed 상태로 전환하고 이력 및 만족도를 저장합니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="3.4 담당자 배정 완료"
      flowStartSub="3.5 티켓 처리 및 종료"
      flowEndLabel="티켓 종료 (Closed)"
      onBack={onBack}
    />
  );
}
