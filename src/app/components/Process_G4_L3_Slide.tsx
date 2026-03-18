import { useState } from "react";
import React from "react";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";
import { ProcessRightPanel, rpTypeMeta, RpItem } from "./ProcessRightPanel";

const S  = 2.65;
const LP = S * 0.78;
const RP = S * 0.612;
const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";
function px(n: number) { return Math.round(n * S); }
function lp(n: number) { return Math.round(n * LP); }
function rp(n: number) { return Math.round(n * RP); }
function cp(n: number) { return Math.round(n * S * 0.60); }
function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

const ACCENT = "#b45309";

/* ── RpItem 목록 ──────────────────────────────────────────── */

const ITEMS: RpItem[] = [
  {
    num: "4.2.1a",
    title: "표준 변경 자동 승인",
    description: "사전 정의된 표준 변경 유형은 CAB 없이 시스템 자동 승인 처리",
    actions: ["사전 정의된 표준 변경 유형은 CAB 없이 시스템 자동 승인 처리"],
    ...rpTypeMeta("backend"),
    tag: "시스템 자동",
  },
  {
    num: "4.2.1b",
    title: "[승인권자] 일반 변경 CAB 승인",
    description: "변경자문위원회(CAB) 심의 후 승인/조건부 승인/반려 결정",
    actions: ["변경자문위원회(CAB) 심의 후 승인/조건부 승인/반려 결정"],
    ...rpTypeMeta("screen"),
    tag: "승인권자",
  },
  {
    num: "4.2.1c",
    title: "[승인권자] 긴급 변경 ECAB 우회 승인",
    description: "장애/긴급 복구 등 ECAB 긴급 승인 프로세스 (1인 이상 승인권자 필수)",
    actions: ["장애/긴급 복구 등 ECAB 긴급 승인 프로세스 (1인 이상 승인권자 필수)"],
    ...rpTypeMeta("screen"),
    tag: "승인권자",
  },
  {
    num: "4.2.2",
    title: "승인/반려 결정 및 이력 저장",
    description: "승인/반려 결과 Append-only DB 저장 + 결정 알림 자동 발송",
    actions: ["승인/반려 결과 Append-only DB 저장 + 결정 알림 자동 발송"],
    ...rpTypeMeta("backend"),
    tag: "시스템 자동",
  },
  {
    num: "Loop-back",
    title: "반려 시 4.1 변경 계획 수립 롤백",
    description: "상태값 'Rejected' 전환 + 롤백 트리거 실행 + 반려 이력 DB 저장 + 보정 요청 알림 발송",
    actions: ["상태값 'Rejected' 전환 + 롤백 트리거 실행 + 반려 이력 DB 저장 + 보정 요청 알림 발송"],
    ...rpTypeMeta("backend"),
    tag: "Loop-back",
    extraBadge: { label: "⟲ Rollback", color: "#d97706", bg: "rgba(217,119,6,0.1)" },
  },
];

/* ── Divider ──────────────────────────────────────────────── */

function Divider() {
  return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />;
}

/* ── ArrowDown ────────────────────────────────────────────── */

function ArrowDown() {
  return (
    <div style={{ height: cp(22), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={cp(22)} viewBox="0 0 12 22" fill="none">
        <line x1="6" y1="0" x2="6" y2="14" stroke="#374151" strokeWidth="2.5" />
        <path d="M2 10L6 21L10 10" fill="#374151" />
      </svg>
    </div>
  );
}

/* ── FlowStart / FlowEnd ─────────────────────────────────── */

function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: ACCENT,
      padding: `${cp(11)}px ${cp(28)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      minWidth: cp(170), boxShadow: `0 ${cp(3)}px ${cp(12)}px ${hexToRgba(ACCENT, 0.25)}`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(13), fontWeight: 700, color: "white", whiteSpace: "nowrap", margin: 0 }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9.5), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap", margin: 0 }}>{sub}</p>}
    </div>
  );
}

function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: "#111",
      padding: `${cp(11)}px ${cp(28)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
      minWidth: cp(170),
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(13), fontWeight: 700, color: "white", whiteSpace: "nowrap", margin: 0 }}>{label}</p>
    </div>
  );
}

/* ── FlowNode ─────────────────────────────────────────────── */

