// Process32Slide.tsx
// "3.2 변경 승인 (CAB/ECAB)" — Level 2 슬라이드
// 플로우: 시작(3.1 유입) → 3.2.1(라우팅) → 3-way split:
//   [표준] → 3.2.2(자동승인) → 3.3 직행
//   [일반] → 3.2.3(CAB)  → 3.2.5
//   [긴급] → 3.2.4(ECAB) → 3.2.5
// → 3.2.5(최종결재) → 승인→3.3 / 반려→3.1 루프백

import React from "react";
import { useState } from "react";
import svgPaths2 from "../../imports/svg-ys9bvnmsfm";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const S  = 2.65;
const LP = S * 0.78;
const RP = S * 0.612; // 오른쪽 디테일 패널 스케일 (절반으로 축소)

function px(n: number) { return Math.round(n * S); }
function lp(n: number) { return Math.round(n * LP); }
function rp(n: number) { return Math.round(n * RP); }
function cp(n: number) { return Math.round(n * S * 0.60); }

// ─── 3-Track 기하 상수 ───────────────────────────────────────────────────────

const TTW    = 540;          // Total Track Width (design units)
const COL_W  = TTW / 3;     // ≈ 180 per column
const C_STD  = TTW / 6;     // Standard col center ≈ 90
const C_NRM  = TTW / 2;     // Normal   col center = 270  (= TTW/2, overall center)
const C_EMG  = (TTW * 5) / 6; // Emergency col center ≈ 450
const FSPLIT = 340;          // Final-decision split SVG width

// 트랙 색상 팔레트
const TK = {
  standard:  { c: "#16a34a", bg: "rgba(22,163,74,0.07)",   bd: "rgba(22,163,74,0.38)",   label: "표준 변경", sub: "Standard · 고속도로",  badge: "Auto-Approve" },
  normal:    { c: "#226bef", bg: "rgba(34,107,239,0.08)",  bd: "rgba(34,107,239,0.32)",  label: "일반 변경", sub: "Normal CAB · 국도",     badge: "CAB 검토"     },
  emergency: { c: "#ef4444", bg: "rgba(239,68,68,0.07)",   bd: "rgba(239,68,68,0.38)",   label: "긴급 변경", sub: "Emergency · 비상망",    badge: "ECAB 우회"    },
};

// ─── L3 데이터 ────────────────────────────────────────────────────────────────

type L3Type = "screen" | "backend" | "lifecycle" | "mixed";

interface L3Item {
  num: string;
  title: string;
  shortTitle: string;
  type: L3Type;
  typeLabelOverride?: string;
  description: string;
  actions: string[];
  tag?: string;
  stateManagement?: boolean;
  track?: "standard" | "normal" | "emergency";
  routingInfo?: { approve: string; reject: string };
  note?: string;
}

