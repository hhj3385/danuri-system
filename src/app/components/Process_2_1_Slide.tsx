// Process_2_1_Slide.tsx
// "2.1. 프로젝트 초기 설정" — 그룹 2 · A타입 단순 직렬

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
const C_LIFECYCLE = "#d97706";

const L3_ITEMS: RpItem[] = [
  {
    num: "2.1.1", title: "신규 프로젝트 생성",
    description: "신규 프로젝트(워크스페이스)를 생성하고 프로젝트 오너를 지정합니다.",
    actions: ["프로젝트 생성 버튼 클릭 및 프로젝트 유형 선택", "프로젝트 오너 지정 (사내 임직원 중 선택)"],
    ...rpTypeMeta("screen"),
  },
  {
    num: "2.1.2", title: "프로젝트 기본 설정",
    description: "프로젝트명·설명·기간·고객사 매핑 등 기본 메타데이터를 설정합니다.",
    actions: ["프로젝트명, 설명, 운영 기간 입력", "연결할 고객사 선택 및 매핑 설정"],
    ...rpTypeMeta("screen"),
  },
  {
    num: "2.1.3", title: "프로젝트 DB 등록",
    description: "프로젝트 생성 완료 후 시스템이 DB에 등록하고 프로젝트 고유 ID를 자동 발번합니다.",
    actions: ["프로젝트 정보 DB 저장 및 고유 프로젝트 ID 자동 발번", "프로젝트 생성 완료 알림 프로젝트 오너에게 발송"],
    ...rpTypeMeta("backend"),
    tag: "Lifecycle", tagColor: C_LIFECYCLE, tagBg: "rgba(217,119,6,0.1)",
    stateManagement: true,
    stateLabel: "프로젝트 생애주기 시작 (Immutable Record)",
    stateText: "프로젝트가 DB에 등록되어 생애주기가 시작됩니다.",
    note: "등록 완료 후 2.2 프로젝트 환경 설정으로 전이",
  },
];

function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW; const h = cp(22);
  return (<div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none"><line x1="6" y1="0" x2="6" y2={h - 8} stroke={color} strokeWidth="2.5" strokeDasharray={dashed ? "4 3" : undefined} /><path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={color} /></svg></div>);
}

function FlowAutoTransition({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <ArrowDown dashed />
      <div style={{ background: "rgba(34,107,239,0.04)", border: `${cp(1)}px dashed rgba(34,107,239,0.28)`, borderRadius: cp(20), padding: `${cp(5)}px ${cp(16)}px`, display: "flex", alignItems: "center", gap: cp(6), maxWidth: cp(420) }}>
        <div style={{ width: cp(5), height: cp(5), borderRadius: "50%", background: C_START, flexShrink: 0, boxShadow: `0 0 0 ${cp(2)}px rgba(34,107,239,0.18)` }} />
        <p style={{ fontFamily: FN, fontSize: cp(9), color: "#1d4ed8", lineHeight: 1.5 }}>{label}</p>
      </div>
    </div>
  );
}

function FlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isBackend = item.typeLabel === "백엔드";
  const isLifecycle = item.tag === "Lifecycle";
  const inactiveBg = isBackend || isLifecycle ? "#f0f0f0" : "#fff";
  const borderStyle = isLifecycle ? "dashed" : "solid";
  const activeBorder = isLifecycle ? C_LIFECYCLE : TAB_ACCENT;
  const activeBg = isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(29,78,216,0.07)";
  const activeGlow = isLifecycle ? "rgba(217,119,6,0.12)" : "rgba(29,78,216,0.12)";

  return (
    <div onClick={onClick} style={{ borderRadius: 9999, background: active ? activeBg : inactiveBg, border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`, padding: `${cp(9)}px ${cp(18)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3), cursor: "pointer", width: cp(200), boxSizing: "border-box", boxShadow: active ? `0 0 0 ${cp(3)}px ${activeGlow}` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`, transition: "all 0.18s ease" }}>
      <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: active ? activeBorder : "#111", textAlign: "center", lineHeight: 1.3, whiteSpace: "nowrap" }}>{item.title}</p>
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
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(29,78,216,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>2.1 프로젝트 초기 설정</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(10)}px ${cp(28)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>프로세스 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>2.1 프로젝트 초기 설정</p>
        </div>
        {L3_ITEMS.map((item, i) => (
          <React.Fragment key={i}>
            <ArrowDown />
            <FlowNode item={item} active={selected === i} onClick={() => onSelect(i)} />
          </React.Fragment>
        ))}
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(10)}px ${cp(28)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>프로젝트 등록 완료</p>
        </div>
        <FlowAutoTransition label="등록 완료 후 2.2 프로젝트 환경 설정으로 자동 전이" />
      </div>
      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(14), letterSpacing: "0.3px" }}>세부 프로세스 정의 →</p>
    </div>
  );
}

export default function Process_2_1_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>2.1 프로젝트 초기 설정</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 프로젝트 초기 설정</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>최고 관리자가 신규 프로젝트(워크스페이스)를 생성하고, 기본 메타데이터를 설정하면 시스템이 DB에 등록하고 고유 ID를 발번합니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="최고 관리자 / 시스템" version="v1.0 - 2026.03.16" screen="프로젝트 관리 화면 / 신규 프로젝트 생성 화면" description="최고 관리자가 신규 프로젝트(워크스페이스)를 생성하고 기본 메타데이터를 입력하면, 시스템이 DB에 자동 등록하고 프로젝트 고유 ID를 발번합니다. 프로젝트 오너 지정이 이 단계에서 이루어집니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
