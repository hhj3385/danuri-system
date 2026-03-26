// Process_G4B_L3_44_Slide.tsx
// 4.4. 테스트 및 검증 상세 — 체크리스트 등록 · 증빙 첨부 · 고객사 UAT · Loop-back

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#b45309";

const NODES: L3Node[] = [
  {
    id: "4.4.1",
    title: "[처리 담당자] 테스트 체크리스트 결과 등록",
    actor: "처리 담당자",
    type: "screen",
    trigger: "4.3 변경 작업 완료 후",
    action: "사전 정의된 테스트 항목별(기능/성능/보안) Pass/Fail 결과 입력.",
    branches: [
      { condition: "체크리스트 완료", nextId: "4.4.2a/b", nextLabel: "증빙 첨부 및 UAT 단계" },
    ],
  },
  {
    id: "4.4.2a",
    title: "[처리 담당자] 증빙 산출물 첨부 및 종합 의견 작성",
    actor: "처리 담당자",
    type: "screen",
    parallelGroup: "verify",
    trigger: "체크리스트 결과 등록 완료 후",
    action: "테스트 스크린샷·로그 첨부 + 종합 판단 의견 기록.",
    branches: [
      { condition: "첨부 완료", nextId: "4.5", nextLabel: "배포 및 변경 종료", isExit: true },
      { condition: "치명적 결함 발견", nextId: "4.3", nextLabel: "4.3 작업 수행 Loop-back", isExit: true },
    ],
  },
  {
    id: "4.4.2b",
    title: "고객사 UAT 결과 확인 및 피드백",
    actor: "고객사 계정",
    type: "screen",
    parallelGroup: "verify",
    trigger: "체크리스트 결과 등록 완료 후 (병렬 수행)",
    action: "고객사 관점 테스트 결과 확인 및 수용/반려 피드백 제출.",
    branches: [
      { condition: "수용 완료", nextId: "4.5", nextLabel: "배포 및 변경 종료", isExit: true },
      { condition: "반려 (치명적 결함)", nextId: "4.3", nextLabel: "4.3 작업 수행 Loop-back", isExit: true },
    ],
    note: "치명적 결함 발견 시: 상태값 'Failed' 전환 → 롤백 트리거 실행 → 실패 이력 DB 저장 → 재작업 요청 알림 발송.",
  },
];

export default function Process_G4B_L3_44_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="4"
      l2Num="4.4"
      l2Title="테스트 및 검증"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="4. 변경 관리"
      slideTitle="4.4. 테스트 및 검증 상세"
      slideSubtitle="— 테스트 체크리스트 · 증빙 첨부 · 고객사 UAT · Loop-back"
      caption="처리 담당자가 기능/성능/보안 테스트 체크리스트를 작성하고 증빙을 첨부합니다. 고객사는 병렬로 UAT 결과를 확인합니다. 치명적 결함 발견 시 4.3 변경 작업 수행으로 Loop-back됩니다."
      leftSubject="처리 담당자 / 고객사 계정 / 시스템"
      leftScreen="테스트 결과 입력 폼 / 증빙 첨부 화면 / 고객사 UAT 확인 뷰"
      leftDescription="처리 담당자는 사전 정의된 테스트 항목별 Pass/Fail 결과를 입력하고, 테스트 스크린샷·로그 등 증빙 산출물을 첨부합니다. 고객사는 병렬로 변경 결과를 검토하고 수용/반려 피드백을 제출합니다. 치명적 결함 발견 시 시스템이 상태를 Failed로 전환하고 롤백 트리거 및 재작업 알림을 발송합니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="4.3 변경 작업 완료"
      flowStartSub="4.4 테스트 및 검증"
      flowEndLabel="검증 완료 → 4.5 배포 및 종료"
      onBack={onBack}
    />
  );
}
