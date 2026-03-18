// Process_4_1_Slide.tsx
// "4.1. 변경 계획 수립" — 그룹 4 · B타입 3-트랙 라우팅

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

const TAB_ACCENT = "#b45309";
const C_START = "#226bef";
const C_END = "#111";
const C_ARROW = "#374151";
const C_DATA = "#9ca3af";
const C_BORDER = "#555";

const L3_ITEMS: RpItem[] = [
  { num: "4.1.1", title: "[처리 담당자] 변경 대상 지정 및 시나리오 등록", description: "변경 대상 CI·시스템을 선택하고 작업 계획서와 일정을 등록합니다.", actions: ["변경 대상 CI/서비스 선택 및 변경 영향 범위 기술", "작업 단계별 시나리오 및 예상 작업 소요 시간·일정 등록"], ...rpTypeMeta("screen"), tag: "처리 담당자", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "4.1.2", title: "[처리 담당자] 영향도/긴급도 평가 및 롤백 계획", description: "영향도·긴급도를 독립 평가하고 실패 시 롤백 체크리스트를 작성합니다.", actions: ["영향도(서비스 영향 범위)·긴급도(업무 중단 시간) 독립 평가", "롤백 절차 체크리스트 작성 및 롤백 실행 조건 정의"], ...rpTypeMeta("screen"), tag: "처리 담당자", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "4.1.3", title: "위험도 기반 3-트랙 승인 라우팅 판정", description: "영향도×긴급도 조합 매트릭스로 표준/일반/긴급 트랙을 자동 분기 판정합니다.", actions: ["영향도×긴급도 매트릭스 계산 및 트랙(표준/일반/긴급) 자동 분류", "해당 트랙 승인 대기 큐로 자동 이동 및 관련자 알림 발송"], ...rpTypeMeta("backend"), tag: "자동 라우팅", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
];

function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW; const h = cp(22);
  return (<div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none"><line x1="6" y1="0" x2="6" y2={h - 8} stroke={color} strokeWidth="2.5" strokeDasharray={dashed ? "4 3" : undefined} /><path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={color} /></svg></div>);
}

function FlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isBackend = item.typeLabel === "백엔드";
  const inactiveBg = isBackend ? "#f0f0f0" : "#fff";
  return (
    <div onClick={onClick} style={{ borderRadius: 9999, background: active ? "rgba(180,83,9,0.07)" : inactiveBg, border: `${cp(1.5)}px solid ${active ? TAB_ACCENT : C_BORDER}`, padding: `${cp(9)}px ${cp(18)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3), cursor: "pointer", width: cp(220), boxSizing: "border-box", boxShadow: active ? `0 0 0 ${cp(3)}px rgba(180,83,9,0.12)` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`, transition: "all 0.18s ease" }}>
      <p style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 700, color: active ? TAB_ACCENT : "#111", textAlign: "center", lineHeight: 1.3 }}>{item.title}</p>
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
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(180,83,9,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>4.1 변경 계획 수립</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(10)}px ${cp(28)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>변경 계획 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>4.1 변경 계획 수립</p>
        </div>
        <ArrowDown />
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />
        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />
        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown />
        {/* 3-트랙 분기 결과 */}
        <div style={{ display: "flex", gap: cp(16), alignItems: "center" }}>
          {["표준 트랙 → 자동 승인", "일반 트랙 → CAB 승인", "긴급 트랙 → ECAB 승인"].map((label, i) => (
            <span key={i} style={{ fontFamily: FN, fontSize: cp(8), color: "#374151", background: "#f8f9fa", padding: `${cp(3)}px ${cp(8)}px`, borderRadius: cp(6), border: `${cp(0.5)}px solid #e5e7eb` }}>{label}</span>
          ))}
        </div>
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(10)}px ${cp(28)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>3-트랙 분기 완료 (승인 대기)</p>
        </div>
      </div>
      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(14), letterSpacing: "0.3px" }}>세부 프로세스 정의 →</p>
    </div>
  );
}

export default function Process_4_1_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>4. 변경 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>4.1 변경 계획 수립</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 변경 계획 및 리스크 평가</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>처리 담당자가 변경 대상과 시나리오를 등록하고 롤백 계획을 수립하면, 시스템이 영향도×긴급도 기반으로 3-트랙 승인 경로를 자동 판정합니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="처리 담당자 / 시스템" version="v1.0 - 2026.03.16" screen="변경 계획 등록 화면 / 트랙별 승인 대기함" description="처리 담당자가 변경 대상 CI·시스템을 지정하고 작업 계획서를 작성하며 롤백 체크리스트를 포함한 리스크 평가를 수행합니다. 완료 후 시스템이 영향도×긴급도 매트릭스 기반으로 표준/일반/긴급 3-트랙 승인 경로를 자동 판정합니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
