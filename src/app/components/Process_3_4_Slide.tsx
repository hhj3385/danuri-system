// Process_3_4_Slide.tsx
// "3.4. 담당자 배정" — 그룹 3 · B타입 조건 분기 (자동/수동)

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

const TAB_ACCENT = "#0f766e";
const C_START = "#226bef";
const C_END = "#111";
const C_ARROW = "#374151";
const C_DATA = "#9ca3af";
const C_BORDER = "#555";

const L3_ITEMS: RpItem[] = [
  { num: "3.4.1", title: "자동 배정 규칙 실행", description: "프로젝트·카테고리 기반으로 사전 설정된 라우팅 규칙에 따라 자동으로 담당자를 매칭합니다.", actions: ["카테고리·우선순위·워크로드 기반 담당자 자동 매칭", "매칭 성공 시 상태값 'Assigned' 자동 전환, 실패 시 수동 배정 대기 큐 이동"], ...rpTypeMeta("backend") },
  { num: "3.4.2", title: "[프로젝트 오너] 수동 담당자 배정 및 이관", description: "자동 배정 실패 또는 재배정이 필요한 경우 수동으로 담당자를 지정하거나 타 프로젝트로 이관합니다.", actions: ["담당자 목록에서 직접 지정 또는 타 팀으로 이관 처리", "배정 사유 및 우선 처리 지시사항 메모 입력"], ...rpTypeMeta("screen") },
  { num: "3.4.3", title: "담당자 할당 알림 자동 발송", description: "배정된 담당자에게 이메일·시스템 알림을 자동으로 전송합니다.", actions: ["배정 담당자 이메일/앱 알림 자동 발송 (티켓 정보·우선순위·기한 포함)", "담당자 개인 워크스페이스에 새 티켓 자동 등록 및 배지 표시"], ...rpTypeMeta("backend") },
];

function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW; const h = cp(22);
  return (<div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none"><line x1="6" y1="0" x2="6" y2={h - 8} stroke={color} strokeWidth="2.5" strokeDasharray={dashed ? "4 3" : undefined} /><path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={color} /></svg></div>);
}

function FlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isBackend = item.typeLabel === "백엔드";
  const inactiveBg = isBackend ? "#f0f0f0" : "#fff";
  return (
    <div onClick={onClick} style={{ borderRadius: 9999, background: active ? "rgba(15,118,110,0.07)" : inactiveBg, border: `${cp(1.5)}px solid ${active ? TAB_ACCENT : C_BORDER}`, padding: `${cp(9)}px ${cp(18)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3), cursor: "pointer", width: cp(200), boxSizing: "border-box", boxShadow: active ? `0 0 0 ${cp(3)}px rgba(15,118,110,0.12)` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`, transition: "all 0.18s ease" }}>
      <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: active ? TAB_ACCENT : "#111", textAlign: "center", lineHeight: 1.3 }}>{item.title}</p>
      <span style={{ fontFamily: FM, fontSize: cp(8.5), color: C_DATA }}>{item.num}</span>
    </div>
  );
}

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{ flex: 1, minWidth: 0, height: "100%", background: "#fdfdfd", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `${cp(16)}px`, overflow: "hidden" }}>
      <div style={{ marginBottom: cp(14), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(15,118,110,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>3.4 담당자 배정</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(10)}px ${cp(28)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>프로세스 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>3.4 담당자 배정</p>
        </div>
        <ArrowDown />
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />
        {/* 분기: 성공/실패 */}
        <div style={{ borderRadius: 9999, background: "#fff", border: `${cp(1.5)}px dashed ${C_BORDER}`, padding: `${cp(8)}px ${cp(18)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 600, color: "#374151", whiteSpace: "nowrap" }}>자동 배정 성공 여부</p>
        </div>
        <div style={{ display: "flex", gap: cp(30), marginTop: cp(8), alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ fontFamily: FN, fontSize: cp(8), color: C_DATA, marginBottom: cp(4) }}>성공</span>
            <ArrowDown />
            <span style={{ fontFamily: FN, fontSize: cp(8), color: "#374151", background: "#f8f9fa", padding: `${cp(3)}px ${cp(8)}px`, borderRadius: cp(6) }}>→ 알림 발송</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ fontFamily: FN, fontSize: cp(8), color: C_DATA, marginBottom: cp(4) }}>실패</span>
            <ArrowDown />
            <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
          </div>
        </div>
        <ArrowDown />
        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(10)}px ${cp(28)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>배정 완료 (Assigned)</p>
        </div>
      </div>
      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(14), letterSpacing: "0.3px" }}>세부 프로세스 정의 →</p>
    </div>
  );
}

export default function Process_3_4_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>3. 인시던트/요청(SR) 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>3.4 담당자 배정</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 담당자 배정</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>시스템이 라우팅 규칙으로 담당자를 자동 배정하며, 실패 시 프로젝트 오너가 수동으로 배정하고 담당자에게 알림이 자동 발송됩니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="시스템 / 프로젝트 오너" version="v1.0 - 2026.03.16" screen="담당자 배정 화면 / 담당자 개인 워크스페이스" description="사전 설정된 라우팅 규칙에 따라 시스템이 자동으로 담당자를 배정합니다. 자동 배정이 실패하거나 재배정이 필요한 경우 프로젝트 오너가 수동으로 지정합니다. 배정 완료 시 담당자에게 알림이 자동 발송됩니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
