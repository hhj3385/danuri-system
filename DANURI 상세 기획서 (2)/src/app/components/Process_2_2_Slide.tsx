// Process_2_2_Slide.tsx
// "2.2. 프로젝트 환경 설정" — 그룹 2 · C타입 혼합 슬라이드
// 흐름: 시작 → 2.2.1(기본 설정·필수) → [선택: 2.2.2 | 2.2.3 | 2.2.4 | 2.2.5] → 2.2.6(저장·적용) → 종료

import { useState } from "react";
import React from "react";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";
import { ProcessRightPanel, RpItem } from "./ProcessRightPanel";

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const S  = 2.65;
function px(n: number) { return Math.round(n * S); }
function cp(n: number) { return Math.round(n * S * 0.60); }

// ★ 그룹 2 ACCENT (#1d4ed8) — 활성 노드 border·텍스트·ring에만 허용
const ACCENT = "#1d4ed8";

// ★ 범례 정의 색상 상수 (PROCESS_RULES.md §18)
const C_START     = "#226bef";   // 범례: 시작 노드 배경
const C_END       = "#111";      // 범례: 종료 노드 배경
const C_ARROW     = "#374151";   // 범례: 액션 흐름 (실선)
const C_DATA      = "#9ca3af";   // 범례: 데이터 흐름 (점선)
const C_BORDER    = "#555";      // 범례: 노드 테두리 (비활성)
const C_LIFECYCLE = "#d97706";   // 범례: Lifecycle 주황

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    // ── 노드 1: 기본 정보 설정 및 위젯 키 발급 (필수·mixed) ─────────────────
    num: "2.2.1",
    title: "기본 정보 설정 및 위젯 키 발급",
    description:
      "프로젝트 운영의 토대가 되는 필수 기간 정보와 기본 양식을 설정하고, 외부 시스템 접수용 위젯 연동 키를 백엔드에서 발급받는 초기 설정 단계입니다.",
    actions: [
      "프로젝트 운영 시작/종료일 지정 및 기본 SR 접수 양식 템플릿 선택.",
      "외부 포털 연동을 위한 고유 위젯 스크립트 및 API Key 백그라운드 자동 발급.",
    ],
    typeLabel: "화면 + 백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
    stateManagement: true,
    stateLabel: "기본 인프라 구성 완료",
    stateText:
      "프로젝트 식별 정보 및 기본 운영 파라미터가 확정되었으며, 외부 접수 위젯 연동에 필요한 API 키가 발급되었습니다.",
  },
  {
    // ── 노드 2: 알림 및 SLA 설정 (선택 A·screen) ─────────────────────────────
    num: "2.2.2",
    title: "알림 및 SLA 설정",
    description:
      "티켓 접수 및 처리 지연 상황에 대비하여 서비스 수준 협약(SLA) 기준 시간과 자동 알림 발송 규칙을 정의하는 옵션 단계입니다.",
    actions: [
      "장애/요청 등급별 목표 처리 시간(SLA) 임계치 설정.",
      "티켓 상태 변경 또는 SLA 임박 시 담당자/요청자에게 발송할 이메일 및 메신저 알림 템플릿 구성.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
    extraBadge: { label: "선택", color: "#6b7280", bg: "rgba(107,114,128,0.09)" },
  },
  {
    // ── 노드 3: 카테고리 및 유형 구성 (선택 B·screen) ────────────────────────
    num: "2.2.3",
    title: "카테고리 및 유형 구성",
    description:
      "시스템 기본 카테고리 외에 해당 고객사나 프로젝트 특성에 맞춘 고유한 장애 및 서비스 요청(SR) 분류 체계를 커스텀하는 단계입니다.",
    actions: [
      "대-중-소 단위의 티켓 분류 트리 구조 생성 및 수정.",
      "향후 AI 분류(3.2 티켓 접수)가 참고할 수 있는 카테고리별 핵심 키워드 사전 매핑.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
    extraBadge: { label: "선택", color: "#6b7280", bg: "rgba(107,114,128,0.09)" },
  },
  {
    // ── 노드 4: 연동 시스템 설정 (선택 C·screen) ─────────────────────────────
    num: "2.2.4",
    title: "연동 시스템 설정",
    description:
      "기존에 사용 중인 사내 레거시 시스템이나 외부 협업 툴(Jira, Slack 등)과 ITSM을 매끄럽게 연결하기 위한 Webhook/API 정보를 기입합니다.",
    actions: [
      "외부 시스템 인증을 위한 API Endpoint 및 Access Token 등록.",
      "특정 이벤트(티켓 생성/종료) 발생 시 데이터를 쏠 Webhook URL 구성.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
    extraBadge: { label: "선택", color: "#6b7280", bg: "rgba(107,114,128,0.09)" },
  },
  {
    // ── 노드 5: 변경 환경 설정 (선택 D·mixed) ────────────────────────────────
    num: "2.2.5",
    title: "변경 환경 설정",
    description:
      "변경(Change) 티켓 처리 흐름에 적용될 체크리스트·테스트 수준·우회 결재·대리결재자 등을 프로젝트 단위로 사전에 정의하는 옵션 단계입니다.",
    actions: [
      "롤백 계획 체크리스트 항목 구성 (예: 데이터 백업 완료, 서비스 중단 공지 준비 등) 및 변경 영향도(상/중/하) 기준 정의.",
      "테스트 수준(Smoke / Regression / Full) 및 변경 유형별 필수 테스트 단계 지정.",
      "우회 결재(Bypass Approval) 허용 조건 설정 — 긴급 변경(ECAB) 시 일반 승인 절차를 생략할 수 있는 기준 등록.",
      "대리결재자(Proxy Approver) 지정 — 담당 승인자 부재 시 결재 권한을 위임받을 대체 인원 사전 등록.",
    ],
    typeLabel: "화면 + 백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
    extraBadge: { label: "선택", color: "#6b7280", bg: "rgba(107,114,128,0.09)" },
    note: "여기서 설정된 체크리스트·테스트 수준 항목은 4.x 변경 관리 프로세스에서 기본 폼으로 자동 로드됩니다.",
  },
  {
    // ── 노드 6: 설정 저장 및 환경 적용 (필수·lifecycle) ──────────────────────
    num: "2.2.6",
    title: "설정 저장 및 환경 적용",
    description:
      "앞서 입력하고 수정한 모든 (선택적) 설정값들의 무결성을 검증한 뒤, 프로젝트 DB에 영구 반영하여 실제 운영 환경을 활성화하는 최종 단계입니다.",
    actions: [
      "입력된 설정값 병합 및 시스템 설정 DB 일괄 업데이트.",
      "변경된 환경 설정(위젯, 카테고리, 변경 체크리스트 등)을 실시간 운영 환경에 배포 및 캐시 갱신.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Lifecycle",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
    stateManagement: true,
    stateLabel: "프로젝트 환경 활성화 (Environment Ready)",
    stateText:
      "프로젝트의 상세 세팅이 완료되어 실제 티켓을 수용하고 SLA를 측정할 수 있는 '운영 준비 완료' 상태가 되었습니다.",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="시스템 관리자 (또는 프로젝트 총괄 관리자)"
      version="v1.0 - 2026.03.04"
      screen="프로젝트 설정(Settings) 대시보드"
      description="2.1에서 생성된 빈 프로젝트 공간에 세부 운영 규칙을 세팅합니다. 위젯 키 발급·알림·카테고리·외부 연동·변경 환경 설정은 독립적인 모듈로 구성되어 있어, 관리자가 필요한 부분만 유연하게 설정하고 저장할 수 있습니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CenterPanel 공용 요소 ────────────────────────────────────────────────────

function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW;
  const h = cp(22);
  return (
    <div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none">
        <line x1="6" y1="0" x2="6" y2={h - 8}
          stroke={color} strokeWidth="2.5"
          strokeDasharray={dashed ? "4 3" : undefined} />
        <path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={color} />
      </svg>
    </div>
  );
}

function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: C_START,
      padding: `${cp(10)}px ${cp(28)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>{sub}</p>}
    </div>
  );
}

function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: C_END,
      padding: `${cp(10)}px ${cp(28)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
    </div>
  );
}

function FlowAutoTransition({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <ArrowDown dashed />
      <div style={{
        background: "rgba(34,107,239,0.04)",
        border: `${cp(1)}px dashed rgba(34,107,239,0.28)`,
        borderRadius: cp(20),
        padding: `${cp(5)}px ${cp(16)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
        maxWidth: cp(360),
      }}>
        <div style={{
          width: cp(5), height: cp(5), borderRadius: "50%",
          background: C_START, flexShrink: 0,
          boxShadow: `0 0 0 ${cp(2)}px rgba(34,107,239,0.18)`,
        }} />
        <p style={{ fontFamily: FN, fontSize: cp(9), color: "#1d4ed8", lineHeight: 1.5 }}>{label}</p>
      </div>
    </div>
  );
}

/**
 * 플로우 노드 (범례 §18 준수)
 * Lifecycle/Backend → bg #f0f0f0, dashed border
 * mixed             → bg #fff,    solid border, 활성 시 ACCENT(#1d4ed8)
 * screen            → bg #fff,    solid border, 활성 시 C_START(#226bef)
 */
function FlowNode({ item, active, onClick, compact = false }: {
  item: RpItem; active: boolean; onClick: () => void; compact?: boolean;
}) {
  const isSpecial = item.tag === "Lifecycle" || item.tag === "Backend";
  const isMixed   = item.typeLabel?.includes("+");

  const inactiveBg   = isSpecial ? "#f0f0f0" : "#fff";
  const borderStyle  = isSpecial ? "dashed" : "solid";
  const activeBorder = isSpecial ? C_LIFECYCLE : ACCENT;
  const activeBg     = isSpecial ? "rgba(217,119,6,0.08)" : "rgba(29,78,216,0.07)";
  const activeGlow   = isSpecial ? "rgba(217,119,6,0.12)" : "rgba(29,78,216,0.12)";
  const nodeW        = compact ? cp(120) : cp(178);

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? activeBg : inactiveBg,
        border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`,
        padding: `${cp(9)}px ${compact ? cp(10) : cp(18)}px`,
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: cp(3),
        cursor: "pointer", width: nodeW, boxSizing: "border-box",
        boxShadow: active
          ? `0 0 0 ${cp(3)}px ${activeGlow}`
          : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`,
        transition: "all 0.18s ease",
      }}
    >
      <p style={{
        fontFamily: FN, fontSize: cp(compact ? 9.5 : 11), fontWeight: 700,
        color: active ? activeBorder : "#111",
        textAlign: "center", lineHeight: 1.3, transition: "color 0.18s",
        whiteSpace: "nowrap",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(4), alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        <span style={{ fontFamily: FM, fontSize: cp(8), color: C_DATA }}>{item.num}</span>
        {item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7),
            color: item.tagColor ?? C_LIFECYCLE,
            background: item.tagBg ?? "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            {item.tag}
          </span>
        )}
        {isMixed && !item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7), color: ACCENT,
            background: "rgba(29,78,216,0.08)",
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            화면+백엔드
          </span>
        )}
      </div>
    </div>
  );
}

// ─── CenterPanel — C타입 혼합 ─────────────────────────────────────────────────
// 구조: 직렬(2.2.1) → 4-way 선택 분기(2.2.2~2.2.5) → 직렬(2.2.6)

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  // ── 4-way 분기 치수 ───────────────────────────────────────────────────────
  const NW   = cp(120);                      // 분기 노드 너비 (compact)
  const BGAP = cp(12);                       // 노드 간 간격
  const BW   = NW * 4 + BGAP * 3;           // 분기 섹션 전체 너비

  // 각 열의 중심 x
  const C1 = Math.round(NW / 2);
  const C2 = NW + BGAP + Math.round(NW / 2);
  const C3 = (NW + BGAP) * 2 + Math.round(NW / 2);
  const C4 = (NW + BGAP) * 3 + Math.round(NW / 2);
  const BCX = Math.round(BW / 2);           // 분기 전체 중심 x

  const FH = cp(48);
  const FY = Math.round(FH * 0.42);         // Fork 수평바 y
  const MY = Math.round(FH * 0.55);         // Merge 수평바 y

  const labelStyle: React.CSSProperties = {
    fontFamily: FM, fontSize: cp(7.5), color: "#6b7280",
    background: "rgba(107,114,128,0.09)",
    padding: `${cp(1)}px ${cp(6)}px`, borderRadius: cp(20),
    whiteSpace: "nowrap",
  };

  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${cp(12)}px ${cp(12)}px`,
      overflow: "hidden",
    }}>

      {/* 상단 레이블 */}
      <div style={{ marginBottom: cp(12), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{
          fontFamily: FM, fontSize: cp(9.5), color: ACCENT,
          background: "rgba(29,78,216,0.09)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>2.2 프로젝트 환경 설정</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="프로세스 시작" sub="2.2 프로젝트 환경 설정" />
        <ArrowDown />

        {/* ② 2.2.1 기본 설정 (필수·직렬) */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />

        {/* ③ 4-way 선택 분기 섹션 */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: BW }}>

          {/* Fork SVG */}
          <svg width={BW} height={FH} viewBox={`0 0 ${BW} ${FH}`} fill="none" style={{ display: "block" }}>
            {/* 중심 수직선 → 수평바 */}
            <line x1={BCX} y1={0}  x2={BCX} y2={FY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            {/* 수평 분기 바 (C1 ~ C4) */}
            <line x1={C1}  y1={FY} x2={C4}  y2={FY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            {/* C1 수직 + 화살표 */}
            <line x1={C1} y1={FY} x2={C1} y2={FH} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={`M${C1 - 3.5} ${FH - 8} L${C1} ${FH} L${C1 + 3.5} ${FH - 8}`} fill={C_DATA} />
            {/* C2 수직 + 화살표 */}
            <line x1={C2} y1={FY} x2={C2} y2={FH} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={`M${C2 - 3.5} ${FH - 8} L${C2} ${FH} L${C2 + 3.5} ${FH - 8}`} fill={C_DATA} />
            {/* C3 수직 + 화살표 */}
            <line x1={C3} y1={FY} x2={C3} y2={FH} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={`M${C3 - 3.5} ${FH - 8} L${C3} ${FH} L${C3 + 3.5} ${FH - 8}`} fill={C_DATA} />
            {/* C4 수직 + 화살표 */}
            <line x1={C4} y1={FY} x2={C4} y2={FH} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={`M${C4 - 3.5} ${FH - 8} L${C4} ${FH} L${C4 + 3.5} ${FH - 8}`} fill={C_DATA} />
          </svg>

          {/* 분기 노드 4개 */}
          <div style={{ display: "flex", gap: BGAP, alignItems: "flex-start" }}>

            {/* 선택 A — 2.2.2 */}
            <div style={{ width: NW, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4) }}>
              <span style={labelStyle}>선택 A</span>
              <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} compact />
            </div>

            {/* 선택 B — 2.2.3 */}
            <div style={{ width: NW, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4) }}>
              <span style={labelStyle}>선택 B</span>
              <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} compact />
            </div>

            {/* 선택 C — 2.2.4 */}
            <div style={{ width: NW, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4) }}>
              <span style={labelStyle}>선택 C</span>
              <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} compact />
            </div>

            {/* 선택 D — 2.2.5 변경 환경 설정 */}
            <div style={{ width: NW, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4) }}>
              <span style={{ ...labelStyle, color: ACCENT, background: "rgba(29,78,216,0.09)" }}>선택 D</span>
              <FlowNode item={L3_ITEMS[4]} active={selected === 4} onClick={() => onSelect(4)} compact />
            </div>
          </div>

          {/* Merge SVG — 역T자 합류 */}
          <svg width={BW} height={FH} viewBox={`0 0 ${BW} ${FH}`} fill="none" style={{ display: "block" }}>
            <line x1={C1} y1={0} x2={C1} y2={MY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            <line x1={C2} y1={0} x2={C2} y2={MY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            <line x1={C3} y1={0} x2={C3} y2={MY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            <line x1={C4} y1={0} x2={C4} y2={MY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            {/* 수평 합류 바 */}
            <line x1={C1} y1={MY} x2={C4} y2={MY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            {/* 중심 수직 + 화살표 */}
            <line x1={BCX} y1={MY} x2={BCX} y2={FH} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={`M${BCX - 3.5} ${FH - 8} L${BCX} ${FH} L${BCX + 3.5} ${FH - 8}`} fill={C_DATA} />
          </svg>

          {/* 안내 레이블 */}
          <div style={{ marginBottom: cp(6), display: "flex", alignItems: "center", gap: cp(5) }}>
            <div style={{ width: cp(14), height: cp(1.5), background: "rgba(156,163,175,0.4)", borderRadius: 1 }} />
            <span style={{ fontFamily: FN, fontSize: cp(8), color: "#9ca3af", letterSpacing: "0.02em" }}>
              선택 항목은 순서 무관, 언제든 수정 가능
            </span>
            <div style={{ width: cp(14), height: cp(1.5), background: "rgba(156,163,175,0.4)", borderRadius: 1 }} />
          </div>

          {/* ⑤ 2.2.6 합류 노드 (Lifecycle) */}
          <FlowNode item={L3_ITEMS[5]} active={selected === 5} onClick={() => onSelect(5)} />
        </div>

        {/* ⑥ 종료 */}
        <ArrowDown />
        <FlowEnd label="환경 설정 및 활성화 완료" />
        <FlowAutoTransition label="이후 2.3 권한 및 멤버 관리 프로세스로 이동하여 실무자 초대 진행" />
      </div>

      <p style={{
        fontFamily: FN, fontSize: cp(10), color: "#d1d5db",
        marginTop: cp(12), letterSpacing: "0.3px",
      }}>
        세부 프로세스 정의 →
      </p>
    </div>
  );
}

// ─── MAIN SLIDE ──────────────────────────────────────────────────────────────

export default function Process_2_2_Slide() {
  const [selected, setSelected] = useState(0);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        e.stopImmediatePropagation();
        setSelected((p) => Math.min(p + 1, L3_ITEMS.length - 1));
      } else if (e.key === "ArrowLeft") {
        e.stopImmediatePropagation();
        setSelected((p) => Math.max(p - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#fff",
      display: "flex", flexDirection: "column",
      overflow: "hidden", fontFamily: FP,
    }}>

      {/* ── 헤더 (브레드크럼) ── */}
      <div style={{
        height: px(34), flexShrink: 0,
        background: "#fff", borderBottom: `${px(0.667)}px solid #e5e7eb`,
        display: "flex", alignItems: "center", gap: px(8),
        paddingLeft: px(14),
      }}>
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>
          Menu Structure
        </span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>
          2. 프로젝트 관리
        </span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>
          2.2 프로젝트 환경 설정
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 프로젝트 환경 설정
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          위젯 키 발급부터 SLA·카테고리·연동 시스템·변경 환경 설정까지, 프로젝트 운영에 필요한 다양한 환경 요소를 선택적으로 구성하고 활성화하는 프로세스입니다.
        </p>
      </div>

      {/* ── 3-column body ── */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <LeftPanel />
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel
          items={L3_ITEMS}
          selected={selected}
          onSelect={setSelected}
          tabAccentColor={ACCENT}
        />
      </div>
    </div>
  );
}

function Divider() {
  return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />;
}