// Process_3_2_Slide.tsx
// "3.2. 서비스 요청(SR) 등록" — 그룹 3 · B타입 3-way 분기 + 합류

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
  { num: "3.2.1a", title: "포털 간편 SR 등록", description: "카테고리 선택 → 제목/상세 입력 → 첨부파일 업로드 순서로 포털에서 간편하게 SR을 접수합니다.", actions: ["카테고리·유형 선택 및 요청 제목·상세 내용 작성", "스크린샷·첨부파일 업로드 후 등록 제출"], ...rpTypeMeta("screen") },
  { num: "3.2.1b", title: "위젯 SR 등록", description: "외부 웹사이트에 임베디드된 위젯을 통해 간소화된 SR을 접수합니다.", actions: ["위젯에서 요청 유형 선택 및 간략 내용 입력", "위젯 제출 후 접수 완료 안내 메시지 확인"], ...rpTypeMeta("screen") },
  { num: "3.2.2", title: "[처리 담당자] 내부 임직원 대리 접수", description: "전화·이메일 등 비대면 채널로 접수된 건을 처리 담당자가 시스템에 대리 등록합니다.", actions: ["요청자 계정 선택 및 대리 접수 모드 전환", "요청 내용 대리 입력 및 원본 채널 정보(전화/이메일) 메모"], ...rpTypeMeta("screen"), tag: "대리 접수", tagColor: "#6b7280", tagBg: "rgba(107,114,128,0.08)" },
  { num: "3.2.3", title: "접수 완료 및 접수 번호 체번", description: "SR 고유 ID를 자동 발번하고 초기 상태값을 'Open'으로 설정합니다.", actions: ["SR 고유 접수 번호(예: SR-2026-00123) 자동 발번", "초기 상태값 'Open' 설정 및 타임스탬프 기록"], ...rpTypeMeta("backend"), tag: "Lifecycle", tagColor: C_LIFECYCLE, tagBg: "rgba(217,119,6,0.1)", stateManagement: true, stateLabel: "단방향 생애 주기 시작 (Immutable Record)", stateText: "SR이 고유 ID와 함께 시스템에 등록되어 생애주기가 시작됩니다.", note: "이후 3.3 티켓 접수 및 분류로 자동 전이" },
  { num: "3.2.4", title: "접수 확인 알림 자동 발송", description: "요청자에게 접수 완료 이메일·알림을 자동 발송합니다.", actions: ["요청자 이메일/앱 알림으로 접수 완료 및 접수 번호 전달", "예상 처리 기한 및 담당 채널 안내 포함 발송"], ...rpTypeMeta("backend") },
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

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{ flex: 1, minWidth: 0, height: "100%", background: "#fdfdfd", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `${cp(12)}px`, overflow: "hidden" }}>
      <div style={{ marginBottom: cp(10), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(15,118,110,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>3.2 서비스 요청(SR) 등록</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(8)}px ${cp(22)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>SR 등록 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(8), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>3.2 서비스 요청(SR) 등록</p>
        </div>
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: "#fff", border: `${cp(1.5)}px dashed ${C_BORDER}`, padding: `${cp(6)}px ${cp(14)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(9), fontWeight: 600, color: "#374151", whiteSpace: "nowrap" }}>접수 채널 선택</p>
        </div>
        {/* 3-way 분기 */}
        <div style={{ display: "flex", gap: cp(16), marginTop: cp(6), alignItems: "flex-start" }}>
          {[
            { label: "포털 간편 등록", idx: 0 },
            { label: "위젯 등록", idx: 1 },
            { label: "대리 접수", idx: 2 },
          ].map((b) => (
            <div key={b.idx} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: FN, fontSize: cp(7.5), color: C_DATA, marginBottom: cp(3) }}>{b.label}</span>
              <ArrowDown />
              <FlowNode item={L3_ITEMS[b.idx]} active={selected === b.idx} onClick={() => onSelect(b.idx)} />
            </div>
          ))}
        </div>
        <ArrowDown />
        {/* 합류: 3.2.3 */}
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />
        <FlowNode item={L3_ITEMS[4]} active={selected === 4} onClick={() => onSelect(4)} />
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(8)}px ${cp(22)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>접수 완료 (접수 번호 발번)</p>
        </div>
        <FlowAutoTransition label="접수 완료 후 3.3 티켓 접수 및 분류로 자동 전이" />
      </div>
    </div>
  );
}

export default function Process_3_2_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>3.2 서비스 요청(SR) 등록</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— SR 등록</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>요청자는 포털·위젯·대리 접수 3가지 채널로 SR을 등록하며, 시스템이 고유 ID를 발번하고 접수 완료 알림을 자동 발송합니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="요청자 (고객사/일반 계정) / 처리 담당자 (대리 접수)" version="v1.0 - 2026.03.16" screen="SR 등록 폼 (간편 모드) / SR 등록 폼 (대리접수 모드)" description="세 가지 채널(포털 간편 등록, 위젯 등록, 처리 담당자 대리 접수)을 통해 SR이 접수됩니다. 접수 즉시 시스템이 고유 접수 번호를 자동 발번하고 요청자에게 접수 확인 알림을 자동 발송합니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
