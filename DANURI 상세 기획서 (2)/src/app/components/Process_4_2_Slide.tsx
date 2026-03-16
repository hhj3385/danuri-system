// Process_4_2_Slide.tsx
// "4.2. 변경 승인 (CAB/ECAB)" — 그룹 4 · C타입 혼합
// 흐름: 시작 → 4.2.1(유형 판별·Backend) → 3-track 분기
//         ├─ A(표준): 4.2.2 자동 승인 → 4.3 직행
//         ├─ B(일반): 4.2.3 CAB 검토  ─┐
//         └─ C(긴급): 4.2.4 ECAB 가동  ┴─ 4.2.5 최종 결재 → 종료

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
function rp(n: number) { return Math.round(n * S * 0.60); }

// ★ 그룹 4 ACCENT — #f59e0b (앰버)
const ACCENT      = "#f59e0b";

// ★ 범례 색상 상수 (PROCESS_RULES.md §18)
const C_START     = "#226bef";
const C_END       = "#111";
const C_ARROW     = "#374151";
const C_DATA      = "#9ca3af";
const C_BORDER    = "#555";
const C_LIFECYCLE = "#d97706";

// ─── 트랙 색상 (뱃지/레이블 한정, 노드 배경에는 미사용) ─────────────────────
const C_STD_TRK   = C_LIFECYCLE;              // 표준·고속도로 — 주황
const C_CAB_TRK   = C_START;                  // 일반·국도 — 파랑
const C_ECAB_TRK  = ACCENT;                   // 긴급·비상망 — 앰버

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    // ── 노드 1: 유형 판별 및 자동 라우팅 (backend) ───────────────────────────
    num: "4.2.1",
    title: "유형 판별 및 자동 라우팅",
    description:
      "4.1 단계에서 저장된 영향도와 긴급도 점수를 대입하여 변경 트랙을 자동 판별합니다. 판단 기준은 환경 설정에서 유연하게 변경할 수 있습니다.",
    actions: [
      "위험도 매트릭스(기본/커스텀)를 기반으로 변경 유형(Standard / Normal / Emergency) 자동 맵핑.",
      "각 유형에 사전 정의된 승인권자(또는 그룹)에게 결재 요청 알림 자동 발송.",
    ],
    typeLabel: "백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_BORDER,
    tag: "Backend",
    tagColor: "#6b7280",
    tagBg: "rgba(107,114,128,0.1)",
  },
  {
    // ── 노드 2: 자동 승인 패스 — 표준 변경 (lifecycle) ──────────────────────
    num: "4.2.2",
    title: "자동 승인 패스 (표준 변경)",
    description:
      "반복적이고 위험도가 매우 낮아 사전에 합의된 '표준 변경(Standard)' 건에 대해 인적 결재를 생략하고 즉시 승인 처리하는 우회 경로입니다.",
    actions: [
      "승인 대기 단계를 생략하고 즉시 시스템 자동 승인(Auto-approve) 처리.",
      "[4.3 작업 실행] 단계로 직행하도록 상태 전이.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Standard / 고속도로",
    tagColor: C_STD_TRK,
    tagBg: "rgba(217,119,6,0.1)",
    note: "인적 결재 없이 자동 처리된 건은 'System Auto-Approved' 감사 로그(Audit Log)가 반드시 남아야 합니다.",
  },
  {
    // ── 노드 3: CAB 검토 — 일반 변경 (screen) ──────────────────────────────
    num: "4.2.3",
    title: "CAB 검토 (일반 변경)",
    description:
      "일반적인 리스크를 가진 변경 건에 대해 변경심의위원회(CAB, Change Advisory Board) 또는 지정된 책임자가 계획의 타당성을 꼼꼼히 검토하는 정규 경로입니다.",
    actions: [
      "승인권자가 결재 대기함에서 티켓의 롤백 계획 및 일정 적합성 확인.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
    tag: "Normal CAB / 국도",
    tagColor: C_CAB_TRK,
    tagBg: "rgba(34,107,239,0.1)",
  },
  {
    // ── 노드 4: ECAB 우회 가동 — 긴급 변경 (screen) ────────────────────────
    num: "4.2.4",
    title: "ECAB 우회 가동 (긴급 변경)",
    description:
      "심각한 서비스 장애를 해결하기 위한 '긴급 변경(Emergency)' 건에 대해, 최소한의 필수 인원(ECAB)만으로 신속하게 결재를 진행하는 비상 경로입니다.",
    actions: [
      "일반 결재 라인을 무시하고 최상위 책임자에게 즉각적인 모바일/메신저 긴급 승인 요청.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
    tag: "Emergency / 비상망",
    tagColor: C_ECAB_TRK,
    tagBg: "rgba(245,158,11,0.12)",
  },
  {
    // ── 노드 5: 최종 결재 처리 및 루프백 (lifecycle) ────────────────────────
    num: "4.2.5",
    title: "최종 결재 처리 및 루프백",
    description:
      "승인권자의 최종 결정(승인/반려)에 따라 생애 주기를 다음 단계로 넘기거나, 이전 단계로 되돌려 방어(Fail-safe)하는 핵심 상태 관리 기능입니다.",
    actions: [
      "승인 시: 작업 권한이 활성화되며 티켓 상태가 [4.3 변경 작업 수행]으로 전이.",
      "반려 시: 프로세스를 종료하지 않고, 알림과 함께 [4.1 변경 계획 수립] 단계로 루프백(Loop-back)시켜 담당자가 계획을 보완하도록 유도.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Lifecycle / 분기",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
    stateManagement: true,
    stateLabel: "최종 결재 상태 전이",
    stateText:
      "승인권자의 최종 결정이 저장되는 순간 티켓 생애 주기가 전환됩니다. 승인 시 4.3으로 전진, 반려 시 4.1로 후진(안전망)합니다.",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="승인권자 (PM, 책임자 등) 및 시스템"
      version="v1.0 - 2026.03.04"
      screen="결재 대기함 / 승인 상세(검토) 화면"
      description="4.1에서 산출된 위험도(영향도/긴급도)에 따라 시스템이 티켓을 3가지 트랙으로 자동 분류합니다. 이후 조건에 맞는 승인권자(CAB/ECAB)가 작업을 검토하며, 최종 결과에 따라 다음 단계로 전이되거나 이전 단계로 루프백(Loop-back)됩니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── 공용 플로우 요소 ─────────────────────────────────────────────────────────

function ArrowDown({ dashed, color }: { dashed?: boolean; color?: string }) {
  const c = color ?? (dashed ? C_DATA : C_ARROW);
  const h = cp(20);
  return (
    <div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={h} viewBox={`0 0 12 ${h}`} fill="none">
        <line x1="6" y1="0" x2="6" y2={h - 8}
          stroke={c} strokeWidth="2.5"
          strokeDasharray={dashed ? "4 3" : undefined} />
        <path d={`M2 ${h - 11}L6 ${h}L10 ${h - 11}`} fill={c} />
      </svg>
    </div>
  );
}

function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: C_START,
      padding: `${cp(10)}px ${cp(24)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>{sub}</p>}
    </div>
  );
}

function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: C_END,
      padding: `${cp(10)}px ${cp(24)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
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
        padding: `${cp(5)}px ${cp(14)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
        maxWidth: cp(440),
      }}>
        <div style={{
          width: cp(5), height: cp(5), borderRadius: "50%",
          background: C_START, flexShrink: 0,
          boxShadow: `0 0 0 ${cp(2)}px rgba(34,107,239,0.18)`,
        }} />
        <p style={{ fontFamily: FN, fontSize: cp(8.5), color: "#1d4ed8", lineHeight: 1.5 }}>{label}</p>
      </div>
    </div>
  );
}

/** 범례 §18 준수 FlowNode */
function FlowNode({ item, active, onClick, compact = false }: {
  item: RpItem; active: boolean; onClick: () => void; compact?: boolean;
}) {
  const isLifecycle = item.tag?.startsWith("Lifecycle") || item.tag?.startsWith("Standard") || item.tag?.startsWith("Backend");
  const isMixed     = item.typeLabel?.includes("+");

  const inactiveBg   = isLifecycle ? "#f0f0f0" : "#fff";
  const borderStyle  = isLifecycle ? "dashed"  : "solid";

  // 활성 border 결정
  let activeBorder = C_LIFECYCLE;
  if (!isLifecycle) {
    if (item.tag?.startsWith("Emergency")) activeBorder = ACCENT;
    else if (item.tag?.startsWith("Normal") || item.tag?.startsWith("CAB")) activeBorder = C_START;
    else activeBorder = C_START;
  }

  const activeBg   = isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(34,107,239,0.07)";
  const activeGlow = isLifecycle ? "rgba(217,119,6,0.12)" : "rgba(34,107,239,0.12)";

  const nodeW = compact ? cp(118) : cp(192);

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
        <span style={{ fontFamily: FM, fontSize: cp(compact ? 7.5 : 8.5), color: C_DATA }}>{item.num}</span>
        {item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(compact ? 6.5 : 7.5),
            color: item.tagColor ?? C_LIFECYCLE,
            background: item.tagBg ?? "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
            whiteSpace: "nowrap",
          }}>
            {item.tag}
          </span>
        )}
        {isMixed && !item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7), color: ACCENT,
            background: "rgba(245,158,11,0.1)",
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            화면+백엔드
          </span>
        )}
      </div>
    </div>
  );
}

// ─── 루프백 SVG (4.2.5 → 4.1) ────────────────────────────────────────────────

function LoopbackArrow({ nodeW }: { nodeW: number }) {
  const LW  = Math.round(nodeW * 0.55);  // 왼쪽 오프셋 (노드 너비 전체 바깥)
  const H   = cp(44);
  const MID = Math.round(H / 2);
  return (
    <div style={{ position: "relative", width: nodeW, height: H, flexShrink: 0 }}>
      <svg
        width={nodeW + LW} height={H}
        viewBox={`0 0 ${nodeW + LW} ${H}`}
        fill="none"
        style={{ position: "absolute", left: -LW, top: 0 }}
      >
        {/* 오른쪽 노드 중심 → 왼쪽 바깥 수평 */}
        <line x1={nodeW + LW} y1={MID} x2={0} y2={MID}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        {/* 왼쪽 수직 위로 */}
        <line x1={0} y1={MID} x2={0} y2={0}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        {/* 화살표: 위쪽 */}
        <path d={`M${-3.5} 8 L0 0 L3.5 8`} fill={C_DATA} />
      </svg>
      {/* 루프백 레이블 */}
      <div style={{
        position: "absolute",
        left: -LW - cp(2),
        top: Math.round(H * 0.55),
        background: "rgba(156,163,175,0.1)",
        border: `${cp(0.8)}px dashed ${C_DATA}`,
        borderRadius: cp(12),
        padding: `${cp(2)}px ${cp(6)}px`,
        whiteSpace: "nowrap",
      }}>
        <span style={{ fontFamily: FN, fontSize: cp(7), color: "#9ca3af" }}>
          반려 시 4.1로 Loop-back
        </span>
      </div>
    </div>
  );
}

// ─── CenterPanel — 혼합 C타입 ────────────────────────────────────────────────

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  // ── 3-way 분기 치수 ─────────────────────────────────────────────────────
  const NW    = cp(118);                    // 분기 노드 너비
  const BGAP  = cp(14);                     // 노드 간 간격
  const BW    = NW * 3 + BGAP * 2;         // 분기 섹션 전체 너비
  const SERIAL_W = cp(192);                 // 직렬 노드 너비

  // 각 열 중심 x (0-based from BW left)
  const CA  = Math.round(NW / 2);                        // Track A (좌)
  const CB  = NW + BGAP + Math.round(NW / 2);            // Track B (중) = BCX
  const CC  = (NW + BGAP) * 2 + Math.round(NW / 2);     // Track C (우)
  const BCX = Math.round(BW / 2);                        // 전체 중심 = CB

  const FH = cp(46);
  const FY = Math.round(FH * 0.42);   // Fork 수평바 y
  const MY = Math.round(FH * 0.55);   // Merge 수평바 y

  // Loopback 치수
  const LW = Math.round(SERIAL_W * 0.65);  // 노드 바깥 왼쪽 오프셋
  const LH = cp(44);
  const LMID = Math.round(LH / 2);

  // 트랙 레이블 스타일
  const trkLabel = (label: string, color: string, bg: string): React.CSSProperties => ({
    fontFamily: FM, fontSize: cp(7.5), color, background: bg,
    padding: `${cp(1)}px ${cp(7)}px`, borderRadius: cp(20), whiteSpace: "nowrap",
  });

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
          background: "rgba(245,158,11,0.1)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>4.2 변경 승인 (CAB/ECAB)</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="4.1에서 유입 (변경 계획 수립 완료)" sub="4.2 변경 승인" />
        <ArrowDown />

        {/* ② 4.2.1 유형 판별 (backend, 직렬) */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />

        {/* ③ 3-way 분기 섹션 — BW 고정 컨테이너 */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: BW }}>

          {/* Fork SVG: BCX→수평바(CA~CC)→ 3개 화살표 */}
          <svg width={BW} height={FH} viewBox={`0 0 ${BW} ${FH}`} fill="none" style={{ display: "block" }}>
            {/* 중심 수직 (4.2.1 → 수평바) */}
            <line x1={BCX} y1={0} x2={BCX} y2={FY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            {/* 수평 분기 바 (전체) */}
            <line x1={CA} y1={FY} x2={CC} y2={FY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            {/* A: 표준 — 주황 화살표 */}
            <line x1={CA} y1={FY} x2={CA} y2={FH} stroke={C_STD_TRK} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={`M${CA - 3.5} ${FH - 8} L${CA} ${FH} L${CA + 3.5} ${FH - 8}`} fill={C_STD_TRK} />
            {/* B: 일반 — 파랑 화살표 */}
            <line x1={CB} y1={FY} x2={CB} y2={FH} stroke={C_CAB_TRK} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={`M${CB - 3.5} ${FH - 8} L${CB} ${FH} L${CB + 3.5} ${FH - 8}`} fill={C_CAB_TRK} />
            {/* C: 긴급 — 앰버 화살표 */}
            <line x1={CC} y1={FY} x2={CC} y2={FH} stroke={C_ECAB_TRK} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={`M${CC - 3.5} ${FH - 8} L${CC} ${FH} L${CC + 3.5} ${FH - 8}`} fill={C_ECAB_TRK} />
          </svg>

          {/* 분기 노드 3개 */}
          <div style={{ display: "flex", gap: BGAP, alignItems: "flex-start" }}>

            {/* Track A: 표준 변경 — 직행 */}
            <div style={{ width: NW, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4) }}>
              <span style={trkLabel("트랙 A · 표준", C_STD_TRK, "rgba(217,119,6,0.1)")}>트랙 A · 표준</span>
              <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} compact />
              {/* A → 4.3 직행 */}
              <svg width={cp(10)} height={cp(14)} viewBox="0 0 10 14" fill="none">
                <line x1="5" y1="0" x2="5" y2="8" stroke={C_STD_TRK} strokeWidth="1.8" strokeDasharray="3 2" />
                <path d="M1 5L5 13L9 5" fill={C_STD_TRK} />
              </svg>
              <span style={{
                fontFamily: FN, fontSize: cp(7), color: C_STD_TRK,
                background: "rgba(217,119,6,0.08)",
                padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(12), whiteSpace: "nowrap",
              }}>→ 4.3 직행</span>
            </div>

            {/* Track B: 일반 변경 (CAB) */}
            <div style={{ width: NW, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4) }}>
              <span style={trkLabel("트랙 B · 일반", C_CAB_TRK, "rgba(34,107,239,0.09)")}>트랙 B · 일반</span>
              <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} compact />
            </div>

            {/* Track C: 긴급 변경 (ECAB) */}
            <div style={{ width: NW, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4) }}>
              <span style={trkLabel("트랙 C · 긴급", C_ECAB_TRK, "rgba(245,158,11,0.1)")}>트랙 C · 긴급</span>
              <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} compact />
            </div>
          </div>

          {/*
            Merge SVG:
            - A: 짧은 점선만 (직행 표시, 불투명 낮춤)
            - B: CB↓MY (파랑)
            - C: CC↓MY (앰버)
            - 수평 합류 바: CB~CC at MY
            - 중심 수직 화살표: BCX(=CB)↓FH  ← 핵심 수정
          */}
          <svg width={BW} height={FH} viewBox={`0 0 ${BW} ${FH}`} fill="none" style={{ display: "block" }}>
            {/* A: 직행이므로 짧고 흐린 선만 */}
            <line x1={CA} y1={0} x2={CA} y2={Math.round(MY * 0.45)}
              stroke={C_STD_TRK} strokeWidth="1.4" strokeDasharray="3 3" strokeOpacity="0.3" />
            {/* B: CB → MY */}
            <line x1={CB} y1={0} x2={CB} y2={MY} stroke={C_CAB_TRK} strokeWidth="1.8" strokeDasharray="4 3" />
            {/* C: CC → MY */}
            <line x1={CC} y1={0} x2={CC} y2={MY} stroke={C_ECAB_TRK} strokeWidth="1.8" strokeDasharray="4 3" />
            {/* 수평 합류 바: CB ~ CC */}
            <line x1={CB} y1={MY} x2={CC} y2={MY} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            {/* 중심 수직 + 화살표: BCX(=CB) → FH */}
            <line x1={BCX} y1={MY} x2={BCX} y2={FH} stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={`M${BCX - 3.5} ${FH - 8} L${BCX} ${FH} L${BCX + 3.5} ${FH - 8}`} fill={C_DATA} />
          </svg>

          {/* 안내 레이블 */}
          <div style={{ marginBottom: cp(5), display: "flex", alignItems: "center", gap: cp(5) }}>
            <div style={{ width: cp(12), height: cp(1.5), background: "rgba(156,163,175,0.4)", borderRadius: 1 }} />
            <span style={{ fontFamily: FN, fontSize: cp(8), color: "#9ca3af", letterSpacing: "0.02em" }}>
              트랙 B·C만 4.2.5로 합류 · 트랙 A는 4.3 직행
            </span>
            <div style={{ width: cp(12), height: cp(1.5), background: "rgba(156,163,175,0.4)", borderRadius: 1 }} />
          </div>

          {/* ④ 4.2.5 최종 결재 (lifecycle, BCX 정렬) */}
          <FlowNode item={L3_ITEMS[4]} active={selected === 4} onClick={() => onSelect(4)} />

          {/*
            LoopbackArrow:
            - 컨테이너 div: width=SERIAL_W, BW 안에서 flex center 정렬
            - SVG width=LW, position left=-LW → 노드 왼쪽 바깥으로 돌출
            - SVG 좌표계: x=LW = 노드 왼쪽 끝, x=8 = 꺾임점(far-left)
            - 수평: x=LW(노드 left edge) → x=8
            - 수직: x=8, y=LMID → y=8 (위로)
            - 화살표: y=8 위를 향함
          */}
          <div style={{ position: "relative", width: SERIAL_W, height: LH, flexShrink: 0 }}>
            <svg
              width={LW} height={LH}
              viewBox={`0 0 ${LW} ${LH}`}
              fill="none"
              overflow="visible"
              style={{ position: "absolute", left: -LW, top: 0 }}
            >
              {/* 수평: 노드 왼쪽 끝(x=LW) → 꺾임점(x=8) */}
              <line
                x1={LW} y1={LMID}
                x2={8}  y2={LMID}
                stroke={C_DATA} strokeWidth="1.6" strokeDasharray="4 3"
              />
              {/* 수직: 꺾임점에서 위로 */}
              <line
                x1={8} y1={LMID}
                x2={8} y2={8}
                stroke={C_DATA} strokeWidth="1.6" strokeDasharray="4 3"
              />
              {/* 위쪽 화살표 */}
              <path d="M4 18 L8 8 L12 18" fill={C_DATA} />
            </svg>
            {/* Loop-back 레이블: 꺾임점 바로 오른쪽 */}
            <div style={{
              position: "absolute",
              left: -LW + cp(14),
              top: Math.round(LH * 0.52),
              background: "rgba(156,163,175,0.08)",
              border: `${cp(0.8)}px dashed ${C_DATA}`,
              borderRadius: cp(12),
              padding: `${cp(2)}px ${cp(6)}px`,
              whiteSpace: "nowrap",
            }}>
              <span style={{ fontFamily: FN, fontSize: cp(7), color: "#9ca3af" }}>
                반려 시 4.1로 Loop-back
              </span>
            </div>
          </div>
        </div>

        {/* ⑤ 종료 */}
        <ArrowDown />
        <FlowEnd label="결재 최종 결정" />
        <FlowAutoTransition label="승인 시 4.3 변경 작업 수행으로 자동 전이 / 반려 시 4.1 변경 계획 수립으로 루프백(Loop-back)" />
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

export default function Process_4_2_Slide() {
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
          4.2 변경 승인 (CAB/ECAB)
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 변경 승인 및 라우팅
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          위험도 평가 결과에 따라 표준(고속도로), 일반(국도), 긴급(비상망) 3-트랙으로 분기하여 최적의 결재 프로세스를 가동하는 프로세스입니다.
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
          midContent={(item, idx) => {
            if (idx !== 0) return null;
            const RULES = [
              {
                condition: "영향도·긴급도 모두 하(Low)",
                track: "표준 (Standard)",
                label: "고속도로",
                color: C_LIFECYCLE,
                bg: "rgba(217,119,6,0.08)",
                border: "rgba(217,119,6,0.25)",
                dot: C_LIFECYCLE,
              },
              {
                condition: "하나라도 중(Medium) 포함",
                track: "일반 (Normal)",
                label: "국도",
                color: C_START,
                bg: "rgba(34,107,239,0.07)",
                border: "rgba(34,107,239,0.2)",
                dot: C_START,
              },
              {
                condition: "긴급도가 상(High)",
                track: "긴급 (Emergency)",
                label: "비상망",
                color: ACCENT,
                bg: "rgba(245,158,11,0.08)",
                border: "rgba(245,158,11,0.3)",
                dot: ACCENT,
              },
            ];
            return (
              <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
                <p style={{
                  fontFamily: FN, fontSize: rp(9), fontWeight: 700,
                  color: "#9ca3af", letterSpacing: "1px",
                  textTransform: "uppercase" as const,
                }}>라우팅 판단 기준</p>
                <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
                  {RULES.map((r, i) => (
                    <div key={i} style={{
                      display: "flex", alignItems: "stretch",
                      border: `${px(0.667)}px solid ${r.border}`,
                      borderRadius: rp(8),
                      background: r.bg,
                      overflow: "hidden",
                    }}>
                      {/* 왼쪽 컬러 바 */}
                      <div style={{ width: rp(3), background: r.color, flexShrink: 0 }} />
                      <div style={{ flex: 1, padding: `${rp(8)}px ${rp(10)}px`, display: "flex", flexDirection: "column", gap: rp(3) }}>
                        {/* 조건 */}
                        <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#374151", lineHeight: 1.4 }}>
                          {r.condition}
                        </p>
                        {/* 화살표 + 트랙 */}
                        <div style={{ display: "flex", alignItems: "center", gap: rp(5) }}>
                          <span style={{ fontFamily: FM, fontSize: rp(8), color: "#9ca3af" }}>→</span>
                          <span style={{
                            fontFamily: FM, fontSize: rp(9), fontWeight: 700,
                            color: r.color,
                          }}>{r.track}</span>
                          <span style={{
                            fontFamily: FN, fontSize: rp(8),
                            color: r.color,
                            background: `rgba(0,0,0,0.04)`,
                            padding: `${rp(1)}px ${rp(6)}px`,
                            borderRadius: rp(20),
                            border: `${px(0.5)}px solid ${r.border}`,
                          }}>{r.label}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p style={{ fontFamily: FN, fontSize: rp(8.5), color: "#9ca3af", lineHeight: 1.5, marginTop: rp(2) }}>
                  ※ 우선순위: 긴급 &gt; 일반 &gt; 표준 순으로 적용
                </p>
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