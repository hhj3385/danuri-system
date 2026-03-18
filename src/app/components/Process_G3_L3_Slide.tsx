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

const ACCENT = "#0f766e";

/* ── RpItem 목록 ──────────────────────────────────────────── */

const ITEMS: RpItem[] = [
  {
    num: "3.3.1",
    title: "AI 2-Layer 자동 분류",
    description: "1차 키워드 매칭 + 2차 LLM 2-Layer: 접수된 SR의 카테고리·유형·우선순위 AI 자동 판정 (Bypass + LLM 추론)",
    actions: ["1차 키워드 매칭 + 2차 LLM 2-Layer: 접수된 SR의 카테고리·유형·우선순위 AI 자동 판정 (Bypass + LLM 추론)"],
    ...rpTypeMeta("backend"),
    tag: "시스템 자동",
  },
  {
    num: "3.3.2a",
    title: "[처리 담당자] 자동 분류 결과 검토 및 보정",
    description: "AI 분류 결과 확인 후 카테고리·우선순위 수동 조정",
    actions: ["AI 분류 결과 확인 후 카테고리·우선순위 수동 조정"],
    ...rpTypeMeta("screen"),
    tag: "처리 담당자",
  },
  {
    num: "3.3.2b",
    title: "[프로젝트 오너] 우선순위 독립 평가 및 Override",
    description: "자동 판정이 부적절한 경우 영향도·긴급도(영향도×긴급도) 독립 평가 후 Override",
    actions: ["자동 판정이 부적절한 경우 영향도·긴급도(영향도×긴급도) 독립 평가 후 Override"],
    ...rpTypeMeta("screen"),
    tag: "프로젝트 오너",
  },
  {
    num: "3.3.2c",
    title: "고객사 담당자 분류 결과 확인",
    description: "소속 프로젝트 내 티켓 분류 결과 조회 (수정 권한 없음, 읽기 전용)",
    actions: ["소속 프로젝트 내 티켓 분류 결과 조회 (수정 권한 없음, 읽기 전용)"],
    ...rpTypeMeta("screen"),
    tag: "고객사 계정",
  },
  {
    num: "3.3.3",
    title: "접수 이력 Append-only 자동 저장",
    description: "분류/보정 이력 단방향 메모(DB) 자동 기록 (수정/삭제 불가, 데이터 불변성 원칙)",
    actions: ["분류/보정 이력 단방향 메모(DB) 자동 기록 (수정/삭제 불가, 데이터 불변성 원칙)"],
    ...rpTypeMeta("backend"),
    tag: "시스템 자동",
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
      <FlowStart label="SR 접수 완료" sub="3.3.1 AI 2-Layer 분류" />
      <ArrowDown />

      {/* 3.3.1 AI 2-Layer 자동 분류 */}
      <FlowNode num="3.3.1" title="AI 2-Layer 자동 분류" type="backend" active={selected === 0} onClick={() => onSelect(0)} />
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
          분류 결과 생성 완료 → 사람 검토 단계
        </span>
      </div>
      <ArrowDown />

      {/* 병렬 3개 박스 행 */}
      <div style={{ display: "flex", flexDirection: "row", gap: cp(16), alignItems: "stretch" }}>
        <FlowNode num="3.3.2a" title="[처리 담당자] 카테고리 보정" type="screen" active={selected === 1} onClick={() => onSelect(1)} compact />
        <FlowNode num="3.3.2b" title="[프로젝트 오너] 우선순위 Override" type="screen" active={selected === 2} onClick={() => onSelect(2)} compact />
        <FlowNode num="3.3.2c" title="고객사 결과 확인 (읽기전용)" type="screen" active={selected === 3} onClick={() => onSelect(3)} compact />
      </div>
      <ArrowDown />

      {/* 3.3.3 Append-only 이력 자동 저장 */}
      <FlowNode num="3.3.3" title="Append-only 이력 자동 저장" type="backend" active={selected === 4} onClick={() => onSelect(4)} />
      <ArrowDown />

      {/* FlowEnd */}
      <FlowEnd label="분류 완료 → 3.4 담당자 배정" />
    </div>
  );
}

/* ── 메인 슬라이드 ────────────────────────────────────────── */

export default function Process_G3_L3_Slide() {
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
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#9ca3af" }}>3. 인시던트/요청(SR) 관리</span>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#d1d5db" }}>&gt;</span>
        <span style={{ fontFamily: FN, fontSize: px(5.5), fontWeight: 700, color: ACCENT }}>3-L3. AI 2-Layer 자동 분류 상세</span>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#6b7280", marginLeft: px(4) }}>— 3.3.1 키워드 매칭·LLM 추론 2단계 분류 상세</span>
      </div>

      {/* 서브 캡션 바 */}
      <div style={{
        padding: `${px(5)}px ${px(18)}px`,
        background: hexToRgba(ACCENT, 0.04),
        borderBottom: `${px(0.5)}px solid ${hexToRgba(ACCENT, 0.12)}`,
      }}>
        <p style={{ fontFamily: FN, fontSize: px(4.2), color: "#374151", lineHeight: 1.55, margin: 0 }}>
          1차 키워드 매칭으로 즉시 분류하고, 실패 시 LLM 2차 추론을 거쳐 AI 분류 결과를 생성합니다. 이후 처리 담당자·프로젝트 오너·고객사가 각 역할로 검토 및 보정합니다
        </p>
      </div>

      {/* 3-패널 영역 */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel
          subject="시스템 / 처리 담당자 / 프로젝트 오너 / 고객사 계정"
          screen="AI 분류 결과 화면 / 티켓 분류 보정 UI / 우선순위 Override 뷰 / 고객사 읽기전용 확인 화면"
          description="접수된 SR에 대해 1차 키워드 매칭이 성공하면 즉시 카테고리가 설정됩니다. 실패 시 2차 LLM 추론을 거쳐 분류 결과를 생성합니다. 이후 처리 담당자는 결과를 보정하고, 프로젝트 오너는 우선순위를 독립 평가하며, 고객사는 읽기 전용으로 확인합니다. 최종 이력은 Append-only로 자동 저장됩니다."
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