function FlowNode({ num, title, type, active, onClick, compact }: {
  num: string; title: string; type: "screen" | "backend" | "lifecycle" | "mixed";
  active: boolean; onClick: () => void; compact?: boolean;
}) {
  const isBackend = type === "backend";
  const borderColor = active ? ACCENT : (isBackend ? "#888" : "#555");
  const bg = active ? hexToRgba(ACCENT, 0.07) : (isBackend ? "#f0f0f0" : "#fff");
  return (
    <div onClick={onClick} style={{
      borderRadius: 9999,
      background: bg,
      border: `${cp(1.5)}px solid ${borderColor}`,
      padding: compact ? `${cp(9)}px ${cp(16)}px` : `${cp(11)}px ${cp(24)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
      cursor: "pointer",
      minWidth: compact ? cp(140) : cp(210),
      boxShadow: active ? `0 0 0 ${cp(3)}px ${hexToRgba(ACCENT, 0.12)}` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
      transition: "all 0.18s ease",
    }}>
      <p style={{ fontFamily: FN, fontSize: compact ? cp(11) : cp(13), fontWeight: 700,
        color: active ? ACCENT : "#111", textAlign: "center",
        whiteSpace: "nowrap", transition: "color 0.18s", margin: 0 }}>
        {title}
      </p>
      <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{num}</span>
    </div>
  );
}

/* ── LoopBackBox ──────────────────────────────────────────── */

function LoopBackBox({ active, onClick }: { active: boolean; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{
      borderRadius: 9999,
      background: active ? "rgba(217,119,6,0.15)" : "rgba(217,119,6,0.08)",
      border: `${cp(1.5)}px dashed #d97706`,
      padding: `${cp(9)}px ${cp(16)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
      cursor: "pointer",
      minWidth: cp(130),
      boxShadow: active ? `0 0 0 ${cp(3)}px rgba(217,119,6,0.18)` : "none",
      transition: "all 0.18s ease",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#d97706", textAlign: "center", margin: 0 }}>
        반려 → 4.1 수정
      </p>
      <span style={{ fontFamily: FM, fontSize: cp(9), color: "#d97706" }}>Loop-back</span>
    </div>
  );
}

/* ── CenterPanel ──────────────────────────────────────────── */

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{
      flex: 1, minWidth: 0, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${cp(18)}px ${cp(14)}px`,
      gap: 0,
    }}>
      {/* FlowStart */}
      <FlowStart label="4.1.3 트랙 라우팅 완료" sub="4-L3. CAB/ECAB 승인 상세" />
      <ArrowDown />

      {/* 분기 레이블 */}
      <div style={{
        background: hexToRgba(ACCENT, 0.05),
        border: `${cp(1)}px dashed ${hexToRgba(ACCENT, 0.3)}`,
        borderRadius: cp(8),
        padding: `${cp(6)}px ${cp(20)}px`,
        display: "flex", alignItems: "center", gap: cp(8),
      }}>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: ACCENT, margin: 0 }}>
          위험도 기반 3-트랙 분기
        </span>
      </div>
      <ArrowDown />

      {/* 병렬 3-트랙 */}
      <div style={{ display: "flex", flexDirection: "row", gap: cp(12), alignItems: "center" }}>
        <FlowNode num="4.2.1a" title={"표준 변경\n자동 승인"} type="backend" active={selected === 0} onClick={() => onSelect(0)} compact />
        <FlowNode num="4.2.1b" title={"일반 변경\nCAB 심의"} type="screen" active={selected === 1} onClick={() => onSelect(1)} compact />
        <FlowNode num="4.2.1c" title={"긴급 변경\nECAB 우회"} type="screen" active={selected === 2} onClick={() => onSelect(2)} compact />
      </div>
      <ArrowDown />

      {/* 4.2.2 승인/반려 결정 */}
      <FlowNode num="4.2.2" title="승인/반려 결정 및 이력 저장" type="backend" active={selected === 3} onClick={() => onSelect(3)} />
      <ArrowDown />

      {/* 승인/반려 결과 행 */}
      <div style={{ display: "flex", flexDirection: "row", gap: cp(16), alignItems: "center" }}>
        <FlowEnd label="승인 → 4.3 변경 작업 진행" />
        <LoopBackBox active={selected === 4} onClick={() => onSelect(4)} />
      </div>
    </div>
  );
}

/* ── 메인 슬라이드 ────────────────────────────────────────── */

export default function Process_G4_L3_Slide() {
  const [selected, setSelected] = useState(0);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        e.stopImmediatePropagation();
        setSelected((p) => Math.min(p + 1, ITEMS.length - 1));
      } else if (e.key === "ArrowLeft") {
        e.stopImmediatePropagation();
        setSelected((p) => Math.max(p - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: FP }}>
      {/* 헤더 */}
      <div style={{
        display: "flex", alignItems: "baseline", gap: px(6),
        padding: `${px(10)}px ${px(18)}px ${px(4)}px`,
        borderBottom: `${px(0.5)}px solid #e5e7eb`,
      }}>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#9ca3af" }}>Menu Structure</span>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#d1d5db" }}>&gt;</span>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#9ca3af" }}>4. 변경 관리</span>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#d1d5db" }}>&gt;</span>
        <span style={{ fontFamily: FN, fontSize: px(5.5), fontWeight: 700, color: ACCENT }}>4-L3. 변경 승인 트랙 상세 (CAB/ECAB)</span>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#6b7280", marginLeft: px(4) }}>— 4.2 표준·일반·긴급 3-트랙 + Loop-back 분기 상세</span>
      </div>

      {/* 서브 캡션 바 */}
      <div style={{
        padding: `${px(5)}px ${px(18)}px`,
        background: hexToRgba(ACCENT, 0.04),
        borderBottom: `${px(0.5)}px solid ${hexToRgba(ACCENT, 0.12)}`,
      }}>
        <p style={{ fontFamily: FN, fontSize: px(4.2), color: "#374151", lineHeight: 1.55, margin: 0 }}>
          위험도 기반 3-트랙(표준 자동승인·일반 CAB·긴급 ECAB) 분기 흐름과 반려 시 4.1로 되돌아가는 Loop-back 구조를 상세히 표현합니다
        </p>
      </div>

      {/* 3-패널 영역 */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel
          subject="승인권자 / 시스템"
          screen="트랙별 승인 대기함 / CAB 심의 화면 / ECAB 긴급 승인 뷰 / 반려 알림 화면"
          description="4.1.3에서 위험도 기반으로 3개 트랙 중 하나가 자동 선택됩니다. 표준 변경은 시스템이 자동 승인하고, 일반 변경은 CAB 위원회가 심의하며, 긴급 변경은 ECAB이 우회 승인합니다. 승인/반려 결과는 Append-only로 저장되며, 반려 시 상태값 Rejected + Loop-back으로 4.1 변경 계획 수립 단계로 돌아갑니다."
          version="v2.0 - 2026.03.18"
        >
          <LpStandardLegend />
        </ProcessLeftPanel>

        <Divider />
        <CenterPanel selected={selected} onSelect={setSelected} />
        <Divider />

        <ProcessRightPanel items={ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={ACCENT} />
      </div>
    </div>
  );
}
