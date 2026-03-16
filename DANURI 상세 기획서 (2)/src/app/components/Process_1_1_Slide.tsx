// Process_1_1_Slide.tsx
// "1.1. 회원가입/생성" — 그룹 1 · B타입 조건 분기 슬라이드
// 분기: 1.1.1(분기) → 경로A(1.1.2) | 경로B(1.1.3) → 재합류(1.1.4) → 종료

import { useState } from "react";
import React from "react";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";
import { ProcessRightPanel, RpItem } from "./ProcessRightPanel";

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const S = 2.65;
function px(n: number) { return Math.round(n * S); }
function cp(n: number) { return Math.round(n * S * 0.60); }

// ★ 그룹 1 ACCENT — 활성 노드 border·텍스트·ring에만 허용
const ACCENT = "#7c3aed";

// ★ 범례 정의 색상 상수
const C_START    = "#226bef";   // 범례: 시작 노드 배경
const C_END      = "#111";      // 범례: 종료 노드 배경
const C_ARROW    = "#374151";   // 범례: 액션 흐름 화살표 (실선)
const C_DATA     = "#9ca3af";   // 범례: 데이터 흐름 화살표 (점선)
const C_BORDER   = "#555";      // 범례: 노드 테두리 (비활성)
const C_LIFECYCLE = "#d97706";  // 범례: Lifecycle 주황

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    num: "1.1.1",
    title: "계정 생성 방식 분기",
    description:
      "시스템 진입점에 따라 사용자가 직접 가입을 진행할지, 최고 관리자가 계정을 배포할지 결정되는 분기 단계입니다.",
    actions: [
      "로그인/가입 화면에서 '회원가입' 버튼을 통한 개인 가입 플로우 진입 (경로 A).",
      "관리자 콘솔의 '계정 관리' 메뉴를 통한 일괄 생성 플로우 진입 (경로 B).",
    ],
    typeLabel: "화면 + 백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,          // mixed → 그룹 ACCENT
    tag: "분기점",
    tagColor: ACCENT,
    tagBg: "rgba(124,58,237,0.10)",
    extraBadge: { label: "Branch", color: "#374151", bg: "rgba(55,65,81,0.07)" },
  },
  {
    num: "1.1.2",
    title: "개별 사용자 회원가입",
    description:
      "일반 사용자가 자신의 이메일이나 소셜 계정을 이용해 직접 인증하고 필수 정보를 입력하여 계정을 생성하는 화면입니다.",
    actions: [
      "이메일/소셜 계정 입력 및 간단한 본인 인증 절차 수행.",
      "서비스 이용 약관 동의 및 이름, 소속 등 필수 인적 정보 입력.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,         // screen → #226bef
    extraBadge: { label: "경로 A", color: "#374151", bg: "rgba(55,65,81,0.07)" },
  },
  {
    num: "1.1.3",
    title: "시스템 관리자 일괄 등록",
    description:
      "슈퍼 관리자가 다수의 조직원 이메일과 이름을 일괄로 등록하여 계정을 사전 생성하고 배포하는 화면입니다.",
    actions: [
      "관리자 화면에서 대상자의 이메일과 이름 리스트(CSV 등) 일괄 업로드.",
      "시스템이 계정을 일괄 생성하고, 등록된 이메일로 임시 비밀번호 및 접속 안내 메일 발송.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,         // screen → #226bef
    extraBadge: { label: "경로 B", color: ACCENT, bg: "rgba(124,58,237,0.08)" },
  },
  {
    num: "1.1.4",
    title: "계정 정보 저장 및 활성화",
    description:
      "두 가지 가입 방식 중 어떤 것을 거치든 최종적으로 수집된 계정 정보를 DB에 안전하게 저장하고 상태를 활성화하는 백엔드 처리 단계입니다.",
    actions: [
      "유효성 검증을 마친 계정 데이터를 통합 회원 DB에 원본 기록으로 저장.",
      "계정 상태를 '생성 완료(활성)'로 전환하고, 기본 역할(Role) 자동 부여.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,     // lifecycle → #d97706
    tag: "Lifecycle",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
    stateManagement: true,
    stateLabel: "계정 생애 주기 시작 (Account Active)",
    stateText:
      "사용자의 고유 식별자가 생성되었으며, 이후 시스템 활동(티켓 생성/처리 등)의 주체로 기록됩니다.",
    note: "이후 1.2 로그인 프로세스로 이동하여 서비스 접근 권한 획득",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="일반 사용자, 시스템 관리자"
      version="v1.0 - 2026.03.04"
      screen="회원가입 화면, 관리자 계정 관리(Provisioning) 화면"
      description="DANURI 시스템 접근을 위한 계정을 생성하는 단계입니다. 이메일 및 소셜 계정을 통한 개인 회원가입과 슈퍼 관리자 권한을 활용한 계정 일괄 등록(배포) 프로세스로 나뉘어 진행됩니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CenterPanel 공용 요소 ────────────────────────────────────────────────────

/**
 * 수직 화살표
 * solid   → 액션 흐름 (#374151) — 노드 간 주 흐름
 * dashed  → 데이터 흐름 (#9ca3af) — 자동전이·점선
 */
function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW; // ★ 범례 색상
  return (
    <div style={{ height: cp(22), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={cp(22)} viewBox="0 0 12 22" fill="none">
        <line
          x1="6" y1="0" x2="6" y2="14"
          stroke={color} strokeWidth="2.5"
          strokeDasharray={dashed ? "4 3" : undefined}
        />
        <path d="M2 10L6 21L10 10" fill={color} />
      </svg>
    </div>
  );
}

/** ★ 범례: 시작 노드 bg = #226bef */
function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{
      borderRadius: 9999,
      background: C_START,  // ★ #226bef — 범례 "시작"
      padding: `${cp(10)}px ${cp(28)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>{sub}</p>}
    </div>
  );
}

/** ★ 범례: 종료 노드 bg = #111 */
function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{
      borderRadius: 9999,
      background: C_END,    // ★ #111 — 범례 "끝"
      padding: `${cp(10)}px ${cp(28)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
    </div>
  );
}

/**
 * 자동 전이 배너
 * ★ 범례 규칙(PROCESS_RULES.md §7): "파란 점선 원형 배너"
 *    → bg/border/dot/text 모두 #226bef 계열 사용
 */
function FlowAutoTransition({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <ArrowDown dashed />
      <div style={{
        background: "rgba(34,107,239,0.04)",      // ★ 파랑 계열
        border: `${cp(1)}px dashed rgba(34,107,239,0.28)`,
        borderRadius: cp(20),
        padding: `${cp(5)}px ${cp(14)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        <div style={{
          width: cp(5), height: cp(5), borderRadius: "50%",
          background: C_START, flexShrink: 0,    // ★ #226bef
          boxShadow: `0 0 0 ${cp(2)}px rgba(34,107,239,0.18)`,
        }} />
        <p style={{ fontFamily: FN, fontSize: cp(9), color: "#1d4ed8", whiteSpace: "nowrap" }}>{label}</p>
      </div>
    </div>
  );
}

/**
 * 플로우 노드 (클릭 가능)
 *
 * 비활성 스타일 — 범례 기준:
 *   화면 (프론트): bg #fff,     border #555 solid
 *   화면 분기:     bg #fff,     border #555 dashed
 *   프로그램 분기: bg #f9f9f9,  border #555 dashed
 *   Lifecycle:     bg #f0f0f0,  border #555 dashed (백엔드에 준함)
 *
 * 활성 스타일 — 그룹 ACCENT (#7c3aed) 한정 허용:
 *   border/text: ACCENT, bg: rgba(ACCENT, 0.07), ring: rgba(ACCENT, 0.12)
 *   Lifecycle 활성: border/text: #d97706, bg: rgba(217,119,6,0.08)
 */
function FlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isLifecycle = item.tag === "Lifecycle";
  const isBranch    = item.tag === "분기점";

  // 비활성 — 모두 #555 border
  const inactiveBorder = C_BORDER; // ★ #555
  const inactiveBg     = isLifecycle ? "#f0f0f0" : isBranch ? "#f9f9f9" : "#fff"; // ★ 범례 bg
  const borderStyle    = (isLifecycle || isBranch) ? "dashed" : "solid";

  // 활성 — ACCENT or Lifecycle orange
  const activeBorder = isLifecycle ? C_LIFECYCLE : ACCENT;
  const activeBg     = isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(124,58,237,0.07)";
  const activeGlow   = isLifecycle ? "rgba(217,119,6,0.12)" : "rgba(124,58,237,0.12)";

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? activeBg : inactiveBg,
        border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : inactiveBorder}`,
        padding: `${cp(9)}px ${cp(18)}px`,
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: cp(3),
        cursor: "pointer",
        width: cp(160),
        boxSizing: "border-box",
        boxShadow: active
          ? `0 0 0 ${cp(3)}px ${activeGlow}`
          : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`,
        transition: "all 0.18s ease",
      }}
    >
      <p style={{
        fontFamily: FN, fontSize: cp(11), fontWeight: 700,
        color: active ? activeBorder : "#111",
        textAlign: "center", lineHeight: 1.3, transition: "color 0.18s",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(5), alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        <span style={{ fontFamily: FM, fontSize: cp(9), color: C_DATA }}>{item.num}</span>
        {item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(8),
            color: item.tagColor ?? C_LIFECYCLE,
            background: item.tagBg ?? "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
          }}>
            {item.tag}
          </span>
        )}
      </div>
    </div>
  );
}

// ─── CenterPanel — B타입 조건 분기 ───────────────────────────────────────────

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const NW   = cp(160);
  const BGAP = cp(28);
  const BW   = NW * 2 + BGAP;
  const LC   = Math.round(NW / 2);
  const RC   = NW + BGAP + LC;
  const MC   = Math.round(BW / 2);
  const FH   = cp(52);
  const FY   = Math.round(FH * 0.45);
  const MY   = Math.round(FH * 0.55);

  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${cp(20)}px ${cp(20)}px`,
      overflow: "hidden",
    }}>
      {/* 상단 레이블 — ACCENT 배지 허용 (그룹 식별용) */}
      <div style={{ marginBottom: cp(16), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{
          fontFamily: FM, fontSize: cp(9.5), color: ACCENT,
          background: "rgba(124,58,237,0.09)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>1.1 회원가입/생성</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="프로세스 시작" sub="1.1 회원가입/생성" />
        <ArrowDown />

        {/* ② 분기 섹션 */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: BW }}>

          {/* 1.1.1 분기점 */}
          <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />

          {/* Fork SVG — T자 분기 — 구조 연결선: C_DATA(#9ca3af) */}
          <svg width={BW} height={FH} viewBox={`0 0 ${BW} ${FH}`} fill="none" style={{ display: "block" }}>
            <line x1={MC} y1={0}  x2={MC} y2={FY} stroke={C_DATA} strokeWidth="2" />
            <line x1={LC} y1={FY} x2={RC} y2={FY} stroke={C_DATA} strokeWidth="2" />
            <line x1={LC} y1={FY} x2={LC} y2={FH} stroke={C_DATA} strokeWidth="2" />
            <path d={`M${LC-4} ${FH-9} L${LC} ${FH} L${LC+4} ${FH-9}`} fill={C_DATA} />
            <line x1={RC} y1={FY} x2={RC} y2={FH} stroke={C_DATA} strokeWidth="2" />
            <path d={`M${RC-4} ${FH-9} L${RC} ${FH} L${RC+4} ${FH-9}`} fill={C_DATA} />
          </svg>

          {/* 경로 레이블 + 분기 노드 */}
          <div style={{ display: "flex", gap: BGAP, alignItems: "flex-start" }}>

            {/* 경로 A */}
            <div style={{ width: NW, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(5) }}>
              <span style={{
                fontFamily: FM, fontSize: cp(8.5), color: "#374151",
                background: "rgba(55,65,81,0.07)",
                padding: `${cp(1)}px ${cp(9)}px`, borderRadius: cp(20),
                whiteSpace: "nowrap",
              }}>경로 A</span>
              <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
            </div>

            {/* 경로 B */}
            <div style={{ width: NW, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(5) }}>
              <span style={{
                fontFamily: FM, fontSize: cp(8.5), color: ACCENT,
                background: "rgba(124,58,237,0.08)",
                padding: `${cp(1)}px ${cp(9)}px`, borderRadius: cp(20),
                whiteSpace: "nowrap",
              }}>경로 B</span>
              <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
            </div>
          </div>

          {/* Merge SVG — 역T자 합류 */}
          <svg width={BW} height={FH} viewBox={`0 0 ${BW} ${FH}`} fill="none" style={{ display: "block" }}>
            <line x1={LC} y1={0}  x2={LC} y2={MY} stroke={C_DATA} strokeWidth="2" />
            <line x1={RC} y1={0}  x2={RC} y2={MY} stroke={C_DATA} strokeWidth="2" />
            <line x1={LC} y1={MY} x2={RC} y2={MY} stroke={C_DATA} strokeWidth="2" />
            <line x1={MC} y1={MY} x2={MC} y2={FH} stroke={C_DATA} strokeWidth="2" />
            <path d={`M${MC-4} ${FH-9} L${MC} ${FH} L${MC+4} ${FH-9}`} fill={C_DATA} />
          </svg>

          {/* 1.1.4 합류 노드 */}
          <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        </div>

        {/* ③ 종료 */}
        <ArrowDown />
        <FlowEnd label="계정 생성 완료" />
        <FlowAutoTransition label="이후 1.2 로그인 프로세스로 이동하여 서비스 접근 권한 획득" />
      </div>

      <p style={{
        fontFamily: FN, fontSize: cp(10), color: "#d1d5db",
        marginTop: cp(16), letterSpacing: "0.3px",
      }}>
        세부 프로세스 정의 →
      </p>
    </div>
  );
}

// ─── MAIN SLIDE ──────────────────────────────────────────────────────────────

export default function Process_1_1_Slide() {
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
      {/* 헤더 */}
      <div style={{
        height: px(34), flexShrink: 0,
        background: "#fff", borderBottom: `${px(0.667)}px solid #e5e7eb`,
        display: "flex", alignItems: "center", gap: px(8),
        paddingLeft: px(14),
      }}>
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>1. 회원가입/생성 및 로그인</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>1.1 회원가입/생성</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 계정 가입 및 생성</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          사용자 직접 가입 방식과 시스템 관리자의 계정 일괄 생성 방식을 모두 지원하여 유연한 계정 관리를 제공하는 프로세스입니다.
        </p>
      </div>

      {/* 3-column body */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <LeftPanel />
        <CenterPanel selected={selected} onSelect={setSelected} />
        <ProcessRightPanel
          items={L3_ITEMS}
          selected={selected}
          onSelect={setSelected}
          tabAccentColor={ACCENT}
          midContent={(item, idx) => {
            if (idx !== 3) return null;
            const FIELDS = [
              { field: "이름",        desc: "해당자 이름 (실명)",         req: true  },
              { field: "이메일",      desc: "로그인 ID로 사용",           req: true  },
              { field: "소속",        desc: "소속 기관 또는 부서명",      req: true  },
              { field: "직급",        desc: "직책/직급 정보",             req: false },
              { field: "업무분야",    desc: "담당 업무 카테고리",         req: false },
              { field: "고유 ID",     desc: "시스템 발급 회원 번호",      req: true  },
            ];
            const accent = C_LIFECYCLE;
            return (
              <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
                <p style={{
                  fontFamily: FN, fontSize: rp(9), fontWeight: 700,
                  color: "#9ca3af", letterSpacing: "1px",
                  textTransform: "uppercase" as const,
                }}>계정 정보 구성</p>
                <div style={{
                  border: `${px(0.667)}px solid #e5e7eb`,
                  borderRadius: rp(8),
                  overflow: "hidden",
                }}>
                  {/* 헤더 행 */}
                  <div style={{
                    display: "flex",
                    background: `rgba(217,119,6,0.07)`,
                    borderBottom: `${px(0.667)}px solid #e5e7eb`,
                  }}>
                    <div style={{ width: "38%", padding: `${rp(6)}px ${rp(10)}px`, borderRight: `${px(0.667)}px solid #e5e7eb` }}>
                      <span style={{ fontFamily: FM, fontSize: rp(8.5), fontWeight: 700, color: accent }}>필드</span>
                    </div>
                    <div style={{ flex: 1, padding: `${rp(6)}px ${rp(10)}px`, borderRight: `${px(0.667)}px solid #e5e7eb` }}>
                      <span style={{ fontFamily: FM, fontSize: rp(8.5), fontWeight: 700, color: accent }}>설명</span>
                    </div>
                    <div style={{ width: "18%", padding: `${rp(6)}px ${rp(6)}px`, textAlign: "center" as const }}>
                      <span style={{ fontFamily: FM, fontSize: rp(8.5), fontWeight: 700, color: accent }}>필수</span>
                    </div>
                  </div>
                  {/* 데이터 행 */}
                  {FIELDS.map((row, i) => (
                    <div key={i} style={{
                      display: "flex",
                      background: i % 2 === 0 ? "#fff" : "#fafafa",
                      borderBottom: i < FIELDS.length - 1 ? `${px(0.667)}px solid #f0f0f0` : "none",
                    }}>
                      <div style={{ width: "38%", padding: `${rp(7)}px ${rp(10)}px`, borderRight: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center" }}>
                        <span style={{ fontFamily: FN, fontSize: rp(9.5), fontWeight: 700, color: "#1f2937" }}>{row.field}</span>
                      </div>
                      <div style={{ flex: 1, padding: `${rp(7)}px ${rp(10)}px`, borderRight: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center" }}>
                        <span style={{ fontFamily: FN, fontSize: rp(9), color: "#6b7280", lineHeight: 1.5 }}>{row.desc}</span>
                      </div>
                      <div style={{ width: "18%", padding: `${rp(7)}px ${rp(6)}px`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {row.req
                          ? <span style={{ fontFamily: FM, fontSize: rp(9), color: accent, fontWeight: 700 }}>●</span>
                          : <span style={{ fontFamily: FM, fontSize: rp(9), color: "#d1d5db" }}>○</span>
                        }
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}

function Divider() {
  return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />;
}

function rp(n: number) { return Math.round(n * S * 0.60); }