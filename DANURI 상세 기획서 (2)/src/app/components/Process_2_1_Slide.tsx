// Process_2_1_Slide.tsx
// "2.1. 프로젝트 생성" — 그룹 2 · A타입 단순 직렬 슬라이드
// 흐름: 시작 → 2.1.1(대시보드 진입) → 2.1.2(등록 처리) → 2.1.3(권한 자동 할당) → 종료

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

// ★ 그룹 2 ACCENT (#1d4ed8) — 활성 노드 border·텍스트·ring에만 허용
const ACCENT = "#1d4ed8";

// ★ 범례 정의 색상 상수 (LpStandardLegend 기준, PROCESS_RULES.md §18)
const C_START     = "#226bef";   // 범례: 시작 노드 배경
const C_END       = "#111";      // 범례: 종료 노드 배경
const C_ARROW     = "#374151";   // 범례: 액션 흐름 화살표 (실선)
const C_DATA      = "#9ca3af";   // 범례: 데이터 흐름 화살표 (점선)
const C_BORDER    = "#555";      // 범례: 노드 테두리 (비활성)
const C_LIFECYCLE = "#d97706";   // 범례: Lifecycle 주황

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    // ── 노드 1: 대시보드 진입 및 생성 요청 ──────────────────────────────────
    num: "2.1.1",
    title: "대시보드 진입 및 생성 요청",
    description:
      "로그인 후 진입한 초기 메인 대시보드 화면에서 새로운 프로젝트(워크스페이스) 공간을 만들기 위해 등록을 시작하는 단계입니다.",
    actions: [
      "대시보드 내 '새 프로젝트 생성' 버튼 클릭 및 정보 입력 창(모달 등) 호출.",
      "생성할 프로젝트명, 간단한 설명, 소속(고객사명) 등 최소한의 필수 식별 정보 입력.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,        // screen → #226bef
  },
  {
    // ── 노드 2: 신규 프로젝트 등록 처리 ────────────────────────────────────
    num: "2.1.2",
    title: "신규 프로젝트 등록 처리",
    description:
      "사용자가 입력한 식별 정보를 바탕으로 DB에 새로운 프로젝트 레코드를 생성하고 다른 프로젝트와 독립된 데이터 공간(Tenant)을 확보하는 백엔드 로직입니다.",
    actions: [
      "입력된 프로젝트명 등의 유효성 및 중복 검사 수행.",
      "시스템 내에서 해당 프로젝트를 식별할 수 있는 고유 프로젝트 ID 생성 및 DB 저장.",
    ],
    typeLabel: "백엔드",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,    // backend → #d97706
    tag: "Backend",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.10)",
  },
  {
    // ── 노드 3: 총괄 관리자 권한 자동 할당 ─────────────────────────────────
    num: "2.1.3",
    title: "총괄 관리자 권한 자동 할당",
    description:
      "프로젝트 생성이 완료된 직후, 생성을 요청한 계정(사용자)에게 방금 만들어진 프로젝트의 최고 제어권인 '총괄 관리자(Owner/Admin)' 역할을 매핑합니다.",
    actions: [
      "요청자 계정 ID와 신규 프로젝트 ID를 연결하여 DB의 권한 테이블(Role) 업데이트.",
      "생성자가 즉시 2.2 단계(환경 설정) 및 멤버 초대 등을 수행할 수 있도록 전체 접근 권한 활성화.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,    // lifecycle → #d97706
    tag: "Lifecycle",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
    stateManagement: true,
    stateLabel: "총괄 관리자 권한 획득 (Owner Role Assigned)",
    stateText:
      "시스템에 새로운 프로젝트 생태계가 마련되었으며, 생성자가 최초의 총괄 관리자로 지정되어 프로젝트 제어권을 확보했습니다.",
    note: "이후 2.2 프로젝트 환경 설정 프로세스로 자동 이동",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="시스템 관리자 또는 프로젝트 생성 권한 보유자"
      version="v1.0 - 2026.03.04"
      screen="메인 대시보드 / 프로젝트 생성 화면(모달)"
      description="사용자가 새로운 프로젝트(고객사/워크스페이스)의 식별 정보를 입력하여 시스템에 등록합니다. 환경 설정은 다음 단계로 넘기고, 우선 논리적인 프로젝트 공간을 생성한 뒤 요청자에게 즉시 총괄 관리자(Admin) 권한을 매핑합니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CenterPanel 공용 요소 ────────────────────────────────────────────────────

/**
 * 수직 화살표
 * solid  → 액션 흐름 C_ARROW(#374151) ★
 * dashed → 데이터 흐름 C_DATA(#9ca3af) ★
 */
function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW;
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

/** ★ 시작 노드: bg #226bef (범례 "시작") */
function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{
      borderRadius: 9999,
      background: C_START,
      padding: `${cp(10)}px ${cp(28)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>{sub}</p>}
    </div>
  );
}

/** ★ 종료 노드: bg #111 (범례 "끝") */
function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{
      borderRadius: 9999,
      background: C_END,
      padding: `${cp(10)}px ${cp(28)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
    </div>
  );
}

/**
 * 자동 전이 배너
 * ★ 규칙(PROCESS_RULES.md §7): "파란 점선 원형 배너" → #226bef 계열
 */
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
        maxWidth: cp(320),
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
 * A타입 직렬 플로우 노드
 *
 * 비활성 — 범례 기준 (PROCESS_RULES.md §18):
 *   화면 (프론트): bg #fff,    border #555 solid
 *   백엔드:        bg #f0f0f0, border #555 dashed
 *   Lifecycle:     bg #f0f0f0, border #555 dashed
 *
 * 활성 — 그룹 ACCENT (#1d4ed8) 한정:
 *   screen:    border ACCENT, bg rgba(ACCENT, 0.07), ring rgba(ACCENT, 0.12)
 *   backend/lifecycle: border #d97706, bg rgba(217,119,6,0.08)
 */
function SerialFlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isBackend   = item.tag === "Backend";
  const isLifecycle = item.tag === "Lifecycle";
  const isSpecial   = isBackend || isLifecycle;

  // 비활성 — 범례 준수
  const inactiveBg   = isSpecial ? "#f0f0f0" : "#fff";
  const borderStyle  = isSpecial ? "dashed"   : "solid";

  // 활성 — ACCENT or Lifecycle orange
  const activeBorder = isSpecial ? C_LIFECYCLE : ACCENT;
  const activeBg     = isSpecial
    ? "rgba(217,119,6,0.08)"
    : `rgba(29,78,216,0.07)`;
  const activeGlow   = isSpecial
    ? "rgba(217,119,6,0.12)"
    : `rgba(29,78,216,0.12)`;

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? activeBg : inactiveBg,
        border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`,
        padding: `${cp(9)}px ${cp(18)}px`,
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: cp(3),
        cursor: "pointer",
        width: cp(178),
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
        textAlign: "center", lineHeight: 1.3,
        transition: "color 0.18s",
        whiteSpace: "nowrap",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(5), alignItems: "center", justifyContent: "center" }}>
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

// ─── CenterPanel — A타입 단순 직렬 ───────────────────────────────────────────

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${cp(20)}px ${cp(20)}px`,
      overflow: "hidden",
    }}>

      {/* 상단 레이블 — ACCENT 배지 (그룹 식별용) */}
      <div style={{ marginBottom: cp(18), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{
          fontFamily: FM, fontSize: cp(9.5), color: ACCENT,
          background: "rgba(29,78,216,0.09)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>2.1 프로젝트 생성</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="프로세스 시작" sub="2.1 프로젝트 생성" />
        <ArrowDown />

        {/* ② 2.1.1 대시보드 진입 및 생성 요청 */}
        <SerialFlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        {/* ③ 2.1.2 신규 프로젝트 등록 처리 */}
        <SerialFlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        {/* ④ 2.1.3 총괄 관리자 권한 자동 할당 */}
        <SerialFlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />

        {/* ⑤ 종료 */}
        <ArrowDown />
        <FlowEnd label="생성 및 권한 부여 완료" />
        <FlowAutoTransition label="이후 세부 설정을 위해 2.2 프로젝트 환경 설정 프로세스로 자동 이동(또는 안내)" />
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

export default function Process_2_1_Slide() {
  const [selected, setSelected] = useState(0);

  // 슬라이드 내부 키보드 이동 (ArrowLeft/Right) — 상위 전파 차단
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
          2.1 프로젝트 생성
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 신규 프로젝트 등록
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          메인 대시보드에서 신규 프로젝트를 등록하고, 시스템이 생성자에게 해당 프로젝트의 총괄 관리자 권한을 자동으로 부여하는 초기화 프로세스입니다.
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
