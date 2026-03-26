// Process_G3A_L3_32_Slide.tsx
// 3.2. SR 등록 상세 — 포털·위젯·대리접수 3채널 → 공통 체번·알림

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#0f766e";

const NODES: L3Node[] = [
  {
    id: "3.2.1a",
    title: "포털 간편 SR 등록",
    actor: "요청자",
    type: "screen",
    parallelGroup: "channel",
    trigger: "서비스 포털에서 직접 접수 시",
    action: "카테고리 선택 → 제목/상세 입력 → 첨부파일 업로드 → 접수 제출.",
    branches: [
      { condition: "접수 제출", nextId: "3.2.3", nextLabel: "접수 번호 체번" },
    ],
  },
  {
    id: "3.2.1b",
    title: "위젯 SR 등록",
    actor: "요청자",
    type: "screen",
    parallelGroup: "channel",
    trigger: "외부 웹사이트 임베디드 위젯 사용 시",
    action: "외부 웹사이트 내 임베디드 위젯을 통한 간소화 SR 접수.",
    branches: [
      { condition: "접수 제출", nextId: "3.2.3", nextLabel: "접수 번호 체번" },
    ],
  },
  {
    id: "3.2.2",
    title: "[처리 담당자] 내부 임직원 대리 접수",
    actor: "처리 담당자",
    type: "screen",
    parallelGroup: "channel",
    trigger: "전화/이메일 등 비대면 채널 접수 건 대리 등록 시",
    action: "전화·이메일 등 비대면 채널로 접수된 건을 처리 담당자가 대리 등록.",
    branches: [
      { condition: "접수 제출", nextId: "3.2.3", nextLabel: "접수 번호 체번" },
    ],
  },
  {
    id: "3.2.3",
    title: "접수 완료 및 접수 번호 체번",
    actor: "시스템 자동",
    type: "backend",
    trigger: "채널 무관 SR 제출 완료 후 자동 실행",
    action: "SR 고유 ID 자동 발번 및 초기 상태값 'Open' 설정.",
    branches: [
      { condition: "체번 완료", nextId: "3.2.4", nextLabel: "접수 확인 알림 발송" },
    ],
  },
  {
    id: "3.2.4",
    title: "접수 확인 알림 자동 발송",
    actor: "시스템 자동",
    type: "backend",
    trigger: "체번 완료 후 자동 실행",
    action: "요청자에게 접수 완료 이메일/알림 자동 발송.",
    branches: [
      { condition: "알림 발송 완료", nextId: "3.3", nextLabel: "티켓 분류 시작", isExit: true },
    ],
    note: "3채널(포털·위젯·대리접수) 중 어느 경로로 접수해도 공통 체번·알림 처리가 동일하게 적용됩니다.",
  },
];

export default function Process_G3A_L3_32_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="3"
      l2Num="3.2"
      l2Title="SR 등록"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="3. 인시던트/요청(SR) 관리"
      slideTitle="3.2. SR 등록 상세"
      slideSubtitle="— 포털 간편 · 위젯 · 대리접수 3채널 → 공통 체번 · 알림 발송"
      caption="포털 간편 접수·위젯·대리접수 3개 채널 중 어느 경로로 SR을 등록하든 시스템이 동일하게 고유 ID를 발번하고 접수 확인 알림을 자동 발송합니다. 이후 3.3 티켓 분류가 자동 트리거됩니다."
      leftSubject="요청자 (고객사 / 일반 계정) / 처리 담당자 / 시스템"
      leftScreen="SR 등록 폼 (포털) / 임베디드 위젯 / 대리접수 화면 / 접수 완료 스냅바"
      leftDescription="요청자는 서비스 포털에서 카테고리 선택 후 SR을 등록하거나, 외부 웹사이트 위젯을 통해 간소화 접수를 진행합니다. 전화·이메일 접수 건은 처리 담당자가 대리 등록합니다. 채널과 무관하게 시스템이 자동으로 고유 SR ID를 발번하고 요청자에게 접수 확인 알림을 발송합니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="SR 접수 채널 선택"
      flowStartSub="3.2 서비스 요청(SR) 등록"
      flowEndLabel="접수 완료 → 3.3 티켓 분류"
      onBack={onBack}
    />
  );
}
