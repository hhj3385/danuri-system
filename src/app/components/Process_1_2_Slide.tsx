// Process_1_2_Slide.tsx
// "1.2. 사용자 관리 기본 설정" — 그룹 1 · A타입 단순 직렬

import React, { useState, useEffect } from "react";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";
import { ProcessRightPanel, RpItem, rpTypeMeta } from "./ProcessRightPanel";

const S = 2.65;
const LP = S * 0.78;
const RP = S * 0.612;
function px(n: number) { return Math.round(n * S); }
function lp(n: number) { return Math.round(n * LP); }
function rp(n: number) { return Math.round(n * RP); }
function cp(n: number) { return Math.round(n * S * 0.60); }

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const TAB_ACCENT = "#7c3aed";
const C_START = "#226bef";
const C_END = "#111";
const C_ARROW = "#374151";
const C_DATA = "#9ca3af";
const C_BORDER = "#555";

const L3_ITEMS: RpItem[] = [
  {
    num: "1.2.1", title: "관리자 계정 일괄 등록",
    description: "CSV·엑셀 업로드를 통해 사내 임직원 계정을 대량으로 일괄 생성하고 초기 권한을 부여합니다.",
    actions: ["임직원 계정 정보(이름, 이메일, 부서) CSV/엑셀 파일 업로드", "업로드 결과 검증 및 오류 계정 수정 후 일괄 등록 확정"],
    ...rpTypeMeta("mixed"),
  },
  {
    num: "1.2.2", title: "고객사 등록",
    description: "신규 B2B 고객사 조직을 등록하고 데이터 격리 테넌트를 생성합니다.",
    actions: ["고객사 기본 정보(회사명, 계약 정보, 담당자) 입력 및 고객사 코드 발급", "고객사 전용 데이터 격리 테넌트 자동 생성 및 관리자 초기 계정 발송"],
    ...rpTypeMeta("mixed"),
  },
  {
    num: "1.2.3", title: "사용자 통계",
    description: "전체 사용자 현황 통계를 조회합니다. 계정 등급별·고객사별·활성/비활성 분포를 대시보드 형태로 확인합니다.",
    actions: ["계정 등급별(관리자/고객사/일반) 등록 현황 조회", "고객사별 활성 사용자 수 및 최근 로그인 통계 확인"],
    ...rpTypeMeta("screen"),
  },
  {
    num: "1.2.4", title: "시스템 권한 설정",
    description: "글로벌 계정 등급(최고 관리자/사내 임직원/고객사/일반)별 시스템 접근 권한을 설정하고 관리합니다.",
    actions: ["계정 등급별 메뉴 접근 권한 및 기능 사용 범위 설정", "권한 변경 이력 저장 및 변경 내용 관련 계정 일괄 알림 발송"],
    ...rpTypeMeta("backend"),
  },
];

function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW; const h = cp(22);
  return (<div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none"><line x1="6" y1="0" x2="6" y2={h - 8} stroke={color} strokeWidth="2.5" strokeDasharray={dashed ? "4 3" : undefined} /><path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={color} /></svg></div>);
}

function FlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isBackend = item.typeLabel === "백엔드";
  const inactiveBg = isBackend ? "#f0f0f0" : "#fff";
  return (
    <div onClick={onClick} style={{ borderRadius: 9999, background: active ? "rgba(124,58,237,0.07)" : inactiveBg, border: `${cp(1.5)}px solid ${active ? TAB_ACCENT : C_BORDER}`, padding: `${cp(9)}px ${cp(18)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3), cursor: "pointer", width: cp(200), boxSizing: "border-box", boxShadow: active ? `0 0 0 ${cp(3)}px rgba(124,58,237,0.12)` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`, transition: "all 0.18s ease" }}>
      <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: active ? TAB_ACCENT : "#111", textAlign: "center", lineHeight: 1.3, whiteSpace: "nowrap" }}>{item.title}</p>
      <span style={{ fontFamily: FM, fontSize: cp(8.5), color: C_DATA }}>{item.num}</span>
    </div>
  );
}

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{ flex: 1, minWidth: 0, height: "100%", background: "#fdfdfd", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `${cp(16)}px`, overflow: "hidden" }}>
      <div style={{ marginBottom: cp(14), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(124,58,237,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>1.2 사용자 관리 기본 설정</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(10)}px ${cp(28)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>프로세스 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>1.2 사용자 관리 기본 설정</p>
        </div>
        {L3_ITEMS.map((item, i) => (
          <React.Fragment key={i}>
            <ArrowDown />
            <FlowNode item={item} active={selected === i} onClick={() => onSelect(i)} />
          </React.Fragment>
        ))}
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(10)}px ${cp(28)}px`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>사용자 관리 설정 완료</p>
        </div>
      </div>
      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(14), letterSpacing: "0.3px" }}>세부 프로세스 정의 →</p>
    </div>
  );
}

export default function Process_1_2_Slide() {
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") { e.stopImmediatePropagation(); setSelected((p) => Math.min(p + 1, L3_ITEMS.length - 1)); }
      else if (e.key === "ArrowLeft") { e.stopImmediatePropagation(); setSelected((p) => Math.max(p - 1, 0)); }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: FP }}>
      <div style={{ height: px(34), flexShrink: 0, background: "#fff", borderBottom: `${px(0.667)}px solid #e5e7eb`, display: "flex", alignItems: "center", gap: px(8), paddingLeft: px(14) }}>
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>1. 사용자 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>1.2 사용자 관리 기본 설정</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 사용자 관리 설정</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>최고 관리자가 사내 임직원 계정 일괄 등록, 고객사 조직 등록, 사용자 통계 조회, 시스템 권한 설정을 수행하는 초기 세팅 프로세스입니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="최고 관리자 / 사내 임직원" version="v1.0 - 2026.03.16" screen="관리자 사용자 관리 화면" description="최고 관리자가 시스템 전체 사용자 구조를 초기 설정합니다. 임직원 계정 일괄 등록, 고객사 테넌트 생성, 사용자 현황 통계 확인, 계정 등급별 시스템 권한 설정을 순차적으로 진행합니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
