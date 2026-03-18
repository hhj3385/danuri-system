// Process_2_3_Slide.tsx
// "2.3. 권한 및 멤버 관리" — 그룹 2 · B타입 조건 분기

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

const TAB_ACCENT = "#1d4ed8";
const C_START = "#226bef";
const C_END = "#111";
const C_ARROW = "#374151";
const C_DATA = "#9ca3af";
const C_BORDER = "#555";

const L3_ITEMS: RpItem[] = [
  { num: "2.3.1", title: "프로젝트 멤버 관리", description: "프로젝트에 멤버를 초대·제거하고, 고객사 담당자를 연결하며 멤버 목록을 관리합니다.", actions: ["이메일 초대 또는 계정 검색을 통한 멤버 초대", "멤버 제거 및 고객사 담당자 계정 연결 설정"], ...rpTypeMeta("screen") },
  { num: "2.3.2", title: "역할 및 권한 설정", description: "프로젝트 내 역할(프로젝트 오너/승인권자/처리 담당자/요청자)을 정의하고 멤버별 역할을 부여합니다.", actions: ["역할별 권한 범위 정의 (접근 메뉴·기능 설정)", "멤버별 역할 할당 및 변경 이력 저장"], ...rpTypeMeta("screen") },
  { num: "2.3.3", title: "고객사 프로젝트 내 권한 관리", description: "고객사 관리자가 소속 프로젝트 내에서 자사 직원의 역할·권한을 관리합니다. 프로젝트 테넌트 내에서만 격리되어 동작하며, 전사 설정에는 접근할 수 없습니다.", actions: ["소속 고객사 직원의 프로젝트 역할 부여 및 변경", "고객사 테넌트 내 권한 변경 이력 저장 (전사 설정 접근 불가)"], ...rpTypeMeta("screen"), tag: "고객사 전용", tagColor: "#0f766e", tagBg: "rgba(15,118,110,0.08)" },
];

function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW; const h = cp(22);
  return (<div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none"><line x1="6" y1="0" x2="6" y2={h - 8} stroke={color} strokeWidth="2.5" strokeDasharray={dashed ? "4 3" : undefined} /><path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={color} /></svg></div>);
}

function FlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const inactiveBg = "#fff";
  return (
    <div onClick={onClick} style={{ borderRadius: 9999, background: active ? "rgba(29,78,216,0.07)" : inactiveBg, border: `${cp(1.5)}px solid ${active ? TAB_ACCENT : C_BORDER}`, padding: `${cp(9)}px ${cp(18)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3), cursor: "pointer", width: cp(200), boxSizing: "border-box", boxShadow: active ? `0 0 0 ${cp(3)}px rgba(29,78,216,0.12)` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`, transition: "all 0.18s ease" }}>
      <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: active ? TAB_ACCENT : "#111", textAlign: "center", lineHeight: 1.3, whiteSpace: "nowrap" }}>{item.title}</p>
      <div style={{ display: "flex", gap: cp(4), alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), color: C_DATA }}>{item.num}</span>
        {item.tag && <span style={{ fontFamily: FN, fontSize: cp(7), color: item.tagColor ?? C_DATA, background: item.tagBg ?? "rgba(156,163,175,0.1)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20), whiteSpace: "nowrap" }}>{item.tag}</span>}
      </div>
    </div>
  );
}

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{ flex: 1, minWidth: 0, height: "100%", background: "#fdfdfd", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `${cp(16)}px`, overflow: "hidden" }}>
      <div style={{ marginBottom: cp(14), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(29,78,216,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>2.3 권한 및 멤버 관리</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(10)}px ${cp(28)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>프로세스 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>2.3 권한 및 멤버 관리</p>
        </div>
        <ArrowDown />
        {/* 분기 노드 */}
        <div style={{ borderRadius: 9999, background: "#fff", border: `${cp(1.5)}px dashed ${C_BORDER}`, padding: `${cp(8)}px ${cp(18)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 600, color: "#374151", whiteSpace: "nowrap" }}>계정 유형 확인</p>
        </div>
        {/* 2-way 분기 */}
        <div style={{ display: "flex", gap: cp(30), marginTop: cp(8), alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ fontFamily: FN, fontSize: cp(8), color: C_DATA, marginBottom: cp(4) }}>프로젝트 오너</span>
            <ArrowDown />
            <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
            <ArrowDown />
            <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ fontFamily: FN, fontSize: cp(8), color: C_DATA, marginBottom: cp(4) }}>고객사 관리자</span>
            <ArrowDown />
            <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
          </div>
        </div>
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(10)}px ${cp(28)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>권한 설정 완료</p>
        </div>
      </div>
      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(14), letterSpacing: "0.3px" }}>세부 프로세스 정의 →</p>
    </div>
  );
}

export default function Process_2_3_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>2. 프로젝트 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>2.3 권한 및 멤버 관리</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 권한/멤버</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>프로젝트 오너가 멤버를 초대하고 역할을 부여하며, 고객사 관리자가 소속 회사 직원의 권한을 독립적으로 관리하는 프로세스입니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="프로젝트 오너 / 고객사 관리자" version="v1.0 - 2026.03.16" screen="멤버 관리 화면 / 역할 설정 화면" description="프로젝트 오너는 멤버를 초대·제거하고 역할을 부여합니다. 고객사 계정은 자사 소속 직원의 역할과 권한을 프로젝트 테넌트 내에서 격리하여 독립적으로 관리합니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
