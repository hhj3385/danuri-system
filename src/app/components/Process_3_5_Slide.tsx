// Process_3_5_Slide.tsx
// "3.5. 티켓 처리 및 종료" — 그룹 3 · C타입 혼합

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
const C_LIFECYCLE = "#d97706";

const L3_ITEMS: RpItem[] = [
  { num: "3.5.1", title: "[처리 담당자] 단순 요청 조치 및 답변 등록", description: "할당된 티켓에 대해 조치 사항을 기록하고 요청자에게 답변을 전달합니다. 단방향 메모 UI로 작성하여 수정이 불가합니다.", actions: ["조치 사항 및 해결 방법 단방향 메모 형식으로 기록", "요청자에게 처리 결과 답변 전달 및 첨부 산출물 업로드"], ...rpTypeMeta("screen"), tag: "처리 담당자", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "3.5.2a", title: "요청자 조치 결과 확인 (고객사)", description: "고객사 담당자가 처리 결과를 확인하고 수용·반려 피드백을 제출합니다.", actions: ["처리 결과 내용 검토 및 수용/반려 선택", "반려 시 반려 사유 입력 및 재처리 요청"], ...rpTypeMeta("screen"), tag: "고객사 전용", tagColor: "#0f766e", tagBg: "rgba(15,118,110,0.08)" },
  { num: "3.5.2b", title: "요청자 조치 결과 확인 및 만족도 평가", description: "처리 결과를 수용·반려하고 서비스 만족도 평가를 제출합니다.", actions: ["처리 결과 수용/반려 선택 및 만족도 점수 입력", "만족도 평가 의견 작성 및 제출"], ...rpTypeMeta("screen") },
  { num: "3.5.3", title: "티켓 종료 처리 및 상태값 변경", description: "종료 이력을 Append-only로 저장하고 상태값을 'Closed'로 전환합니다. 만족도 통계를 집계하며, 변경 관리가 필요한 경우 4.1로 이관됩니다.", actions: ["상태값 'Closed' 전환 및 종료 이력 Append-only 저장", "만족도 통계 집계 반영 및 필요 시 4.1 변경 관리 이관 트리거"], ...rpTypeMeta("backend"), tag: "Lifecycle", tagColor: C_LIFECYCLE, tagBg: "rgba(217,119,6,0.1)", stateManagement: true, stateLabel: "단방향 생애주기 종료 (Closed)", stateText: "티켓이 종료되어 생애주기가 마감됩니다.", note: "복잡한 변경 건 식별 시 4.1 변경 계획 수립으로 자동 이관" },
];

function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW; const h = cp(22);
  return (<div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none"><line x1="6" y1="0" x2="6" y2={h - 8} stroke={color} strokeWidth="2.5" strokeDasharray={dashed ? "4 3" : undefined} /><path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={color} /></svg></div>);
}

function FlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isBackend = item.typeLabel === "백엔드";
  const isLifecycle = item.tag === "Lifecycle";
  const inactiveBg = isBackend || isLifecycle ? "#f0f0f0" : "#fff";
  const borderStyle = isLifecycle ? "dashed" : "solid";
  const activeBorder = isLifecycle ? C_LIFECYCLE : TAB_ACCENT;
  const activeBg = isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(15,118,110,0.07)";
  const activeGlow = isLifecycle ? "rgba(217,119,6,0.12)" : "rgba(15,118,110,0.12)";
  return (
    <div onClick={onClick} style={{ borderRadius: 9999, background: active ? activeBg : inactiveBg, border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`, padding: `${cp(9)}px ${cp(18)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3), cursor: "pointer", width: cp(200), boxSizing: "border-box", boxShadow: active ? `0 0 0 ${cp(3)}px ${activeGlow}` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`, transition: "all 0.18s ease" }}>
      <p style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 700, color: active ? activeBorder : "#111", textAlign: "center", lineHeight: 1.3 }}>{item.title}</p>
      <div style={{ display: "flex", gap: cp(4), alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), color: C_DATA }}>{item.num}</span>
        {item.tag && <span style={{ fontFamily: FN, fontSize: cp(7), color: item.tagColor ?? C_DATA, background: item.tagBg ?? "rgba(156,163,175,0.1)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20), whiteSpace: "nowrap" }}>{item.tag}</span>}
      </div>
    </div>
  );
}

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{ flex: 1, minWidth: 0, height: "100%", background: "#fdfdfd", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `${cp(12)}px`, overflow: "hidden" }}>
      <div style={{ marginBottom: cp(10), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(15,118,110,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>3.5 티켓 처리 및 종료</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(8)}px ${cp(22)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>프로세스 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(8), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>3.5 티켓 처리 및 종료</p>
        </div>
        <ArrowDown />
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />
        {/* 요청자 역할별 분기 */}
        <div style={{ display: "flex", gap: cp(20), alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ fontFamily: FN, fontSize: cp(7.5), color: C_DATA, marginBottom: cp(3) }}>고객사 계정</span>
            <ArrowDown />
            <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ fontFamily: FN, fontSize: cp(7.5), color: C_DATA, marginBottom: cp(3) }}>일반 계정</span>
            <ArrowDown />
            <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
          </div>
        </div>
        <ArrowDown />
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(8)}px ${cp(22)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>티켓 종료 (Closed) 또는 변경 관리 이관</p>
        </div>
      </div>
    </div>
  );
}

export default function Process_3_5_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>3.5 티켓 처리 및 종료</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 티켓 처리 및 종료</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>처리 담당자가 조치 결과를 등록하면 요청자가 확인하고, 시스템이 티켓을 종료 처리하거나 복잡한 변경 건은 4.1 변경 관리로 이관됩니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="처리 담당자 / 요청자 (고객사/일반) / 시스템" version="v1.0 - 2026.03.16" screen="티켓 상세 처리 화면 / 처리 결과 확인 팝업 / 만족도 평가 모달" description="처리 담당자가 조치 사항을 기록하고 요청자에게 답변을 전달합니다. 고객사 계정은 결과 확인 및 피드백을, 일반 계정은 만족도 평가를 제출합니다. 시스템이 티켓을 종료하거나 복잡한 변경 건은 4.1 변경 관리로 이관됩니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
