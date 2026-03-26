// Process_G2_L3_23_Slide.tsx
// 2.3. 권한 및 멤버 관리 상세 — 멤버 초대 · 역할 부여 · 고객사 격리 권한

import { ProcessL3FlowSlide, L3Node } from "./ProcessL3FlowSlide";

const ACCENT = "#1d4ed8";

const NODES: L3Node[] = [
  {
    id: "2.3.1",
    title: "프로젝트 멤버 관리",
    actor: "프로젝트 오너",
    type: "screen",
    trigger: "멤버 초대·변경 필요 시",
    action: "프로젝트에 멤버 초대·제거, 고객사 담당자 연결 및 멤버 목록 관리.",
    branches: [
      { condition: "멤버 구성 완료", nextId: "2.3.2", nextLabel: "역할 및 권한 설정" },
    ],
  },
  {
    id: "2.3.2",
    title: "역할 및 권한 설정",
    actor: "프로젝트 오너",
    type: "screen",
    trigger: "멤버 초대 완료 후",
    action: "프로젝트 내 역할(프로젝트 오너/승인권자/처리 담당자/요청자) 정의 및 멤버별 역할 부여.",
    branches: [
      { condition: "역할 설정 완료", nextId: "2.3.3", nextLabel: "고객사 격리 권한 관리" },
    ],
  },
  {
    id: "2.3.3",
    title: "고객사 프로젝트 내 권한 관리",
    actor: "고객사 계정",
    type: "screen",
    trigger: "고객사 계정이 자사 멤버 관리 필요 시 (독립 수행)",
    action: "고객사 관리자가 소속 프로젝트 내에서 자기 회사 직원의 역할·권한을 관리. 전사 설정 접근 불가.",
    branches: [
      { condition: "권한 설정 완료", nextId: "운영 시작", nextLabel: "프로젝트 운영 준비 완료", isExit: true },
    ],
    note: "프로젝트 테넌트 내 격리 보장: 고객사는 소속 프로젝트 데이터만 접근 가능하며 전사 설정·타 프로젝트에 접근할 수 없습니다.",
  },
];

export default function Process_G2_L3_23_Slide({
  onBack,
}: {
  onBack?: () => void;
  onDrillDown?: (l2Num: string) => void;
}) {
  return (
    <ProcessL3FlowSlide
      group="2"
      l2Num="2.3"
      l2Title="권한 및 멤버 관리"
      accentColor={ACCENT}
      nodes={NODES}
      breadcrumbGroup="2. 프로젝트 관리"
      slideTitle="2.3. 권한 및 멤버 관리 상세"
      slideSubtitle="— 멤버 초대 · 역할 부여 · 고객사 테넌트 격리"
      caption="프로젝트 오너가 멤버를 초대하고 역할(오너/승인권자/처리 담당자/요청자)을 부여합니다. 고객사 계정은 소속 프로젝트 테넌트 내에서 자사 직원의 권한을 독립적으로 관리하며, 전사 설정 및 타 프로젝트 접근은 불가합니다."
      leftSubject="프로젝트 오너 / 고객사 계정"
      leftScreen="프로젝트 멤버 관리 화면 / 역할 설정 탭 / 고객사 권한 설정 뷰"
      leftDescription="프로젝트 오너는 멤버를 초대·제거하고 고객사 담당자를 연결합니다. 역할 설정에서 프로젝트 오너·승인권자·처리 담당자·요청자 역할을 정의하고 멤버별로 부여합니다. 고객사 계정은 자사 소속 프로젝트 테넌트 내에서 자기 직원의 역할·권한을 독립 관리하며, 전사 설정 및 타 프로젝트에는 접근할 수 없습니다."
      leftVersion="v1.0 - 2026.03.26"
      flowStartLabel="멤버 관리 시작"
      flowStartSub="2.3 권한 및 멤버 관리"
      flowEndLabel="역할 및 권한 설정 완료"
      onBack={onBack}
    />
  );
}
