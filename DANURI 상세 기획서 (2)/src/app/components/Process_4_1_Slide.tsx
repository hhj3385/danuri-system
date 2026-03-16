// Process_4_1_Slide.tsx
// "4.1. 변경 계획 수립" — 그룹 4 · A타입 단순 직렬
// 흐름: 시작 → 4.1.1(자원 지정) → 4.1.2(일정·계획) → 4.1.3(롤백 체크리스트) → 4.1.4(영향도·긴급도 평가) → 4.1.5(저장·라우팅) → 종료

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

// ★ 그룹 4 ACCENT — #f59e0b (앰버)
const ACCENT      = "#f59e0b";

// ★ 범례 색상 상수 (PROCESS_RULES.md §18)
const C_START     = "#226bef";
const C_END       = "#111";
const C_ARROW     = "#374151";
const C_DATA      = "#9ca3af";
const C_BORDER    = "#555";
const C_LIFECYCLE = "#d97706";

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    // ── 노드 1: 변경 대상 자원 지정 (screen) ────────────────────────────────
    num: "4.1.1",
    title: "변경 대상 자원 지정",
    description:
      "이번 변경 작업으로 인해 영향을 받거나 직접적인 작업 대상이 되는 인프라 자원(서버, DB, 스토리지 등)을 목록에서 선택하여 지정합니다.",
    actions: [
      "시스템 자원 목록 검색 및 변경 대상 자원(CI) 추가.",
      "선택된 자원들에 대한 논리적 연결성 및 영향 범위 기초 확인.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
  },
  {
    // ── 노드 2: 일정 및 세부 계획 작성 (screen) ──────────────────────────────
    num: "4.1.2",
    title: "일정 및 세부 계획 작성",
    description:
      "작업이 완료되어야 하는 목표 예정일(Due Date)을 설정하고, 구체적인 변경 사유와 수행 단계별 상세 시나리오를 텍스트로 기록합니다.",
    actions: [
      "연도/월/일/시 단위를 포함한 작업 완료 예정일 선택.",
      "변경의 배경, 기대 효과, 세부 작업 절차 등 운영 근거 데이터 기입.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
  },
  {
    // ── 노드 3: 롤백 계획 작성 (Checklist, mixed) ────────────────────────────
    num: "4.1.3",
    title: "롤백 계획 작성",
    description:
      "작업 실패 시 이전 상태로 되돌리기 위한 대비책을 체크리스트 형태로 수립합니다. 현재는 준비율 기반의 체크리스트 형식을 사용하며 향후 자동화 고도화의 기준이 됩니다.",
    actions: [
      "데이터 백업, 스냅샷 저장 등 공통 코드로 정의된 롤백 필수 항목 확인 및 체크.",
      "[환경설정 연동] 체크리스트 구성 요소는 '2.2 프로젝트 환경 설정'의 공통 코드 관리 화면에서 프로젝트별로 유연하게 편집 가능.",
    ],
    typeLabel: "화면 + 백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
    extraBadge: { label: "Checklist", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
    note: "MVP 버전은 수동 체크리스트 형태이며, 향후 실제 백업 데이터와 연동된 자동 검증 단계로 고도화 예정.",
  },
  {
    // ── 노드 4: 영향도 및 긴급도 독립 평가 (screen) ──────────────────────────
    num: "4.1.4",
    title: "영향도 및 긴급도 독립 평가",
    description:
      "변경 작업의 위험 수준(영향도)과 처리의 시급성(긴급도)을 상호 간섭 없이 독립적으로 평가하여 정량화된 지표를 산출합니다.",
    actions: [
      "서버 중단 여부, 코드 수정 범위 등을 고려한 변경 영향도(상/중/하) 평가.",
      "서비스 장애 여부 및 비즈니스 손실 규모에 따른 요청 긴급도(상/중/하) 평가.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
    extraBadge: { label: "독립 평가", color: "#6b7280", bg: "rgba(107,114,128,0.09)" },
  },
  {
    // ── 노드 5: 계획 저장 및 조건부 라우팅 (lifecycle) ───────────────────────
    num: "4.1.5",
    title: "계획 저장 및 조건부 라우팅",
    description:
      "작성된 모든 계획과 평가 데이터를 저장하고, 평가 결과에 따라 CAB(변경심의위원회) 또는 ECAB(긴급 승인)로 워크플로우를 자동 라우팅합니다.",
    actions: [
      "입력된 계획서의 데이터 불변성(Snapshot) 확보 및 DB 저장.",
      "영향도·긴급도 매트릭스에 따라 승인 경로(일반/긴급/표준) 자동 결정 및 담당 승인권자에게 전달.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Lifecycle / Routing",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
    stateManagement: true,
    stateLabel: "변경 계획 수립 완료 (Planned)",
    stateText:
      "영향도·긴급도 평가 결과가 확정되어 CAB 또는 ECAB 승인 경로로 자동 라우팅이 완료된 상태입니다.",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="업무 담당자 (변경 요청자)"
      version="v1.0 - 2026.03.04"
      screen="서비스 요청 상세 / 변경 계획 수립 모달"
      description="변경 작업의 범위와 일정을 확정하고, 만약의 사태에 대비한 롤백 체크리스트를 작성합니다. 평가된 영향도와 긴급도에 따라 일반 승인(CAB) 또는 긴급 승인(ECAB) 등으로 승인 프로세스가 조건부로 결정됩니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── 공용 플로우 요소 ─────────────────────────────────────────────────────────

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
        maxWidth: cp(400),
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
 *
 * 비활성:
 *   Lifecycle tag → bg #f0f0f0, border dashed #555
 *   screen/mixed  → bg #fff,    border solid  #555
 *
 * 활성:
 *   Lifecycle     → C_LIFECYCLE (#d97706)
 *   mixed         → ACCENT (#f59e0b)
 *   screen        → C_START (#226bef)
 */
function FlowNode({ item, active, onClick }: {
  item: RpItem; active: boolean; onClick: () => void;
}) {
  const isLifecycle = item.tag?.startsWith("Lifecycle");
  const isMixed     = item.typeLabel?.includes("+");

  const inactiveBg   = isLifecycle ? "#f0f0f0" : "#fff";
  const borderStyle  = isLifecycle ? "dashed"  : "solid";
  const activeBorder = isLifecycle ? C_LIFECYCLE : isMixed ? ACCENT : C_START;
  const activeBg     = isLifecycle
    ? "rgba(217,119,6,0.08)"
    : isMixed
      ? "rgba(245,158,11,0.07)"
      : "rgba(34,107,239,0.07)";
  const activeGlow   = isLifecycle
    ? "rgba(217,119,6,0.12)"
    : isMixed
      ? "rgba(245,158,11,0.12)"
      : "rgba(34,107,239,0.12)";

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
        cursor: "pointer", width: cp(200), boxSizing: "border-box",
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
        whiteSpace: "nowrap",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(4), alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), color: C_DATA }}>{item.num}</span>

        {/* Lifecycle 태그 */}
        {item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7),
            color: item.tagColor ?? C_LIFECYCLE,
            background: item.tagBg ?? "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
            whiteSpace: "nowrap",
          }}>
            {item.tag}
          </span>
        )}

        {/* mixed 뱃지 */}
        {isMixed && !item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7.5), color: ACCENT,
            background: "rgba(245,158,11,0.1)",
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            화면+백엔드
          </span>
        )}

        {/* extraBadge */}
        {item.extraBadge && (
          <span style={{
            fontFamily: FN, fontSize: cp(7),
            color: item.extraBadge.color,
            background: item.extraBadge.bg,
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
            whiteSpace: "nowrap",
          }}>
            {item.extraBadge.label}
          </span>
        )}
      </div>
    </div>
  );
}

