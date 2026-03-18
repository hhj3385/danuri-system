// Process_2_2_Slide.tsx
// "2.2. 프로젝트 환경 설정" — 그룹 2 · A타입 단순 직렬 (5노드)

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
  { num: "2.2.1", title: "알림 및 SLA 설정", description: "프로젝트별 SLA 임계치, 알림 규칙, 에스컬레이션 정책을 설정합니다.", actions: ["티켓 유형별 SLA 응답/해결 시간 임계치 설정", "알림 대상·채널·조건 설정 및 에스컬레이션 규칙 구성"], ...rpTypeMeta("screen") },
  { num: "2.2.2", title: "카테고리 및 유형 설정", description: "SR/인시던트 카테고리 트리를 구성하고 유형(질문/장애/개선 등) 코드를 관리합니다.", actions: ["카테고리 계층 구조(대분류/중분류/소분류) 설계 및 등록", "티켓 유형 코드(질문·장애·개선요청 등) 정의 및 활성화"], ...rpTypeMeta("screen") },
  { num: "2.2.3", title: "연동 시스템 설정", description: "외부 시스템(Jira·Slack·이메일 등) API 연동 설정 및 웹훅을 구성합니다.", actions: ["외부 시스템 API Key 입력 및 연동 테스트", "이벤트별 웹훅 URL 등록 및 알림 채널 매핑"], ...rpTypeMeta("backend") },
  { num: "2.2.4", title: "변경 환경 설정", description: "변경 관리 3-트랙(표준/일반/긴급) 분기 기준, CAB/ECAB 승인자 풀, 표준 변경 유형을 사전 정의합니다.", actions: ["영향도×긴급도 매트릭스 기반 3-트랙 분기 임계치 설정", "CAB/ECAB 승인권자 풀 구성 및 표준 변경 유형 등록"], ...rpTypeMeta("screen") },
  { num: "2.2.5", title: "프로젝트 키 설정", description: "프로젝트 고유 접두어 키(예: PROJ-001)를 설정하고 티켓 번호 체계를 구성합니다.", actions: ["프로젝트 고유 키 입력 및 중복 검증", "티켓 번호 자동 채번 규칙 설정 (접두어-일련번호 형식)"], ...rpTypeMeta("backend"), tag: "Lifecycle", tagColor: C_LIFECYCLE, tagBg: "rgba(217,119,6,0.1)" },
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
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: TAB_ACCENT, background: "rgba(29,78,216,0.1)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>2.2 프로젝트 환경 설정</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: 9999, background: C_START, padding: `${cp(10)}px ${cp(28)}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>프로세스 시작</p>
          <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>2.2 프로젝트 환경 설정</p>
        </div>
        {L3_ITEMS.map((item, i) => (
          <React.Fragment key={i}>
            <ArrowDown />
            <FlowNode item={item} active={selected === i} onClick={() => onSelect(i)} />
          </React.Fragment>
        ))}
        <ArrowDown />
        <div style={{ borderRadius: 9999, background: C_END, padding: `${cp(10)}px ${cp(28)}px` }}>
          <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>환경 설정 완료</p>
        </div>
      </div>
      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(14), letterSpacing: "0.3px" }}>세부 프로세스 정의 →</p>
    </div>
  );
}

export default function Process_2_2_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: TAB_ACCENT }}>2.2 프로젝트 환경 설정</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 환경 설정</span>
      </div>
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>프로젝트 오너가 SLA 정책, 카테고리 구조, 외부 시스템 연동, 변경 관리 트랙, 티켓 번호 체계를 설정하는 운영 환경 구성 프로세스입니다</p>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel subject="프로젝트 오너 (최고 관리자/사내 임직원)" version="v1.0 - 2026.03.16" screen="프로젝트 환경 설정 화면" description="프로젝트 오너가 운영에 필요한 5가지 환경을 순차적으로 설정합니다. SLA 임계치, 카테고리 트리, 외부 연동, 변경 관리 트랙 기준, 티켓 번호 체계를 구성하여 프로젝트를 운영 가능 상태로 만듭니다."><LpStandardLegend /></ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel items={L3_ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={TAB_ACCENT} />
      </div>
    </div>
  );
}

function Divider() { return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />; }
