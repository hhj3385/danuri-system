// Process_G3B_L3_34_Slide.tsx
// 3.4. 담당자 배정 상세 — 자동 배정 → 실패 시 수동 배정 → 알림 발송

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#0f766e";

const NODES: L3Node[] = [
  {
    id: "3.4.1",
    title: "자동 배정 규칙 실행",
    actor: "시스템 자동",
    type: "backend",
    trigger: "3.3 티켓 분류 완료 후 자동 트리거",
    action: "사전 설정된 프로젝트/카테고리 기반 라우팅 규칙에 따른 자동 담당자 매칭.",
    branches: [
      { condition: "자동 배정 성공", nextId: "3.4.3", nextLabel: "담당자 할당 알림" },
      { condition: "자동 배정 실패 (매핑 없음)", nextId: "3.4.2", nextLabel: "수동 담당자 배정" },
    ],
  },
  {
    id: "3.4.2",
    title: "[프로젝트 오너] 수동 담당자 배정 및 이관",
    actor: "프로젝트 오너",
    type: "screen",
    trigger: "자동 배정 실패 또는 재배정 필요 시",
    action: "자동 배정 실패·재배정 필요 시 수동으로 담당자 지정 또는 타 프로젝트로 이관.",
    branches: [
      { condition: "배정 완료", nextId: "3.4.3", nextLabel: "담당자 할당 알림" },
    ],
  },
  {
    id: "3.4.3",
    title: "담당자 할당 알림 자동 발송",
    actor: "시스템 자동",
    type: "backend",
    trigger: "자동/수동 배정 완료 후 자동 실행",
    action: "배정된 담당자에게 이메일/시스템 알림 자동 전송.",
    branches: [
      { condition: "알림 발송 완료", nextId: "3.5", nextLabel: "티켓 처리 및 종료", isExit: true },
    ],
    note: "자동 배정과 수동 배정 모두 동일한 알림 프로세스를 거칩니다. 이관 시 수신 프로젝트 담당자에게도 별도 알림이 발송됩니다.",
  },
];

export default function Process_G3B_L3_34_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="3"
      l2Num="3.4"
      l2Title="담당자 배정"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="3. 인시던트/요청(SR) 관리"
      slideTitle="3.4. 담당자 배정 상세"
      slideSubtitle="— 자동 배정 규칙 · 수동 배정 · 이관 · 알림 발송"
      caption="분류 완료 후 라우팅 규칙으로 담당자를 자동 배정하며, 규칙 미매핑 시 프로젝트 오너가 수동 지정 또는 이관합니다. 배정 경로와 관계없이 담당자에게 자동 알림이 발송됩니다."
      leftSubject="시스템 / 프로젝트 오너"
      leftScreen="자동 배정 결과 화면 / 담당자 수동 배정 폼 / 이관 화면"
      leftDescription="분류가 완료된 SR에 대해 프로젝트·카테고리 기반 라우팅 규칙으로 담당자를 자동 배정합니다. 매핑 규칙이 없거나 재배정이 필요한 경우 프로젝트 오너가 수동으로 담당자를 지정하거나 타 프로젝트로 이관합니다. 배정 완료 시 담당자에게 자동 알림이 발송됩니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="3.3 티켓 분류 완료"
      flowStartSub="3.4 담당자 배정 시작"
      flowEndLabel="배정 완료 → 3.5 티켓 처리"
      onBack={onBack}
    />
  );
}