// ─── CenterPanel ─────────────────────────────────────────────────────────────

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${cp(16)}px ${cp(16)}px`,
      overflow: "hidden",
    }}>

      {/* 상단 레이블 */}
      <div style={{ marginBottom: cp(14), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{
          fontFamily: FM, fontSize: cp(9.5), color: ACCENT,
          background: "rgba(245,158,11,0.1)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>4.1 변경 계획 수립</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="프로세스 시작" sub="4.1 변경 계획 수립" />
        <ArrowDown />

        {/* ② 4.1.1 변경 대상 자원 지정 */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        {/* ③ 4.1.2 일정 및 세부 계획 작성 */}
        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        {/* ④ 4.1.3 롤백 계획 작성 (mixed) */}
        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown />

        {/* ⑤ 4.1.4 영향도 및 긴급도 독립 평가 */}
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />

        {/* ⑥ 4.1.5 계획 저장 및 조건부 라우팅 (lifecycle) */}
        <FlowNode item={L3_ITEMS[4]} active={selected === 4} onClick={() => onSelect(4)} />
        <ArrowDown />

        {/* ⑦ 종료 */}
        <FlowEnd label="계획 저장 및 라우팅 완료" />
        <FlowAutoTransition label="설정된 조건(영향도/긴급도)에 따라 '4.2 변경 승인(CAB/ECAB)' 단계로 자동 라우팅" />
      </div>

      <p style={{
        fontFamily: FN, fontSize: cp(10), color: "#d1d5db",
        marginTop: cp(14), letterSpacing: "0.3px",
      }}>
        세부 프로세스 정의 →
      </p>
    </div>
  );
}

// ─── MAIN SLIDE ──────────────────────────────────────────────────────────────

export default function Process_4_1_Slide() {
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
          4. 변경 관리
        </span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>
          4.1 변경 계획 수립
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 변경 계획 및 리스크 평가
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          변경 대상 자원과 실행 계획을 정의하고, 독립적인 영향도/긴급도 평가 결과에 따라 최적의 승인 경로로 라우팅하는 프로세스입니다.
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