const L3_ITEMS: L3Item[] = [
  {
    num: "3.2.1", shortTitle: "유형 판별 · 라우팅",
    title: "변경 유형 자동 판별 및 라우팅",
    type: "backend",
    description: "이전 단계에서 산출된 영향도와 긴급도 데이터를 조합하여 시스템이 변경의 유형을 결정하고 알맞은 결재선으로 티켓을 자동으로 보내는 기능입니다.",
    actions: [
      "긴급도와 영향도가 모두 '하'인 경우 → '표준 변경(Standard)' 트랙으로 분류.",
      "위험도가 '중~상'인 경우 → '일반 변경(Normal)' 트랙(CAB)으로 분류.",
      "긴급도가 '최상(장애 해결)'인 경우 → '긴급 변경(Emergency)' 트랙(ECAB)으로 분류.",
    ],
  },
  {
    num: "3.2.2", shortTitle: "자동 승인 패스",
    title: "표준 변경(Standard) 자동 승인 패스",
    type: "lifecycle",
    tag: "Lifecycle",
    stateManagement: true,
    track: "standard",
    description: "리스크가 낮고 반복적인 단순 작업에 대해 관리자의 결재 피로도를 줄이기 위해 승인을 생략하는 기능입니다.",
    actions: [
      "'표준 변경'으로 분류된 티켓은 CAB 검토를 거치지 않고 시스템이 자동으로 승인(Auto-approve) 처리.",
      "즉시 다음 단계인 [3.3 변경 작업 실행]으로 상태 전이.",
    ],
    note: "3.3 변경 작업 실행으로 즉시 자동 전이",
  },
  {
    num: "3.2.3", shortTitle: "CAB 검토",
    title: "일반 변경(Normal) CAB 승인 검토",
    type: "screen",
    track: "normal",
    description: "일반적인 시스템 변경 건에 대해 지정된 변경 자문 위원회(CAB) 위원들이 작업 및 롤백 계획의 타당성을 검토하는 기능입니다.",
    actions: [
      "시스템 책임자(PM) 및 주관기관 담당자에게 승인 대기 알림 발송.",
      "승인권자가 티켓의 '변경 계획'과 '롤백(Roll-back) 계획'을 확인하고 승인 또는 반려 결정.",
    ],
  },
  {
    num: "3.2.4", shortTitle: "ECAB 우회 가동",
    title: "긴급 변경(ECAB) 우회 승인 가동",
    type: "mixed",
    typeLabelOverride: "백엔드 + 화면",
    track: "emergency",
    description: "중대 장애 발생 시, 기존 결재권자가 부재중일 때 병목(Bottleneck) 현상을 막고 SLA를 방어하기 위한 긴급 대체 승인 기능입니다.",
    actions: [
      "시스템이 지정된 결재권자의 부재(미접속, 휴가 연동 등)를 인지하면, 즉시 차상위자 또는 사전 지정 총괄자에게 권한 위임(Escalation) 처리.",
      "대체 승인권자에게 모바일 푸시 및 긴급 알림을 발송하여 즉각적인 검토 및 승인 유도.",
    ],
  },
  {
    num: "3.2.5", shortTitle: "최종 결재 · 루프백",
    title: "최종 결재 처리 및 루프백(Loop-back)",
    type: "lifecycle",
    tag: "Lifecycle",
    stateManagement: true,
    description: "승인권자의 최종 결정에 따라 생애 주기를 다음 단계로 넘기거나, 이전 단계로 되돌려 방어하는 기능입니다.",
    actions: [
      "승인 시: 작업 권한이 활성화되며 티켓 상태가 [3.3 변경 작업 실행]으로 전이.",
      "반려 시: 에러로 프로세스를 종료하지 않고, 알림과 함께 [3.1 변경 계획 수립] 단계로 루프백(Loop-back)시켜 담당자가 계획을 보완하도록 유도.",
    ],
    routingInfo: {
      approve: "3.3 변경 작업 실행으로 상태 전이",
      reject: "3.1 변경 계획 수립으로 루프백 (담당자 계획 보완 유도)",
    },
  },
];

// ─── 타입 헬퍼 ────────────────────────────────────────────────────────────────

function typeBadgeProps(type: L3Type, track?: "standard" | "normal" | "emergency", labelOverride?: string) {
  if (type === "lifecycle") {
    if (track === "standard") return { label: labelOverride ?? "Lifecycle", color: "#16a34a", bg: "rgba(22,163,74,0.1)", accent: "#16a34a" };
    return { label: labelOverride ?? "Lifecycle", color: "#d97706", bg: "rgba(217,119,6,0.1)", accent: "#f59e0b" };
  }
  if (type === "backend")  return { label: labelOverride ?? "백엔드",        color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
  if (type === "mixed")    return { label: labelOverride ?? "백엔드 + 화면", color: "#7c3aed", bg: "rgba(124,58,237,0.09)", accent: "#7c3aed" };
  /* screen */              return { label: labelOverride ?? "화면 (프론트)", color: "#6b7280", bg: "rgba(107,114,128,0.08)", accent: "#226bef" };
}

// ─── LeftPanel ────────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="승인권자 (PM, 책임자 등) 및 시스템"
      screen="결재 대기함 / 승인 상세(검토) 화면"
      description="3.1에서 산출된 위험도(영향도/긴급도)에 따라 시스템이 티켓을 표준/일반/긴급 변경으로 자동 분류하고, 그에 맞는 결재 프로세스를 가동하여 작업을 통제합니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CenterPanel 서브 컴포넌트 ────────────────────────────────────────────────

function ArrowDown({ h = 14, color = "#9ca3af", dashed }: { h?: number; color?: string; dashed?: boolean }) {
  return (
    <div style={{ height: cp(h), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={cp(h)} viewBox={`0 0 12 ${h}`} fill="none">
        {dashed
          ? <line x1="6" y1="0" x2="6" y2={h - 6} stroke={color} strokeWidth="2.5" strokeDasharray="4 3" />
          : <line x1="6" y1="0" x2="6" y2={h - 6} stroke={color} strokeWidth="2.5" />}
        <path d={`M2 ${h - 10}L6 ${h - 1}L10 ${h - 10}`} fill={color} />
      </svg>
    </div>
  );
}

function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: "#226bef",
      padding: `${cp(9)}px ${cp(26)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      minWidth: cp(160), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.25)`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "white", whiteSpace: "nowrap" }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>{sub}</p>}
    </div>
  );
}

