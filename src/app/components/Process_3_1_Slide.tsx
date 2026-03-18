// Process_3_1_Slide.tsx
// "3.1. 대시보드 및 요청 조회" — 그룹 3 · B타입 역할별 분기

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
  { num: "3.1.1a", title: "[총괄 관리자] 통합 대시보드 조회", description: "전체 프로젝트의 티켓 현황, SLA 달성률, 처리 지연 건을 통합 모니터링합니다.", actions: ["전체 프로젝트 티켓 현황 및 상태별 분포 조회", "SLA 달성률 및 처리 지연 위험 건 플래그 확인"], ...rpTypeMeta("screen"), tag: "총괄 관리자", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "3.1.1b", title: "[처리 담당자] 담당 티켓 워크스페이스 조회", description: "본인에게 배정된 티켓 목록을 우선순위별로 정렬하고 처리 기한을 확인합니다.", actions: ["배정된 티켓 우선순위별 정렬 및 필터링", "처리 기한 임박 티켓 하이라이트 및 상세 보기 진입"], ...rpTypeMeta("screen"), tag: "처리 담당자", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "3.1.1c", title: "[프로젝트 오너] KPI 대시보드 조회", description: "해당 프로젝트의 처리율, 평균 해결 시간, 카테고리별 분포를 조회합니다.", actions: ["프로젝트 단위 처리율·평균 해결 시간 KPI 조회", "카테고리별 티켓 분포 및 월별 추이 차트 확인"], ...rpTypeMeta("screen"), tag: "프로젝트 오너", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "3.1.1d", title: "고객사 전용 대시보드 조회", description: "소속 고객사 프로젝트의 티켓 현황 및 SLA를 모니터링합니다. 타사 데이터는 격리되어 접근 불가합니다.", actions: ["소속 고객사 프로젝트 티켓 상태 현황 조회", "SLA 달성 현황 확인 (타 고객사 데이터 완전 격리)"], ...rpTypeMeta("screen"), tag: "고객사 전용", tagColor: "#0f766e", tagBg: "rgba(15,118,110,0.08)" },
  { num: "3.1.2", title: "내 요청 내역(SR) 추적", description: "본인이 등록한 SR의 처리 상태, 담당자, 진행률을 실시간으로 조회합니다.", actions: ["본인 등록 SR 목록 및 상태별 필터링", "SR 상세 조회 (담당자·처리 경과·예상 완료일 확인)"], ...rpTypeMeta("screen") },
  { num: "3.1.3", title: "실시간 SLA 현황 집계", description: "프로젝트별 SLA 임계치를 자동으로 산출하고 위반 임박 건에 플래그를 처리합니다.", actions: ["전체 티켓 SLA 잔여 시간 실시간 계산 및 갱신", "SLA 위반 임박(80% 소진) 건 자동 플래그 및 담당자 알림"], ...rpTypeMeta("backend") },
];

function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW; const h = cp(22);
  return (<div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none"><line x1="6" y1="0" x2="6" y2={h - 8} stroke={color} strokeWidth="2.5" strokeDasharray={dashed ? "4 3" : undefined} /><path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={color} /></svg></div>);
}

function FlowNode({ item, active, onClick, small }: { item: RpItem; active: boolean; onClick: () => void; small?: boolean }) {
  const isBackend = item.typeLabel === "백엔드";
  const inactiveBg = isBackend ? "#f0f0f0" : "#fff";
  return (
    <div onClick={onClick} style={{ borderRadius: 9999, background: active ? "rgba(15,118,110,0.07)" : inactiveBg, border: `${cp(1.5)}px solid ${active ? TAB_ACCENT : C_BORDER}`, padding: `${cp(small ? 6 : 9)}px ${cp(small ? 12 : 18)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), cursor: "pointer", width: small ? cp(150) : cp(180), boxSizing: "border-box", boxShadow: active ? `0 0 0 ${cp(3)}px rgba(15,118,110,0.12)` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`, transition: "all 0.18s ease" }}>
      <p style={{ fontFamily: FN, fontSize: cp(small ? 9 : 10), fontWeight: 700, color: active ? TAB_ACCENT : "#111", textAlign: "center", lineHeight: 1.3 }}>{item.title}</p>
      <span style={{ fontFamily: FM, fontSize: cp(7.5), color: C_DATA }}>{item.num}</span>
    </div>
  );
}

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{ flex: 1, minWidth: 0, height: "100%", background: "#fdfdfd", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `${cp(10)}px`, overflow: "hidden" }}>
      <div style={{ marginBottom: cp(10), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(15,118,110,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>3.1 대시보드 및 요청 조회</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(8)}px ${cp(22)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>대시보드 접속</p>
          <p style={{ fontFamily: FM, fontSize: cp(8), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>3.1 대시보드 및 요청 조회</p>
        </div>
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: "#fff", border: `${cp(1.5)}px dashed ${C_BORDER}`, padding: `${cp(6)}px ${cp(14)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(9), fontWeight: 600, color: "#374151", whiteSpace: "nowrap" }}>역할(Role) 확인</p>
        </div>
        {/* 분기 */}
        <div style={{ display: "flex", gap: cp(10), marginTop: cp(6), alignItems: "flex-start" }}>
          {[
            { label: "총괄 관리자", idx: 0 },
            { label: "처리 담당자", idx: 1 },
            { label: "프로젝트 오너", idx: 2 },
            { label: "고객사 계정", idx: 3 },
            { label: "일반 계정", idx: 4 },
          ].map((b) => (
            <div key={b.idx} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: FN, fontSize: cp(7), color: C_DATA, marginBottom: cp(3) }}>{b.label}</span>
              <ArrowDown />
              <FlowNode item={L3_ITEMS[b.idx]} active={selected === b.idx} onClick={() => onSelect(b.idx)} small />
            </div>
          ))}
        </div>
        <ArrowDown />
        {/* 병렬 백엔드 */}
        <FlowNode item={L3_ITEMS[5]} active={selected === 5} onClick={() => onSelect(5)} />
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(8)}px ${cp(22)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>조회 완료</p>
        </div>
      </div>
    </div>
  );
}

export default function Process_3_1_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>3.1 대시보드 및 요청 조회</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 대시보드 및 요청 조회</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>계정 역할에 따라 각자에게 최적화된 대시보드가 렌더링되며, 티켓 현황·SLA·KPI를 실시간으로 모니터링합니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="역할별 분기 (총괄 관리자 / 처리 담당자 / 프로젝트 오너 / 고객사 / 일반)" version="v1.0 - 2026.03.16" screen="관리자 통합 대시보드 / 고객사 격리 대시보드 / 내 요청 목록 뷰" description="접속한 계정의 역할에 따라 서로 다른 대시보드가 렌더링됩니다. 총괄 관리자는 전체 프로젝트 현황을, 처리 담당자는 본인 담당 티켓을, 프로젝트 오너는 KPI를, 고객사는 격리된 자사 현황을, 일반 계정은 본인 SR 내역을 조회합니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
