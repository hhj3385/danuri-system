// Process_1_1_Slide.tsx
// "1.1. 개별 사용자 회원가입 및 로그인" — 그룹 1 · B타입 3-way 분기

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
    num: "1.1.1",
    title: "관리자 회원 가입 및 로그인",
    description: "데이터누리 IT 관리자 계정을 생성하고 시스템에 로그인합니다. 전사 설정 권한을 보유하며, 신규 고객사 등록 및 프로젝트 생성이 가능합니다.",
    actions: [
      "관리자 전용 회원가입 양식 작성 및 이메일 인증",
      "로그인 후 관리자 대시보드(데이터누리 대시보드)로 진입",
    ],
    ...rpTypeMeta("mixed"),
    tag: "System Admin",
    tagColor: "#7c3aed",
    tagBg: "rgba(124,58,237,0.09)",
  },
  {
    num: "1.1.2",
    title: "고객사 관리자 회원 가입 및 로그인",
    description: "B2B 계약 고객사의 관리자 계정을 생성하고 로그인합니다. 소속 회사 데이터에만 격리 접근하며, 타 고객사 데이터에는 접근이 불가합니다.",
    actions: [
      "고객사 코드 기반 회원가입 및 소속 고객사 테넌트 매핑",
      "로그인 후 고객사 전용 대시보드로 진입 (타사 데이터 격리)",
    ],
    ...rpTypeMeta("mixed"),
    tag: "Client Account",
    tagColor: "#7c3aed",
    tagBg: "rgba(124,58,237,0.09)",
  },
  {
    num: "1.1.3",
    title: "일반 사용자 회원 가입 및 로그인",
    description: "B2C 서비스 이용자 계정을 생성하고 로그인합니다. 포털·위젯 접근 권한만을 보유하며, SR 등록 및 본인 티켓 조회가 가능합니다.",
    actions: [
      "일반 회원가입 양식 작성 및 본인 인증",
      "로그인 후 사용자 포털(위젯 접근 포함) 진입",
    ],
    ...rpTypeMeta("screen"),
    tag: "General User",
    tagColor: "#6b7280",
    tagBg: "rgba(107,114,128,0.08)",
  },
];

function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW;
  const h = cp(22);
  return (
    <div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none">
        <line x1="6" y1="0" x2="6" y2={h - 8} stroke={color} strokeWidth="2.5" strokeDasharray={dashed ? "4 3" : undefined} />
        <path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={color} />
      </svg>
    </div>
  );
}

function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(10)}px ${cp(28)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>{sub}</p>}
    </div>
  );
}

function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(10)}px ${cp(28)}px`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
    </div>
  );
}

function FlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isBackend = item.typeLabel === "백엔드";
  const inactiveBg = isBackend ? "#f0f0f0" : "#fff";

  return (
    <div onClick={onClick} style={{
      borderRadius: 9999, background: active ? "rgba(124,58,237,0.07)" : inactiveBg,
      border: `${cp(1.5)}px solid ${active ? TAB_ACCENT : C_BORDER}`,
      padding: `${cp(9)}px ${cp(18)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
      cursor: "pointer", width: cp(200), boxSizing: "border-box",
      boxShadow: active ? `0 0 0 ${cp(3)}px rgba(124,58,237,0.12)` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`,
      transition: "all 0.18s ease",
    }}>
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
    <div style={{ flex: 1, minWidth: 0, height: "100%", background: "#fdfdfd", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `${cp(16)}px ${cp(16)}px`, overflow: "hidden" }}>
      <div style={{ marginBottom: cp(14), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(124,58,237,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>1.1 개별 사용자 회원가입 및 로그인</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <FlowStart label="프로세스 시작" sub="1.1 개별 사용자 회원가입 및 로그인" />
        <ArrowDown />
        {/* 분기 노드 */}
        <div style={{ borderRadius: 9999, background: "#fff", border: `${cp(1.5)}px dashed ${C_BORDER}`, padding: `${cp(8)}px ${cp(18)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 600, color: "#374151", whiteSpace: "nowrap" }}>계정 등급 확인</p>
        </div>

        {/* 3-way 분기 */}
        <div style={{ display: "flex", gap: cp(20), marginTop: cp(8), alignItems: "flex-start" }}>
          {[
            { label: "최고 관리자/사내 임직원", idx: 0, dest: "관리자 대시보드" },
            { label: "고객사 계정", idx: 1, dest: "고객사 대시보드" },
            { label: "일반 계정", idx: 2, dest: "사용자 대시보드" },
          ].map((b) => (
            <div key={b.idx} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: FN, fontSize: cp(8), color: C_DATA, marginBottom: cp(4) }}>{b.label}</span>
              <ArrowDown />
              <FlowNode item={L3_ITEMS[b.idx]} active={selected === b.idx} onClick={() => onSelect(b.idx)} />
              <ArrowDown />
              <span style={{ fontFamily: FN, fontSize: cp(8), color: "#374151", background: "#f8f9fa", padding: `${cp(3)}px ${cp(8)}px`, borderRadius: cp(6) }}>{b.dest}</span>
            </div>
          ))}
        </div>

        <ArrowDown />
        <FlowEnd label="로그인 완료 (권한 부여)" />
      </div>
      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(14), letterSpacing: "0.3px" }}>세부 프로세스 정의 →</p>
    </div>
  );
}

export default function Process_1_1_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>1.1 개별 사용자 회원가입 및 로그인</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 회원가입 및 로그인</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>계정 등급(관리자/고객사/일반)에 따라 다른 화면으로 분기되어 각 권한 범위에 맞는 회원가입 및 로그인 프로세스를 진행합니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="관리자 / 고객사 계정 / 일반 계정 (역할별 분기)" version="v1.0 - 2026.03.16" screen="관리자 대시보드 / 고객사 대시보드 / 사용자 대시보드" description="시스템 계정 등급에 따라 3가지 경로로 분기되어 회원가입 및 로그인이 진행됩니다. 관리자는 전사 설정 권한을, 고객사 계정은 소속 고객사 데이터 격리 접근을, 일반 계정은 포털·위젯 접근 권한만을 부여받습니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