// 중앙 라우팅 노드 (3.2.1)
function CenterFlowNode({ item, active, onClick }: { item: L3Item; active: boolean; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{
      borderRadius: 9999,
      background: active ? "rgba(217,119,6,0.08)" : "#f8f8f8",
      border: `${cp(1.5)}px solid ${active ? "#d97706" : "#888"}`,
      padding: `${cp(9)}px ${cp(26)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
      cursor: "pointer", minWidth: cp(210),
      boxShadow: active ? `0 0 0 ${cp(3)}px rgba(217,119,6,0.12)` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
      transition: "all 0.18s ease",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: active ? "#d97706" : "#111", whiteSpace: "nowrap", transition: "color 0.18s" }}>
        {item.shortTitle}
      </p>
      <div style={{ display: "flex", gap: cp(6), alignItems: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{item.num}</span>
        <span style={{ fontFamily: FN, fontSize: cp(9), color: "#d97706", background: "rgba(217,119,6,0.09)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>백엔드</span>
      </div>
    </div>
  );
}

// 트랙별 컴팩트 노드
function TrackNode({ item, active, onClick }: { item: L3Item; active: boolean; onClick: () => void }) {
  const tk = item.track ? TK[item.track] : null;
  const isLifecycle = item.tag === "Lifecycle";
  const activeColor = tk?.c ?? "#226bef";
  const activeBg    = tk?.bg ?? "rgba(34,107,239,0.07)";
  const activeBd    = tk?.bd ?? "rgba(34,107,239,0.35)";

  return (
    <div onClick={onClick} style={{
      borderRadius: 9999,
      background: active ? activeBg : "#fff",
      border: `${cp(1.5)}px ${isLifecycle ? "dashed" : "solid"} ${active ? activeColor : "#555"}`,
      padding: `${cp(8)}px ${cp(18)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
      cursor: "pointer",
      minWidth: cp(155), maxWidth: cp(168),
      boxShadow: active
        ? `0 0 0 ${cp(3)}px ${activeBd}`
        : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
      transition: "all 0.18s ease",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: active ? activeColor : "#111", textAlign: "center", whiteSpace: "nowrap", transition: "color 0.18s" }}>
        {item.shortTitle}
      </p>
      <div style={{ display: "flex", gap: cp(5), alignItems: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(9), color: "#9ca3af" }}>{item.num}</span>
        {isLifecycle && (
          <span style={{ fontFamily: FN, fontSize: cp(8.5), color: tk?.c ?? "#d97706", background: tk ? tk.bg : "rgba(217,119,6,0.08)", padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20) }}>
            Lifecycle
          </span>
        )}
      </div>
    </div>
  );
}

// ─── SVG 커넥터들 ──────────────────────────────────────────────────────────────

// 3.2.1에서 3갈래로 분기
function TripleSplitSVG() {
  const W = cp(TTW), H = cp(28);
  const sx = cp(C_NRM);
  const lx = cp(C_STD);
  const mx = cp(C_NRM);
  const rx = cp(C_EMG);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      {/* → Standard (green) */}
      <path d={`M${sx} 0 C${sx} ${H * 0.4} ${lx} ${H * 0.65} ${lx} ${H}`} stroke={TK.standard.c} strokeWidth="2.2" fill="none" />
      <path d={`M${lx - 4} ${H - 7}L${lx} ${H}L${lx + 4} ${H - 7}`} fill={TK.standard.c} />
      {/* → Normal (blue, straight) */}
      <line x1={mx} y1={0} x2={mx} y2={H - 1} stroke={TK.normal.c} strokeWidth="2.2" />
      <path d={`M${mx - 4} ${H - 7}L${mx} ${H}L${mx + 4} ${H - 7}`} fill={TK.normal.c} />
      {/* → Emergency (red) */}
      <path d={`M${sx} 0 C${sx} ${H * 0.4} ${rx} ${H * 0.65} ${rx} ${H}`} stroke={TK.emergency.c} strokeWidth="2.2" fill="none" />
      <path d={`M${rx - 4} ${H - 7}L${rx} ${H}L${rx + 4} ${H - 7}`} fill={TK.emergency.c} />
    </svg>
  );
}

// Normal + Emergency → 중앙(Normal 위치)으로 수렴
// SVG covers right 2 columns (COL_W*2 wide)
// Normal: left half center → straight down
// Emergency: right half center → curves to Normal center
function MergeSVG() {
  const W = cp(COL_W * 2), H = cp(30);
  const nrmX = cp(COL_W * 0.5);
  const emgX = cp(COL_W * 1.5);
  const tgtX = nrmX;             // converge to Normal center

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      {/* Normal: straight */}
      <line x1={nrmX} y1={0} x2={nrmX} y2={H} stroke={TK.normal.c} strokeWidth="1.8" />
      {/* Emergency: curves left */}
      <path d={`M${emgX} 0 C${emgX} ${H * 0.45} ${tgtX} ${H * 0.7} ${tgtX} ${H}`}
        stroke={TK.emergency.c} strokeWidth="1.8" strokeDasharray="6 3" fill="none" />
      {/* Arrow tip at Normal center */}
      <path d={`M${tgtX - 4} ${H - 7}L${tgtX} ${H}L${tgtX + 4} ${H - 7}`} fill="#9ca3af" />
    </svg>
  );
}

