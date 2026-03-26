// Process_G4B_L3_45_Slide.tsx
// 4.5. 배포 및 변경 종료 상세 — 배포 결과 확정 · 모니터링 · 최종 종료

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#b45309";

const NODES: L3Node[] = [
  {
    id: "4.5.1a",
    title: "[프로젝트 오너] 배포 결과 확정",
    actor: "프로젝트 오너",
    type: "screen",
    parallelGroup: "deploy",
    trigger: "4.4 테스트 검증 완료 후",
    action: "최종 배포 결과를 4단계(성공/부분 성공/실패/롤백) 중 선택 확정.",
    branches: [
      { condition: "결과 확정", nextId: "4.5.2", nextLabel: "사후 모니터링 체크" },
    ],
  },
  {
    id: "4.5.1b",
    title: "고객사 배포 결과 확인",
    actor: "고객사 계정",
    type: "screen",
    parallelGroup: "deploy",
    trigger: "4.4 테스트 검증 완료 후 (병렬 수행)",
    action: "변경 배포 결과를 조회하고 최종 확인 피드백 제출.",
    branches: [
      { condition: "확인 완료", nextId: "4.5.2", nextLabel: "사후 모니터링 체크" },
    ],
  },
  {
    id: "4.5.2",
    title: "[처리 담당자] 사후 조치 모니터링 체크",
    actor: "처리 담당자",
    type: "screen",
    trigger: "배포 결과 확정 완료 후",
    action: "배포 후 일정 기간 모니터링 수행 및 이상 여부 확인 기록.",
    branches: [
      { condition: "모니터링 완료", nextId: "4.5.3", nextLabel: "티켓 최종 종료" },
    ],
  },
  {
    id: "4.5.3",
    title: "티켓 생애주기 최종 종료 및 DB Read-only 전환",
    actor: "시스템 자동",
    type: "backend",
    trigger: "사후 모니터링 체크 완료 후 자동 실행",
    action: "상태값 'Closed' 최종 전환 + 전체 이력 Read-only 잠금 + 통계 집계 반영.",
    branches: [
      { condition: "종료 완료", nextId: "변경 완결", nextLabel: "변경 관리 완결", isExit: true },
    ],
    note: "Closed 전환 후 티켓 이력은 Read-only로 잠깁니다. 이후 변경·삭제 불가 (감사 추적 보존).",
  },
];

export default function Process_G4B_L3_45_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="4"
      l2Num="4.5"
      l2Title="배포 및 변경 종료"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="4. 변경 관리"
      slideTitle="4.5. 배포 및 변경 종료 상세"
      slideSubtitle="— 배포 결과 확정 · 고객사 확인 · 사후 모니터링 · DB Read-only"
      caption="프로젝트 오너가 배포 결과(성공/부분 성공/실패/롤백)를 확정하고 고객사가 병렬로 확인합니다. 사후 모니터링 완료 후 시스템이 티켓을 Closed로 전환하고 전체 이력을 Read-only로 잠급니다."
      leftSubject="프로젝트 오너 / 고객사 계정 / 처리 담당자 / 시스템"
      leftScreen="배포 결과 확정 화면 / 고객사 배포 확인 뷰 / 사후 모니터링 체크 화면"
      leftDescription="프로젝트 오너는 최종 배포 결과를 성공·부분 성공·실패·롤백 중 하나로 확정하고, 고객사는 병렬로 결과를 확인합니다. 처리 담당자가 배포 후 일정 기간 모니터링을 수행하고 이상 여부를 기록합니다. 최종적으로 시스템이 상태값을 Closed로 전환하고 전체 이력을 Read-only로 잠급니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="4.4 테스트 검증 완료"
      flowStartSub="4.5 배포 및 변경 종료"
      flowEndLabel="변경 종료 (Closed, Read-only)"
      onBack={onBack}
    />
  );
}
