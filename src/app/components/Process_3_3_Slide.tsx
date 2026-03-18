// Process_3_3_Slide.tsx
// "3.3. 티켓 접수 및 분류" — 그룹 3 · C타입 혼합 (AI 분류 + 병렬 검토)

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
  { num: "3.3.1", title: "1차 키워드 매칭 + 2차 LLM 자동 분류", description: "접수된 SR에 대해 1차 키워드 매칭(Bypass)과 2차 LLM 추론(2-Layer) 방식으로 카테고리·유형·우선순위를 AI가 자동 판정합니다.", actions: ["1차: 사전 정의 키워드 매칭으로 명확한 케이스 즉시 분류", "2차: LLM 기반 의미 추론으로 복합·모호한 케이스 분류 및 신뢰도 점수 산출"], ...rpTypeMeta("backend"), tag: "AI", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "3.3.2a", title: "[처리 담당자] 분류 결과 검토 및 보정", description: "AI 분류 결과를 확인하고 카테고리·우선순위를 수동으로 조정합니다.", actions: ["AI 분류 결과(카테고리·우선순위·신뢰도) 검토", "부정확한 분류 항목 수동 보정 및 보정 사유 입력"], ...rpTypeMeta("screen"), tag: "처리 담당자", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "3.3.2b", title: "[프로젝트 오너] 우선순위 독립 평가", description: "AI 판정이 부적절한 경우 영향도·긴급도를 독립 평가하여 우선순위를 Override합니다.", actions: ["영향도(Impact)·긴급도(Urgency) 독립 평가 입력", "우선순위 Override 및 조정 근거 기록"], ...rpTypeMeta("screen"), tag: "프로젝트 오너", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "3.3.2c", title: "고객사 분류 결과 확인", description: "소속 프로젝트 내 티켓 분류 결과를 조회합니다. 수정 권한은 없으며 읽기 전용입니다.", actions: ["소속 고객사 티켓 분류 결과 조회 (카테고리·우선순위 확인)", "분류 결과에 대한 피드백 메모 작성 (수정 불가, 메모만 가능)"], ...rpTypeMeta("screen"), tag: "고객사 전용", tagColor: "#0f766e", tagBg: "rgba(15,118,110,0.08)" },
  { num: "3.3.3", title: "분류 이력 Append-only 자동 저장", description: "분류 및 보정 이력을 단방향 메모(DB)로 자동 기록합니다. 수정·삭제가 불가능하며 데이터 불변성 원칙이 적용됩니다.", actions: ["AI 분류 결과·수동 보정 내역 전체 Append-only DB 기록", "타임스탬프·변경자·변경 사유 포함 이력 체인 구성"], ...rpTypeMeta("backend"), tag: "Lifecycle", tagColor: C_LIFECYCLE, tagBg: "rgba(217,119,6,0.1)", stateManagement: true, stateLabel: "분류 이력 불변 기록 (Append-only)", stateText: "모든 분류/보정 이력이 불변 기록으로 저장됩니다." },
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
    <div onClick={onClick} style={{ borderRadius: 9999, background: active ? activeBg : inactiveBg, border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`, padding: `${cp(7)}px ${cp(14)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), cursor: "pointer", width: cp(180), boxSizing: "border-box", boxShadow: active ? `0 0 0 ${cp(3)}px ${activeGlow}` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`, transition: "all 0.18s ease" }}>
      <p style={{ fontFamily: FN, fontSize: cp(9.5), fontWeight: 700, color: active ? activeBorder : "#111", textAlign: "center", lineHeight: 1.3 }}>{item.title}</p>
      <div style={{ display: "flex", gap: cp(4), alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(7.5), color: C_DATA }}>{item.num}</span>
        {item.tag && <span style={{ fontFamily: FN, fontSize: cp(6.5), color: item.tagColor ?? C_DATA, background: item.tagBg ?? "rgba(156,163,175,0.1)", padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20), whiteSpace: "nowrap" }}>{item.tag}</span>}
      </div>
    </div>
  );
}

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{ flex: 1, minWidth: 0, height: "100%", background: "#fdfdfd", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `${cp(10)}px`, overflow: "hidden" }}>
      <div style={{ marginBottom: cp(10), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(15,118,110,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>3.3 티켓 접수 및 분류</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(8)}px ${cp(22)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>프로세스 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(8), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>3.3 티켓 접수 및 분류</p>
        </div>
        <ArrowDown />
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />
        {/* 병렬 검토 분기 */}
        <div style={{ display: "flex", gap: cp(12), alignItems: "flex-start" }}>
          {[
            { label: "처리 담당자", idx: 1 },
            { label: "프로젝트 오너", idx: 2 },
            { label: "고객사 계정", idx: 3 },
          ].map((b) => (
            <div key={b.idx} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: FN, fontSize: cp(7), color: C_DATA, marginBottom: cp(3) }}>{b.label}</span>
              <ArrowDown />
              <FlowNode item={L3_ITEMS[b.idx]} active={selected === b.idx} onClick={() => onSelect(b.idx)} />
            </div>
          ))}
        </div>
        <ArrowDown />
        <FlowNode item={L3_ITEMS[4]} active={selected === 4} onClick={() => onSelect(4)} />
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(8)}px ${cp(22)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>분류 완료 (이력 저장)</p>
        </div>
      </div>
    </div>
  );
}

export default function Process_3_3_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>3.3 티켓 접수 및 분류</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— AI 티켓 분류</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>1차 키워드 매칭과 2차 LLM 추론으로 AI가 자동 분류하며, 처리 담당자·프로젝트 오너가 결과를 검토·보정하고 분류 이력은 단방향으로 자동 저장됩니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="시스템 (AI) / 처리 담당자 / 프로젝트 오너" version="v1.0 - 2026.03.16" screen="티켓 분류 검토 화면 / AI 분류 결과 화면" description="시스템이 1차 키워드 매칭과 2차 LLM 추론으로 카테고리·유형·우선순위를 자동 판정합니다. 처리 담당자와 프로젝트 오너가 결과를 검토하고 필요시 수동 보정합니다. 모든 분류/보정 이력은 Append-only로 자동 저장됩니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