// 최종 결재 분기: 왼쪽(반려→루프백) / 오른쪽(승인→3.3)
function FinalSplitSVG() {
  const W = cp(FSPLIT), H = cp(24);
  const cx = cp(FSPLIT * 0.5);
  const lx = cp(FSPLIT * 0.11);
  const rx = cp(FSPLIT * 0.89);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      {/* Left: rejection (red dashed) */}
      <path d={`M${cx} 0 C${cx} ${H * 0.4} ${lx} ${H * 0.65} ${lx} ${H}`} stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" fill="none" />
      <path d={`M${lx - 4} ${H - 7}L${lx} ${H}L${lx + 4} ${H - 7}`} fill="#ef4444" />
      {/* Right: approval (green solid) */}
      <path d={`M${cx} 0 C${cx} ${H * 0.4} ${rx} ${H * 0.65} ${rx} ${H}`} stroke="#16a34a" strokeWidth="2" fill="none" />
      <path d={`M${rx - 4} ${H - 7}L${rx} ${H}L${rx + 4} ${H - 7}`} fill="#16a34a" />
    </svg>
  );
}

// ─── 기타 플로우 컴포넌트 ────────────────────────────────────────────────────

// 표준 변경 직행 Exit 박스 (3.2.2 아래)
function StandardDirectExit() {
  return (
    <div style={{
      background: "rgba(22,163,74,0.07)",
      border: `${cp(1.5)}px dashed rgba(22,163,74,0.5)`,
      borderRadius: cp(10),
      padding: `${cp(8)}px ${cp(14)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
      minWidth: cp(140),
    }}>
      <span style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 700, color: "#16a34a", whiteSpace: "nowrap" }}>
        → 3.3 작업 실행
      </span>
      <span style={{ fontFamily: FM, fontSize: cp(8.5), color: "#16a34a", opacity: 0.75, whiteSpace: "nowrap" }}>
        Auto-approve · 직행
      </span>
    </div>
  );
}

// 최종 결재 다이아몬드
function ApprovalDiamond() {
  const size = cp(38);
  return (
    <div style={{ position: "relative", width: cp(130), height: cp(55), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", width: cp(170), height: cp(170), borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{
        position: "absolute", width: size, height: size,
        background: "linear-gradient(135deg, #f5f3ff 0%, #fff 100%)",
        border: `${cp(2)}px solid #7c3aed`,
        transform: "rotate(45deg)",
        boxShadow: `0 0 0 ${cp(3)}px rgba(124,58,237,0.12), 0 ${cp(4)}px ${cp(12)}px rgba(124,58,237,0.18)`,
      }} />
      <p style={{ position: "relative", zIndex: 1, fontFamily: FN, fontSize: cp(9.5), fontWeight: 700, color: "#5b21b6", textAlign: "center", lineHeight: 1.3, whiteSpace: "pre-line" }}>
        {"최종\n결재 결정"}
      </p>
    </div>
  );
}

