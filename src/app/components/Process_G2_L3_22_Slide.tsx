// Process_G2_L3_22_Slide.tsx
// 2.2. 프로젝트 환경 설정 상세 — SLA·카테고리·연동·변경환경·프로젝트 키 설정

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#1d4ed8";

const NODES: L3Node[] = [
  {
    id: "2.2.1",
    title: "알림 및 SLA 설정",
    actor: "프로젝트 오너",
    type: "screen",
    trigger: "프로젝트 초기 설정(2.1) 완료 후",
    action: "프로젝트별 SLA 임계치·알림 규칙·에스컬레이션 정책 설정.",
    branches: [
      { condition: "설정 완료", nextId: "2.2.2", nextLabel: "카테고리 및 유형 설정" },
    ],
  },
  {
    id: "2.2.2",
    title: "카테고리 및 유형 설정",
    actor: "프로젝트 오너",
    type: "screen",
    trigger: "SLA 설정 완료 후",
    action: "SR/인시던트 카테고리 트리 구성 및 유형(질문/장애/개선 등) 코드 관리.",
    branches: [
      { condition: "설정 완료", nextId: "2.2.3", nextLabel: "연동 시스템 설정" },
    ],
  },
  {
    id: "2.2.3",
    title: "연동 시스템 설정",
    actor: "프로젝트 오너",
    type: "screen",
    trigger: "카테고리 설정 완료 후",
    action: "외부 시스템(Jira·Slack·이메일 등) API 연동 설정 및 웹훅 구성.",
    branches: [
      { condition: "설정 완료", nextId: "2.2.4", nextLabel: "변경 환경 설정" },
    ],
  },
  {
    id: "2.2.4",
    title: "변경 환경 설정",
    actor: "프로젝트 오너",
    type: "screen",
    trigger: "연동 설정 완료 후",
    action: "변경 관리 3-트랙(표준/일반/긴급) 분기 기준, CAB/ECAB 승인자 풀, 표준 변경 유형 사전 정의.",
    branches: [
      { condition: "설정 완료", nextId: "2.2.5", nextLabel: "프로젝트 키 설정" },
    ],
  },
  {
    id: "2.2.5",
    title: "프로젝트 키 설정",
    actor: "프로젝트 오너",
    type: "screen",
    trigger: "변경 환경 설정 완료 후",
    action: "프로젝트 고유 접두어 키(예: PROJ-001) 설정 및 티켓 번호 체계 구성.",
    branches: [
      { condition: "설정 완료", nextId: "2.3", nextLabel: "권한 및 멤버 관리", isExit: true },
    ],
    note: "5가지 환경 항목(SLA·카테고리·연동·변경환경·키)은 독립 모듈로 순서 무관하게 설정 가능합니다.",
  },
];

export default function Process_G2_L3_22_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="2"
      l2Num="2.2"
      l2Title="프로젝트 환경 설정"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="2. 프로젝트 관리"
      slideTitle="2.2. 프로젝트 환경 설정 상세"
      slideSubtitle="— SLA · 카테고리 · 연동 시스템 · 변경 환경 · 프로젝트 키"
      caption="프로젝트 초기 설정 완료 후 오너가 5가지 환경 항목을 구성합니다. 각 항목은 독립 모듈로 순서에 무관하게 설정 가능하며, 모두 완료되어야 프로젝트 운영이 시작됩니다."
      leftSubject="프로젝트 오너"
      leftScreen="환경 설정 탭 / SLA 설정 폼 / 카테고리 관리 / 연동 설정 / 변경 환경 설정 / 프로젝트 키 설정"
      leftDescription="프로젝트 오너가 SLA 임계치·알림 규칙·에스컬레이션 정책을 설정하고, SR/인시던트 카테고리 트리와 유형 코드를 구성합니다. 외부 시스템 API 연동·웹훅을 설정하고, 변경 관리 3-트랙 기준과 CAB/ECAB 승인자 풀을 정의합니다. 마지막으로 프로젝트 고유 키와 티켓 번호 체계를 확정합니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="환경 설정 시작"
      flowStartSub="2.2 프로젝트 환경 설정"
      flowEndLabel="설정 완료 → 2.3 멤버 관리"
      onBack={onBack}
    />
  );
}
