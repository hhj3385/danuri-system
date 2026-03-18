// Process_4_2_Slide.tsx
// "4.2. 변경 승인 (CAB/ECAB)" — 그룹 4 · C타입 혼합 (3-way + 반려 Loop-back)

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
const C_LIFECYCLE = "#d97706";

const L3_ITEMS: RpItem[] = [
  { num: "4.2.1a", title: "표준 변경 자동 승인", description: "사전 정의된 표준 변경 유형은 CAB 없이 시스템이 자동 승인 처리합니다.", actions: ["사전 등록된 표준 변경 유형 여부 자동 검증", "자동 승인 처리 및 상태값 'Approved' 전환 + 담당자 알림"], ...rpTypeMeta("backend"), tag: "자동 승인", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "4.2.1b", title: "[승인권자] 일반 변경 CAB 승인", description: "변경자문위원회(CAB) 심의를 통해 승인·조건부 승인·반려를 결정합니다.", actions: ["변경 계획서·영향도·롤백 계획 검토 및 CAB 심의", "승인/조건부 승인/반려 결정 및 의견 기록"], ...rpTypeMeta("screen"), tag: "CAB", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "4.2.1c", title: "[승인권자] 긴급 변경 ECAB 우회 승인", description: "장애·긴급 복구 상황에서 ECAB 긴급 승인 프로세스를 진행합니다. 1인 이상 승인권자 필수입니다.", actions: ["긴급 변경 사유 및 영향 범위 신속 검토", "1인 이상 승인권자 긴급 승인 처리 (사후 CAB 보고 예정 메모)"], ...rpTypeMeta("screen"), tag: "ECAB", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "4.2.2", title: "승인/반려 결정 및 이력 저장", description: "승인·반려 결과를 Append-only DB에 저장하고 결정 알림을 자동 발송합니다. 반려 시 롤백 트리거가 실행됩니다.", actions: ["승인/반려 결과 Append-only DB 저장 및 결정 알림 발송", "반려 시 상태값 'Rejected' 전환 + 4.1 롤백 트리거 실행 + 보정 요청 알림"], ...rpTypeMeta("backend"), tag: "Lifecycle", tagColor: C_LIFECYCLE, tagBg: "rgba(217,119,6,0.1)", stateManagement: true, stateLabel: "승인 이력 불변 기록 (Append-only)", stateText: "승인/반려 결과가 불변 기록으로 저장됩니다.", note: "반려 시 4.1 변경 계획 수립으로 롤백되어 계획 재수립" },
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
  const activeBg = isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(180,83,9,0.07)";
  const activeGlow = isLifecycle ? "rgba(217,119,6,0.12)" : "rgba(180,83,9,0.12)";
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
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(180,83,9,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>4.2 변경 승인 (CAB/ECAB)</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(8)}px ${cp(22)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>승인 프로세스 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(8), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>4.2 변경 승인</p>
        </div>
        <ArrowDown />
        {/* 3-way 분기 */}
        <div style={{ display: "flex", gap: cp(14), alignItems: "flex-start" }}>
          {[
            { label: "표준 트랙", idx: 0 },
            { label: "일반 트랙", idx: 1 },
            { label: "긴급 트랙", idx: 2 },
          ].map((b) => (
            <div key={b.idx} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: FN, fontSize: cp(7.5), color: C_DATA, marginBottom: cp(3) }}>{b.label}</span>
              <ArrowDown />
              <FlowNode item={L3_ITEMS[b.idx]} active={selected === b.idx} onClick={() => onSelect(b.idx)} />
            </div>
          ))}
        </div>
        <ArrowDown />
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(8)}px ${cp(22)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>승인 완료 → 4.3 작업 수행</p>
        </div>
      </div>
    </div>
  );
}

export default function Process_4_2_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>4.2 변경 승인 (CAB/ECAB)</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 변경 승인 및 라우팅</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>트랙에 따라 표준 변경은 자동 승인, 일반 변경은 CAB 심의, 긴급 변경은 ECAB 우회 승인으로 처리되며 반려 시 4.1로 롤백됩니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="시스템 (표준 트랙) / 승인권자 (일반·긴급 트랙)" version="v1.0 - 2026.03.16" screen="승인 대기함 화면 / CAB 심의 화면 / ECAB 긴급 승인 화면" description="표준 변경은 시스템이 자동 승인하고, 일반 변경은 CAB 심의를, 긴급 변경은 ECAB 우회 승인을 진행합니다. 반려 시 상태값 'Rejected'로 전환되며 4.1 변경 계획 수립으로 롤백됩니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