// 최종 Exit 노드
function FinalExitNode({ label, sub, type }: { label: string; sub: string; type: "approve" | "reject" }) {
  const isApprove = type === "approve";
  const color  = isApprove ? "#16a34a" : "#ef4444";
  const bg     = isApprove ? "rgba(22,163,74,0.07)"  : "rgba(239,68,68,0.06)";
  const border = isApprove ? "rgba(22,163,74,0.35)"  : "rgba(239,68,68,0.35)";
  const bdStyle = isApprove ? "solid" : "dashed";
  return (
    <div style={{
      background: bg, border: `${cp(1.5)}px ${bdStyle} ${border}`,
      borderRadius: cp(10), padding: `${cp(9)}px ${cp(12)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: px(4), minWidth: px(140),
      boxShadow: isApprove ? `0 0 0 ${px(3)}px rgba(22,163,74,0.08)` : `0 0 0 ${px(3)}px rgba(239,68,68,0.08)`,
    }}>
      <span style={{ fontFamily: FN, fontSize: px(10), fontWeight: 700, color, textAlign: "center", whiteSpace: "nowrap" }}>{label}</span>
      <span style={{ fontFamily: FM, fontSize: px(8.5), color, opacity: 0.8, whiteSpace: "nowrap" }}>{sub}</span>
    </div>
  );
}

// 루프백 설명 콜아웃
function LoopbackCallout() {
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(124,58,237,0.05) 0%, rgba(239,68,68,0.04) 100%)",
      border: `${cp(1.5)}px dashed rgba(239,68,68,0.3)`,
      borderRadius: cp(10), padding: `${cp(8)}px ${cp(16)}px`,
      display: "flex", alignItems: "center", gap: cp(8),
      maxWidth: cp(TTW), width: "100%",
    }}>
      <div style={{ width: cp(6), height: cp(6), borderRadius: "50%", flexShrink: 0, background: "#ef4444", boxShadow: `0 0 0 ${cp(3)}px rgba(239,68,68,0.15)` }} />
      <p style={{ fontFamily: FN, fontSize: cp(9.5), color: "#7f1d1d", lineHeight: 1.6 }}>
        <strong>Loop-back 안전망</strong> — 반려 시 프로세스를 에러 종료하지 않고 3.1 단계로 되돌려 계획 보완 후 재심의합니다.
      </p>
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
      alignItems: "center",
      padding: `${cp(8)}px ${cp(16)}px ${cp(10)}px`,
      overflowY: "auto",
    }}>
      {/* 상단 레이블 */}
      <div style={{ marginBottom: cp(10), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#7c3aed", background: "rgba(124,58,237,0.09)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>
          3.2 변경 승인 (CAB/ECAB)
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      {/* ── 시작 ── */}
      <FlowStart label="3.1에서 유입" sub="변경 계획 수립 완료 → 자동 전이" />
      <ArrowDown h={12} />

      {/* ── 3.2.1 라우팅 노드 (중앙, backend) ── */}
      <CenterFlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
      <ArrowDown h={10} />

      {/* ── 3-Way Split ── */}
      <TripleSplitSVG />

      {/* ── 트랙 헤더 배지 행 ── */}
      <div style={{ display: "flex", width: cp(TTW), marginBottom: cp(6) }}>
        {([TK.standard, TK.normal, TK.emergency] as const).map((t, i) => (
          <div key={i} style={{ width: cp(COL_W), display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3) }}>
            <div style={{ background: t.bg, border: `${cp(1)}px solid ${t.bd}`, borderRadius: cp(20), padding: `${cp(3)}px ${cp(8)}px` }}>
              <span style={{ fontFamily: FN, fontSize: cp(9.5), color: t.c, fontWeight: 700, whiteSpace: "nowrap" }}>{t.label}</span>
            </div>
            <span style={{ fontFamily: FM, fontSize: cp(8), color: "#9ca3af", whiteSpace: "nowrap" }}>{t.sub}</span>
          </div>
        ))}
      </div>

      {/* ── 트랙별 작은 화살표 ── */}
      <div style={{ display: "flex", width: cp(TTW) }}>
        {[TK.standard.c, TK.normal.c, TK.emergency.c].map((c, i) => (
          <div key={i} style={{ width: cp(COL_W), display: "flex", justifyContent: "center" }}>
            <ArrowDown h={9} color={c} />
          </div>
        ))}
      </div>

      {/* ── 트랙 노드 행: 3.2.2 / 3.2.3 / 3.2.4 ── */}
      <div style={{ display: "flex", width: cp(TTW) }}>
        {[L3_ITEMS[1], L3_ITEMS[2], L3_ITEMS[3]].map((item, i) => {
          const idx = i + 1;
          return (
            <div key={i} style={{ width: cp(COL_W), display: "flex", justifyContent: "center" }}>
              <TrackNode item={item} active={selected === idx} onClick={() => onSelect(idx)} />
            </div>
          );
        })}
      </div>

      {/* ── 포스트 트랙 커넥터: Standard 직행 / Normal+Emergency 수렴 ── */}
      <div style={{ display: "flex", width: cp(TTW), alignItems: "flex-start" }}>
        <div style={{ width: cp(COL_W), display: "flex", flexDirection: "column", alignItems: "center" }}>
          <ArrowDown h={10} color={TK.standard.c} />
          <StandardDirectExit />
        </div>
        <div style={{ width: cp(COL_W * 2), display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <MergeSVG />
        </div>
      </div>

      <div style={{ width: cp(TTW), display: "flex", justifyContent: "center" }}>
        <TrackNode item={L3_ITEMS[4]} active={selected === 4} onClick={() => onSelect(4)} />
      </div>
      <ArrowDown h={10} />

      <ApprovalDiamond />
      <FinalSplitSVG />

      <div style={{ display: "flex", width: cp(FSPLIT), justifyContent: "space-between", alignItems: "flex-start" }}>
        <FinalExitNode label="반려 → 3.1 루프백" sub="계획 보완 후 재심의" type="reject" />
        <FinalExitNode label="승인 → 3.3 전이" sub="작업 권한 활성화" type="approve" />
      </div>

      <div style={{ marginTop: cp(10), width: "100%", display: "flex", justifyContent: "center" }}>
        <LoopbackCallout />
      </div>

      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(8), letterSpacing: "0.3px" }}>
        세부 프로세스 정의 →
      </p>
    </div>
  );
}

// ─── RightDetailPanel ─────────────────────────────────────────────────────────

function RightDetailPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const item = L3_ITEMS[selected];
  const canPrev = selected > 0;
  const canNext = selected < L3_ITEMS.length - 1;
  const { label: typeLabel, color: typeColor, bg: typeBg, accent } = typeBadgeProps(item.type, item.track, item.typeLabelOverride);
  const tk = item.track ? TK[item.track] : null;
  const tabAccent = tk?.c ?? "#7c3aed";

  return (
    <div style={{
      width: rp(288), flexShrink: 0, height: "100%",
      borderLeft: `${px(0.667)}px solid #e8e8e8`,
      background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden",
    }}>
      {/* 탭 */}
      <div style={{
        flexShrink: 0, background: "#f8f9fa",
        borderBottom: `${px(0.667)}px solid #e8e8e8`,
        display: "flex", gap: 0,
        paddingTop: rp(8), paddingLeft: rp(8), paddingRight: rp(8),
        overflowX: "auto", scrollBehavior: "smooth",
      }}>
        {L3_ITEMS.map((it, i) => {
          const tki = it.track ? TK[it.track] : null;
          const activeC = tki?.c ?? "#7c3aed";
          return (
            <button key={i} onClick={() => onSelect(i)}
              ref={(el) => { if (el && i === selected) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); }}
              style={{
                flex: "0 0 auto", minWidth: rp(68),
                padding: `${rp(7)}px ${rp(9)}px`,
                background: i === selected ? "#fff" : "#f8f9fa",
                border: `${px(1)}px solid ${i === selected ? "#e8e8e8" : "#f8f9fa"}`,
                borderBottom: i === selected ? `${px(1)}px solid #fff` : `${px(1)}px solid #e8e8e8`,
                borderRadius: `${rp(6)}px ${rp(6)}px 0 0`,
                cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center", gap: rp(2),
                transition: "all 0.15s", boxShadow: "none", outline: "none",
              }}>
              <span style={{ fontFamily: FM, fontSize: rp(9.5), color: i === selected ? activeC : "#9ca3af", fontWeight: i === selected ? 700 : 400 }}>{it.num}</span>
              <span style={{ fontFamily: FN, fontSize: rp(8.5), color: i === selected ? "#374151" : "#c4c4c4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: rp(90) }}>{it.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, overflowY: "auto", padding: `${rp(16)}px ${rp(14)}px`, display: "flex", flexDirection: "column", gap: rp(14) }}>

        {/* 배지 행 */}
        <div style={{ display: "flex", alignItems: "center", gap: rp(6), flexWrap: "wrap" }}>
          <span style={{ background: tk ? tk.bg : "rgba(124,58,237,0.1)", color: tk?.c ?? "#7c3aed", fontFamily: FM, fontSize: rp(9.5), fontWeight: 700, padding: `${rp(2)}px ${rp(8)}px`, borderRadius: rp(20) }}>{item.num}</span>
          <span style={{ fontFamily: FN, fontSize: rp(9), color: typeColor, background: typeBg, padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20) }}>{typeLabel}</span>
          {item.tag && (
            <span style={{ fontFamily: FN, fontSize: rp(9), color: tk?.c ?? "#d97706", background: tk?.bg ?? "rgba(217,119,6,0.08)", padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20), border: `${px(0.5)}px dashed ${tk?.c ?? "#d97706"}` }}>{item.tag}</span>
          )}
          {item.track && (
            <span style={{ fontFamily: FN, fontSize: rp(9), color: "#fff", background: tk?.c, padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20) }}>{tk?.badge}</span>
          )}
        </div>

        {/* 제목 */}
        <div style={{ borderBottom: "2px solid #111", paddingBottom: rp(7) }}>
          <p style={{ fontFamily: FN, fontSize: rp(13), fontWeight: 700, color: "#0a0a0a", lineHeight: 1.35 }}>{item.title}</p>
        </div>

        {/* 3.2.5: 승인/반려 라우팅 카드 */}
        {item.routingInfo && (
          <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
            <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>결재 결과 라우팅</p>
            <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
              <div style={{ background: "rgba(22,163,74,0.06)", border: `${px(0.667)}px solid rgba(22,163,74,0.3)`, borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`, display: "flex", alignItems: "flex-start", gap: rp(8) }}>
                <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#16a34a", flexShrink: 0, marginTop: rp(3) }} />
                <p style={{ fontFamily: FN, fontSize: rp(10), color: "#15803d", lineHeight: 1.55 }}><strong>승인</strong> → {item.routingInfo.approve}</p>
              </div>
              <div style={{ background: "rgba(239,68,68,0.05)", border: `${px(0.667)}px dashed rgba(239,68,68,0.3)`, borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`, display: "flex", alignItems: "flex-start", gap: rp(8) }}>
                <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#ef4444", flexShrink: 0, marginTop: rp(3) }} />
                <p style={{ fontFamily: FN, fontSize: rp(10), color: "#991b1b", lineHeight: 1.55 }}><strong>반려</strong> → {item.routingInfo.reject}</p>
              </div>
            </div>
          </div>
        )}

        {/* 3.2.1: 3-트랙 분류 안내 */}
        {selected === 0 && (
          <div style={{ background: "rgba(124,58,237,0.04)", border: `${px(0.667)}px solid rgba(124,58,237,0.18)`, borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`, display: "flex", flexDirection: "column", gap: rp(5) }}>
            <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#7c3aed", letterSpacing: "0.8px", textTransform: "uppercase" }}>3-랙 자동 분류 로직</p>
            {[
              { label: "표준 변경", desc: "영향도·긴급도 모두 '하' → Auto-approve", c: TK.standard.c },
              { label: "일반 변경", desc: "위험도 '중~상' → CAB 결재",              c: TK.normal.c },
              { label: "긴급 변경", desc: "긴급도 '최상(장애)' → ECAB 우회",        c: TK.emergency.c },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: rp(7) }}>
                <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: r.c, flexShrink: 0, marginTop: rp(3) }} />
                <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#374151", lineHeight: 1.5 }}><strong style={{ color: r.c }}>{r.label}</strong> — {r.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* 3.2.4: Escalation 안내 */}
        {selected === 3 && (
          <div style={{ background: "rgba(239,68,68,0.05)", border: `${px(0.667)}px solid rgba(239,68,68,0.22)`, borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`, display: "flex", alignItems: "flex-start", gap: rp(8) }}>
            <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#ef4444", flexShrink: 0, marginTop: rp(3) }} />
            <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#991b1b", lineHeight: 1.6 }}>
              <strong>Escalation</strong> — 지정된 결재권자 부재 시 차상위자로 권한을 즉시 위임하여 SLA 지연을 방지합니다.
            </p>
          </div>
        )}

        {/* Description */}
        <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
          <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>Description</p>
          <div style={{ background: "#f8f9fa", borderRadius: rp(8), border: `${px(0.667)}px solid #e5e7eb`, padding: `${rp(10)}px ${rp(12)}px` }}>
            <p style={{ fontFamily: FN, fontSize: rp(10.5), color: "#374151", lineHeight: 1.75 }}>{item.description}</p>
          </div>
        </div>

        {/* 주요 액션 */}
        <div style={{ display: "flex", flexDirection: "column", gap: rp(8) }}>
          <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>주요 액션 및 로직</p>
          <div style={{ display: "flex", flexDirection: "column", gap: rp(7) }}>
            {item.actions.map((action, i) => (
              <div key={i} style={{
                background: "#fff", border: `${px(0.667)}px solid #e8e8e8`,
                borderLeft: `${rp(3)}px solid ${accent}`,
                borderRadius: `0 ${rp(6)}px ${rp(6)}px 0`,
                padding: `${rp(9)}px ${rp(11)}px`,
                display: "flex", gap: rp(9), alignItems: "flex-start",
              }}>
                <span style={{ fontFamily: FM, fontSize: rp(9.5), color: accent, flexShrink: 0, marginTop: rp(1), fontWeight: 700 }}>{String(i + 1).padStart(2, "0")}</span>
                <p style={{ fontFamily: FN, fontSize: rp(10.5), color: "#374151", lineHeight: 1.7 }}>{action}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Lifecycle 배너 */}
        {item.stateManagement && (
          <div style={{
            background: item.track === "standard" ? "rgba(22,163,74,0.05)" : "rgba(217,119,6,0.05)",
            border: `${px(0.667)}px dashed ${item.track === "standard" ? "rgba(22,163,74,0.4)" : "rgba(217,119,6,0.35)"}`,
            borderRadius: rp(8), padding: `${rp(10)}px ${rp(12)}px`,
            display: "flex", flexDirection: "column", gap: rp(5),
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: rp(6) }}>
              <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: item.track === "standard" ? "#16a34a" : "#d97706", flexShrink: 0 }} />
              <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: item.track === "standard" ? "#16a34a" : "#d97706", letterSpacing: "0.8px", textTransform: "uppercase" }}>
                {item.track === "standard" ? "Lifecycle — Auto-Approve 자동 전이" : "Lifecycle — 최종 결재 상태 전이"}
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: item.track === "standard" ? "#14532d" : "#92400e", lineHeight: 1.65 }}>
              {item.track === "standard"
                ? "저위험 표준 변경으로 판별된 티켓은 인간 개입 없이 즉시 3.3 단계로 전이됩니다. 결재 피로도를 줄이는 핵심 자동화 지점입니다."
                : "승인권자의 최종 결정이 저장되는 순간 티켓 생애 주기가 전환됩니다. 승인 시 3.3, 반려 시 3.1로 자동 분기됩니다."}
            </p>
          </div>
        )}

        {/* 자동 전이 안내 (3.2.2) */}
        {item.note && (
          <div style={{ background: "rgba(34,107,239,0.04)", border: `${px(0.667)}px dashed rgba(34,107,239,0.25)`, borderRadius: rp(8), padding: `${rp(9)}px ${rp(12)}px`, display: "flex", alignItems: "center", gap: rp(8) }}>
            <div style={{ width: rp(5), height: rp(5), borderRadius: "50%", background: "#226bef", flexShrink: 0, boxShadow: `0 0 0 ${rp(2)}px rgba(34,107,239,0.15)` }} />
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#1d4ed8", lineHeight: 1.6 }}>{item.note}</p>
          </div>
        )}
      </div>

      {/* 넘기기 네비게이션 */}
      <div style={{
        flexShrink: 0, borderTop: `${px(0.667)}px solid #e8e8e8`,
        background: "#fafafa", padding: `${rp(10)}px ${rp(12)}px`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <button onClick={() => canPrev && onSelect(selected - 1)} style={{
          padding: `${rp(6)}px ${rp(14)}px`,
          background: canPrev ? `${TK[L3_ITEMS[Math.max(selected - 1, 0)].track ?? "standard"]?.bg ?? "rgba(124,58,237,0.07)"}` : "transparent",
          border: `${px(0.667)}px solid ${canPrev ? (TK[L3_ITEMS[Math.max(selected - 1, 0)].track ?? "standard"]?.bd ?? "rgba(124,58,237,0.2)") : "#e5e7eb"}`,
          borderRadius: rp(20), cursor: canPrev ? "pointer" : "default",
          opacity: canPrev ? 1 : 0.35, fontFamily: FN, fontSize: rp(10.5),
          color: canPrev ? (TK[L3_ITEMS[Math.max(selected - 1, 0)].track ?? "standard"]?.c ?? "#7c3aed") : "#9ca3af",
          transition: "all 0.15s", boxShadow: "none",
        }}>← 이전</button>

        <div style={{ display: "flex", gap: rp(5) }}>
          {L3_ITEMS.map((it, i) => {
            const dotC = it.track ? TK[it.track].c : "#d97706";
            return (
              <div key={i} onClick={() => onSelect(i)} style={{
                width: rp(6), height: rp(6), borderRadius: "50%",
                background: i === selected ? dotC : "#d1d5db",
                cursor: "pointer", transition: "background 0.15s",
              }} />
            );
          })}
        </div>

        <button onClick={() => canNext && onSelect(selected + 1)} style={{
          padding: `${rp(6)}px ${rp(14)}px`,
          background: canNext ? `${TK[L3_ITEMS[Math.min(selected + 1, L3_ITEMS.length - 1)].track ?? "standard"]?.bg ?? "rgba(124,58,237,0.07)"}` : "transparent",
          border: `${px(0.667)}px solid ${canNext ? (TK[L3_ITEMS[Math.min(selected + 1, L3_ITEMS.length - 1)].track ?? "standard"]?.bd ?? "rgba(124,58,237,0.2)") : "#e5e7eb"}`,
          borderRadius: rp(20), cursor: canNext ? "pointer" : "default",
          opacity: canNext ? 1 : 0.35, fontFamily: FN, fontSize: rp(10.5),
          color: canNext ? (TK[L3_ITEMS[Math.min(selected + 1, L3_ITEMS.length - 1)].track ?? "standard"]?.c ?? "#7c3aed") : "#9ca3af",
          transition: "all 0.15s", boxShadow: "none",
        }}>다음 →</button>
      </div>
    </div>
  );
}

// ─── MAIN SLIDE ───────────────────────────────────────────────────────────────

export default function Process32Slide() {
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
    <div style={{ width: "100%", height: "100%", background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: FP }}>
      {/* 헤더 */}
      <div style={{
        height: px(34), flexShrink: 0,
        background: "#fff", borderBottom: `${px(0.667)}px solid #e5e7eb`,
        display: "flex", alignItems: "center", gap: px(8), paddingLeft: px(14),
      }}>
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#7c3aed" }}>3. 변경 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#7c3aed" }}>3.2 변경 승인 (CAB/ECAB)</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 위험도 기반의 맞춤형 자동 라우팅 및 예외 통제(Escalation)</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          승인권자 (PM, 책임자, 농식품부/주관기관 담당자 등) 및 시스템 수행 — 표준(고속도로) · 일반(국도) · 긴급(비상망) 3-트랙으로 분기됩니다
        </p>
      </div>

      {/* 3-column body */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <LeftPanel />
        <CenterPanel selected={selected} onSelect={setSelected} />
        <RightDetailPanel selected={selected} onSelect={setSelected} />
      </div>
    </div>
  );
}

function Divider() {
  return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />;
}