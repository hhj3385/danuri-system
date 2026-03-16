// Process33Slide.tsx
// "3.3 변경 작업 실행" — Level 2 슬라이드
// 플로우: 시작(3.2 유입) → 3.3.1 → 3.3.2(★불변 이력) → 3.3.3 → 3.3.4(검증)
//          → 통과: 처리 완료 종료  /  실패: 3.3.2 루프백(DevOps 사이클)

import { useState } from "react";
import React from "react";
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

// ─── L3 데이터 ────────────────────────────────────────────────────────────────

type L3Type = "screen" | "backend" | "lifecycle" | "mixed";

interface L3Item {
  num: string;
  title: string;
  type: L3Type;
  typeLabelOverride?: string;
  description: string;
  actions: string[];
  tag?: string;
  stateManagement?: boolean;
  isKeyNode?: boolean;           // 3.3.2 핵심 셀링 포인트 강조
  loopbackInfo?: { pass: string; fail: string };
}

const L3_ITEMS: L3Item[] = [
  {
    num: "3.3.1",
    title: "작업 착수 및 조치 계획 등록",
    type: "screen",
    description:
      "3.2 단계에서 승인이 완료된 티켓에 대해 담당자가 본격적인 작업을 시작하고 일정을 시스템에 알리는 기능입니다.",
    actions: [
      "티켓의 진행 상태를 '진행 대기' 또는 '검토 승인'에서 '처리 중'으로 상태 업데이트.",
      "실제 수행할 조치 계획 내용과 처리 시작 예정일/완료 예정일 지정.",
    ],
  },
  {
    num: "3.3.2",
    title: "단방향 메모 및 불변 이력 관리",
    type: "mixed",
    typeLabelOverride: "화면 + 백엔드",
    isKeyNode: true,
    description:
      "DANURI ITSM의 핵심 원칙에 따라 과거 기록의 임의 수정을 시스템적으로 차단하고, 모든 이력을 타임스탬프화하여 남기는 기능입니다.",
    actions: [
      "최초 접수된 원본 본문이나 이미 승인된 계획 내용의 수정(Edit) 버튼 비활성화.",
      "작업 중 발생하는 이슈, 진행 상황, 추가 커뮤니케이션은 모두 '댓글(메모)'이나 '추가 첨부' 방식으로 덧붙이기(Append-only) 형태로만 DB에 기록.",
    ],
  },
  {
    num: "3.3.3",
    title: "처리 결과 등록 및 소스 이관 처리",
    type: "screen",
    description:
      "변경 작업이 완료된 후 최종 결과를 시스템에 입력하고 산출물을 업로드하는 화면 기능입니다.",
    actions: [
      "실제 처리 시작일, 처리 완료일, 수용 여부(수용/거부) 및 상세 처리 내용 텍스트 작성.",
      "코드가 변경된 경우 '소스 이관 엑셀 첨부' 기능을 활용해 산출물을 등록하고, '소스 이관 여부' 체크박스 활성화.",
    ],
  },
  {
    num: "3.3.4",
    title: "자체 검증 및 티켓 종료 (루프백 방어)",
    type: "lifecycle",
    tag: "Lifecycle",
    stateManagement: true,
    description:
      "V1 MVP 스코프에 맞춘 단순 기능 검증을 수행하고, 결과에 따라 생애 주기를 마감하거나 재작업을 지시하는 단계입니다.",
    actions: [
      "검증 통과 시: 정상 작동이 확인되면 티켓 상태를 '처리 완료'로 전이하여 프로세스 종료 및 사용자 알림 발송.",
      "검증 실패 시 (버그 발생): 프로세스를 강제 종료하지 않고 이전의 [3.3.2 작업 이력 관리] 상태로 티켓을 루프백(Loop-back)시켜 수정 작업을 반복(DevOps 사이클)하도록 유도.",
    ],
    loopbackInfo: {
      pass: "티켓 상태 '처리 완료' 전이 → 사용자 알림 발송 → 프로세스 종료",
      fail: "3.3.2 단방향 이력 관리로 루프백 → 수정 작업 반복 (DevOps 사이클)",
    },
  },
];

// ─── 타입 헬퍼 ────────────────────────────────────────────────────────────────

function typeBadgeProps(type: L3Type, labelOverride?: string) {
  if (type === "lifecycle") return { label: labelOverride ?? "Lifecycle",     color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
  if (type === "backend")   return { label: labelOverride ?? "백엔드",        color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
  if (type === "mixed")     return { label: labelOverride ?? "화면 + 백엔드", color: "#7c3aed", bg: "rgba(124,58,237,0.09)", accent: "#7c3aed" };
  /* screen */              return { label: labelOverride ?? "화면 (프론트)", color: "#6b7280", bg: "rgba(107,114,128,0.08)", accent: "#226bef" };
}

// ─── LeftPanel ────────────────────────────────────────────────────────────────

function LeftPanel() {
  const S  = 2.65;
  const LP = S * 0.78;
  function lp(n: number) { return Math.round(n * LP); }
  const FN_local = "'Noto Sans KR', sans-serif";

  const BOX_ITEMS: LpBoxItem[] = [
    { bg: "#226bef",               border: "white",   lineColor: "rgba(255,255,255,0.7)", label: "시작/끝",       dashed: false },
    { bg: "white",                 border: "#555",    lineColor: "#555",                  label: "화면 (프론트)",  dashed: false },
    { bg: "rgba(124,58,237,0.07)", border: "#7c3aed", lineColor: "#7c3aed",               label: "화면 + 백엔드",  dashed: false },
    { bg: "#f9f9f9",               border: "#777",    lineColor: "#777",                  label: "Lifecycle",      dashed: true  },
  ];
  const ARROW_ITEMS: LpArrowItem[] = [
    { color: "#ef4444", dashed: true, label: "검증 실패 → 루프백" },
    { color: "#16a34a",              label: "검증 통과 → 처리 완료" },
  ];
  return (
    <ProcessLeftPanel
      subject="담당자 (운영/개발 실무자)"
      screen="티켓 상세 '조치 계획' 및 '처리 결과' 탭"
      description="승인된 계획을 바탕으로 실제 변경 작업을 수행하며, 작업 중 발생하는 모든 이력을 수정 불가능한 단방향 메모로 투명하게 기록하고 단순 검증을 마칩니다."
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

function FlowEnd() {
  return (
    <div style={{
      borderRadius: 9999, background: "#111",
      padding: `${cp(9)}px ${cp(26)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      minWidth: cp(160),
      boxShadow: `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.18)`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "white", whiteSpace: "nowrap" }}>처리 완료</p>
      <p style={{ fontFamily: FM, fontSize: cp(8.5), color: "rgba(255,255,255,0.5)", whiteSpace: "nowrap" }}>프로세스 종료 · 사용자 알림</p>
    </div>
  );
}

// 일반 FlowNode
function FlowNode({ item, active, onClick }: { item: L3Item; active: boolean; onClick: () => void }) {
  const isLifecycle = item.tag === "Lifecycle";
  const isMixed     = item.type === "mixed";

  const borderColor = active
    ? (isLifecycle ? "#d97706" : isMixed ? "#7c3aed" : "#226bef")
    : (isLifecycle ? "#888"    : isMixed ? "#9d7cf0" : "#555");
  const bg = active
    ? (isLifecycle ? "rgba(217,119,6,0.08)" : isMixed ? "rgba(124,58,237,0.08)" : "rgba(34,107,239,0.07)")
    : (isLifecycle ? "#f7f5f2"              : isMixed ? "rgba(124,58,237,0.04)" : "#fff");

  return (
    <div onClick={onClick} style={{
      borderRadius: 9999,
      background: bg,
      border: `${cp(1.5)}px ${isLifecycle ? "dashed" : "solid"} ${borderColor}`,
      padding: `${cp(9)}px ${cp(22)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
      cursor: "pointer", minWidth: cp(210),
      boxShadow: active
        ? `0 0 0 ${cp(3)}px ${isLifecycle ? "rgba(217,119,6,0.12)" : isMixed ? "rgba(124,58,237,0.12)" : "rgba(34,107,239,0.12)"}`
        : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
      transition: "all 0.18s ease",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: active ? (isLifecycle ? "#d97706" : isMixed ? "#7c3aed" : "#226bef") : "#111", textAlign: "center", whiteSpace: "nowrap", transition: "color 0.18s" }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(6), alignItems: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{item.num}</span>
        {item.tag ? (
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#d97706", background: "rgba(217,119,6,0.1)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>{item.tag}</span>
        ) : isMixed ? (
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#7c3aed", background: "rgba(124,58,237,0.09)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>화면 + 백엔드</span>
        ) : (
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#6b7280", background: "rgba(107,114,128,0.08)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>화면</span>
        )}
      </div>
    </div>
  );
}

// ★ 3.3.2 핵심 셀링 노드 — 강조 버전
function KeyFlowNode({ item, active, onClick }: { item: L3Item; active: boolean; onClick: () => void }) {
  return (
    <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* 글로우 링 */}
      <div style={{
        position: "absolute",
        width: cp(260), height: cp(60),
        borderRadius: 9999,
        background: `radial-gradient(ellipse, ${active ? "rgba(124,58,237,0.18)" : "rgba(124,58,237,0.07)"} 0%, transparent 70%)`,
        pointerEvents: "none", transition: "background 0.2s",
      }} />
      <div style={{
        position: "absolute", top: cp(-14),
        background: "linear-gradient(90deg, #7c3aed 0%, #6d28d9 100%)",
        borderRadius: cp(20), padding: `${cp(2)}px ${cp(10)}px`, zIndex: 2,
        boxShadow: `0 ${cp(2)}px ${cp(8)}px rgba(124,58,237,0.35)`,
      }}>
        <span style={{ fontFamily: FN, fontSize: cp(8.5), fontWeight: 700, color: "white", letterSpacing: "0.5px" }}>
          ★ Source of Truth — 핵심 셀링 포인트
        </span>
      </div>
      <div onClick={onClick} style={{
        borderRadius: 9999,
        background: active ? "rgba(124,58,237,0.12)" : "rgba(124,58,237,0.05)",
        border: `${cp(2)}px solid ${active ? "#7c3aed" : "#9d7cf0"}`,
        padding: `${cp(10)}px ${cp(24)}px`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
        cursor: "pointer", minWidth: cp(230),
        boxShadow: active
          ? `0 0 0 ${cp(4)}px rgba(124,58,237,0.18), 0 ${cp(4)}px ${cp(16)}px rgba(124,58,237,0.2)`
          : `0 0 0 ${cp(2)}px rgba(124,58,237,0.1), 0 ${cp(2)}px ${cp(8)}px rgba(124,58,237,0.1)`,
        transition: "all 0.18s ease", zIndex: 1,
      }}>
        <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: active ? "#7c3aed" : "#5b21b6", textAlign: "center", whiteSpace: "nowrap", transition: "color 0.18s" }}>
          {item.title}
        </p>
        <div style={{ display: "flex", gap: cp(6), alignItems: "center" }}>
          <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{item.num}</span>
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#7c3aed", background: "rgba(124,58,237,0.09)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>화면 + 백엔드</span>
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#6d28d9", background: "rgba(109,40,217,0.1)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>Append-only</span>
        </div>
      </div>
    </div>
  );
}

// 검증 다이아몬드
function VerifyDiamond() {
  const size = cp(40);
  return (
    <div style={{ position: "relative", width: cp(140), height: cp(58), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", width: cp(180), height: cp(180), borderRadius: "50%", background: "radial-gradient(circle, rgba(16,163,74,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{
        position: "absolute", width: size, height: size,
        background: "linear-gradient(135deg, #f0fdf4 0%, #fff 100%)",
        border: `${cp(2)}px solid #16a34a`,
        transform: "rotate(45deg)",
        boxShadow: `0 0 0 ${cp(3)}px rgba(16,163,74,0.12), 0 ${cp(4)}px ${cp(12)}px rgba(16,163,74,0.16)`,
      }} />
      <p style={{ position: "relative", zIndex: 1, fontFamily: FN, fontSize: cp(9.5), fontWeight: 700, color: "#15803d", textAlign: "center", lineHeight: 1.3, whiteSpace: "pre-line" }}>
        {"자체 검증\n결과 판별"}
      </p>
    </div>
  );
}

// 검증 결과 분기 SVG
function VerifySplitSVG({ totalW }: { totalW: number }) {
  const W  = cp(totalW);
  const H  = cp(26);
  const cx = cp(totalW * 0.5);
  const lx = cp(totalW * 0.1);
  const rx = cp(totalW * 0.9);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      {/* 실패: 빨강 점선 */}
      <path d={`M${cx} 0 C${cx} ${H * 0.45} ${lx} ${H * 0.7} ${lx} ${H}`} stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" fill="none" />
      <path d={`M${lx - 4} ${H - 7}L${lx} ${H}L${lx + 4} ${H - 7}`} fill="#ef4444" />
      {/* 통과: 초록 실선 */}
      <path d={`M${cx} 0 C${cx} ${H * 0.45} ${rx} ${H * 0.7} ${rx} ${H}`} stroke="#16a34a" strokeWidth="2" fill="none" />
      <path d={`M${rx - 4} ${H - 7}L${rx} ${H}L${rx + 4} ${H - 7}`} fill="#16a34a" />
    </svg>
  );
}

// 루프백 SVG (왼쪽으로 곡선을 그리며 3.3.2 쪽으로 되돌아감)
// 이 SVG는 CenterPanel 전체 위에 absolute로 올림
function LoopbackArrowSVG({ flowWidth, loopH }: { flowWidth: number; loopH: number }) {
  const margin = cp(16);
  const W = cp(flowWidth) + margin * 2;
  const H = Math.round(loopH);
  const rightX = W - margin;
  const leftX  = margin;
  const midY   = H * 0.5;

  return (
    <svg
      width={W} height={H}
      viewBox={`0 0 ${W} ${H}`}
      fill="none"
      style={{ position: "absolute", left: -margin, pointerEvents: "none", zIndex: 5 }}
    >
      <path
        d={`M${rightX} ${H} C${rightX} ${midY} ${leftX} ${midY} ${leftX} 0`}
        stroke="#ef4444" strokeWidth={cp(1.5)} strokeDasharray={`${cp(5)} ${cp(3)}`} fill="none"
      />
      <path d={`M${leftX - cp(4)} ${cp(8)}L${leftX} 0L${leftX + cp(4)} ${cp(8)}`} fill="#ef4444" />
      <rect x={cp(24)} y={midY - cp(9)} width={cp(110)} height={cp(18)} rx={cp(9)} fill="rgba(254,242,242,0.96)" stroke="rgba(239,68,68,0.3)" strokeWidth={cp(0.8)} />
      <text x={cp(24) + cp(55)} y={midY + cp(4)} textAnchor="middle" fontFamily={FN} fontSize={cp(9)} fill="#b91c1c" fontWeight="700">
        검증 실패 → 루프백
      </text>
    </svg>
  );
}

// 출구 노드
function ExitNode({ label, sub, type }: { label: string; sub: string; type: "pass" | "fail" }) {
  const isPass = type === "pass";
  const color  = isPass ? "#16a34a" : "#ef4444";
  const bg     = isPass ? "rgba(22,163,74,0.07)"  : "rgba(239,68,68,0.06)";
  const border = isPass ? "rgba(22,163,74,0.38)"  : "rgba(239,68,68,0.38)";
  return (
    <div style={{
      background: bg, border: `${cp(1.5)}px ${isPass ? "solid" : "dashed"} ${border}`,
      borderRadius: cp(10), padding: `${cp(9)}px ${cp(12)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4),
      minWidth: cp(140),
      boxShadow: isPass ? `0 0 0 ${cp(3)}px rgba(22,163,74,0.08)` : `0 0 0 ${cp(3)}px rgba(239,68,68,0.07)`,
    }}>
      <span style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 700, color, textAlign: "center", whiteSpace: "nowrap" }}>{label}</span>
      <span style={{ fontFamily: FM, fontSize: cp(8.5), color, opacity: 0.78, whiteSpace: "nowrap" }}>{sub}</span>
    </div>
  );
}

// DevOps 사이클 콜아웃
function DevOpsCallout() {
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(124,58,237,0.05) 0%, rgba(239,68,68,0.04) 100%)",
      border: `${cp(1.5)}px dashed rgba(239,68,68,0.28)`,
      borderRadius: cp(10), padding: `${cp(8)}px ${cp(16)}px`,
      display: "flex", alignItems: "center", gap: cp(8),
    }}>
      <div style={{ width: cp(6), height: cp(6), borderRadius: "50%", flexShrink: 0, background: "#ef4444", boxShadow: `0 0 0 ${cp(3)}px rgba(239,68,68,0.15)` }} />
      <p style={{ fontFamily: FN, fontSize: cp(9.5), color: "#7f1d1d", lineHeight: 1.6 }}>
        <strong>DevOps 사이클</strong> — 검증 실패 시 강제 종료 없이 3.3.2 이력 관리 단계로 루프백하여 수정 작업을 안전하게 반복합니다.
      </p>
    </div>
  );
}

// ─── CenterPanel ─────────────────────────────────────────────────────────────

const FLOW_W = 290;  // 전체 플로우 기준 너비
const SPLIT_W = 340; // 분기 SVG 너비

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  // 3.3.2 노드 ref — 루프백 SVG 높이 계산용
  const node2Ref = React.useRef<HTMLDivElement>(null);
  const splitRef = React.useRef<HTMLDivElement>(null);
  const [loopH,  setLoopH]  = React.useState(0);
  const [loopTop, setLoopTop] = React.useState(0);

  React.useLayoutEffect(() => {
    if (!node2Ref.current || !splitRef.current) return;
    const n2   = node2Ref.current.getBoundingClientRect();
    const sp   = splitRef.current.getBoundingClientRect();
    const cont = node2Ref.current.closest("[data-center]") as HTMLElement;
    if (!cont) return;
    const base = cont.getBoundingClientRect();
    const top2   = n2.top  - base.top;
    const topSpl = sp.top  - base.top;
    setLoopTop(top2 + n2.height / 2);
    setLoopH(topSpl - (top2 + n2.height / 2));
  });

  return (
    <div
      data-center=""
      style={{
        flex: 1, minWidth: 0, height: "100%",
        background: "#fdfdfd",
        display: "flex", flexDirection: "column",
        alignItems: "center",
        padding: `${cp(8)}px ${cp(16)}px ${cp(10)}px`,
        overflowY: "auto",
        position: "relative",
      }}
    >
      {/* 루프백 SVG — 절대 위치 오버레이 */}
      {loopH > 0 && (
        <div style={{ position: "absolute", left: "50%", top: loopTop, transform: "translateX(-50%)", width: cp(FLOW_W + 80) }}>
          <LoopbackArrowSVG flowWidth={FLOW_W + 60} loopH={loopH} />
        </div>
      )}

      {/* 상단 레이블 */}
      <div style={{ marginBottom: cp(10), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#226bef", background: "rgba(34,107,239,0.09)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>
          3.3 변경 작업 실행
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* 시작 */}
        <FlowStart label="3.2에서 유입" sub="변경 승인 완료 → 자동 전이" />
        <ArrowDown h={12} />

        {/* 3.3.1 */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown h={12} />

        {/* 3.3.2 ★ 핵심 노드 — ref 부착 */}
        <div ref={node2Ref} style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: cp(16) }}>
          <KeyFlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        </div>
        <ArrowDown h={12} />

        {/* 3.3.3 */}
        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown h={12} />

        {/* 3.3.4 */}
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown h={10} />

        {/* 검증 다이아몬드 */}
        <VerifyDiamond />

        {/* 분기 SVG */}
        <div ref={splitRef}>
          <VerifySplitSVG totalW={SPLIT_W} />
        </div>

        {/* 분기 결과 행 */}
        <div style={{
          display: "flex", width: cp(SPLIT_W),
          justifyContent: "space-between", alignItems: "flex-start",
          paddingLeft: cp(8), paddingRight: cp(8),
        }}>
          <ExitNode label="검증 실패 → 루프백" sub="3.3.2 이력 관리 재진입" type="fail" />
          <ExitNode label="검증 통과 → 종료" sub="처리 완료 · 알림 발송" type="pass" />
        </div>

        {/* 처리 완료 종료 노드 (오른쪽 아래에 정렬) */}
        <div style={{ width: cp(SPLIT_W), display: "flex", justifyContent: "flex-end", paddingRight: cp(8), marginTop: cp(6) }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
            <ArrowDown h={10} color="#16a34a" />
            <FlowEnd />
          </div>
        </div>

        {/* DevOps 콜아웃 */}
        <div style={{ marginTop: cp(12), width: cp(SPLIT_W) }}>
          <DevOpsCallout />
        </div>
      </div>

      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(10), letterSpacing: "0.3px" }}>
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
  const { label: typeLabel, color: typeColor, bg: typeBg, accent } = typeBadgeProps(item.type, item.typeLabelOverride);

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
        {L3_ITEMS.map((it, i) => (
          <button key={i} onClick={() => onSelect(i)}
            ref={(el) => { if (el && i === selected) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); }}
            style={{
              flex: "0 0 auto", minWidth: rp(70),
              padding: `${rp(7)}px ${rp(9)}px`,
              background: i === selected ? "#fff" : "#f8f9fa",
              border: `${px(1)}px solid ${i === selected ? "#e8e8e8" : "#f8f9fa"}`,
              borderBottom: i === selected ? `${px(1)}px solid #fff` : `${px(1)}px solid #e8e8e8`,
              borderRadius: `${rp(6)}px ${rp(6)}px 0 0`,
              cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: rp(2),
              transition: "all 0.15s", boxShadow: "none", outline: "none",
            }}>
            <span style={{ fontFamily: FM, fontSize: rp(9.5), color: i === selected ? (L3_ITEMS[i].isKeyNode ? "#7c3aed" : "#226bef") : "#9ca3af", fontWeight: i === selected ? 700 : 400 }}>{it.num}</span>
            <span style={{ fontFamily: FN, fontSize: rp(8.5), color: i === selected ? "#374151" : "#c4c4c4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: rp(92) }}>{it.title}</span>
          </button>
        ))}
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, overflowY: "auto", padding: `${rp(16)}px ${rp(14)}px`, display: "flex", flexDirection: "column", gap: rp(14) }}>

        {/* 배지 행 */}
        <div style={{ display: "flex", alignItems: "center", gap: rp(6), flexWrap: "wrap" }}>
          <span style={{ background: item.isKeyNode ? "rgba(124,58,237,0.12)" : "rgba(34,107,239,0.1)", color: item.isKeyNode ? "#7c3aed" : "#226bef", fontFamily: FM, fontSize: rp(9.5), fontWeight: 700, padding: `${rp(2)}px ${rp(8)}px`, borderRadius: rp(20) }}>{item.num}</span>
          <span style={{ fontFamily: FN, fontSize: rp(9), color: typeColor, background: typeBg, padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20) }}>{typeLabel}</span>
          {item.tag && (
            <span style={{ fontFamily: FN, fontSize: rp(9), color: "#d97706", background: "rgba(217,119,6,0.08)", padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20), border: `${px(0.5)}px dashed #d97706` }}>{item.tag}</span>
          )}
          {item.isKeyNode && (
            <span style={{ fontFamily: FN, fontSize: rp(9), color: "#6d28d9", background: "rgba(109,40,217,0.1)", padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20) }}>Append-only</span>
          )}
        </div>

        {/* 제목 */}
        <div style={{ borderBottom: `2px solid ${item.isKeyNode ? "#7c3aed" : "#111"}`, paddingBottom: rp(7) }}>
          <p style={{ fontFamily: FN, fontSize: rp(13), fontWeight: 700, color: item.isKeyNode ? "#5b21b6" : "#0a0a0a", lineHeight: 1.35 }}>{item.title}</p>
        </div>

        {/* 3.3.2: Source of Truth 핵심 설명 카드 */}
        {item.isKeyNode && (
          <div style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.07) 0%, rgba(109,40,217,0.04) 100%)",
            border: `${px(1)}px solid rgba(124,58,237,0.3)`,
            borderRadius: rp(8), padding: `${rp(10)}px ${rp(12)}px`,
            display: "flex", flexDirection: "column", gap: rp(6),
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: rp(6) }}>
              <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#7c3aed", flexShrink: 0 }} />
              <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#7c3aed", letterSpacing: "0.8px", textTransform: "uppercase" }}>
                Source of Truth — 핵심 원칙
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#4c1d95", lineHeight: 1.65 }}>
              부사장님께서 지적하신 <strong>"임의 수정으로 인한 통계 왜곡"</strong> 문제를 원천 차단합니다. 원본 기록은 <strong>수정 불가</strong>이며, 이후 모든 이력은 타임스탬프가 찍힌 <strong>Append-only 메모</strong>로만 누적됩니다.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: rp(4) }}>
              {[
                { label: "원본 수정 차단", desc: "Edit 버튼 비활성화로 시스템 차단" },
                { label: "Append-only", desc: "댓글·첨부 방식으로만 기록 추가" },
                { label: "타임스탬프", desc: "모든 이력에 시간 정보 자동 기록" },
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: rp(7) }}>
                  <div style={{ width: rp(3), height: rp(3), borderRadius: "50%", background: "#7c3aed", flexShrink: 0, marginTop: rp(4) }} />
                  <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#374151" }}>
                    <strong style={{ color: "#7c3aed" }}>{r.label}</strong> — {r.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3.3.4: 검증 결과 라우팅 */}
        {item.loopbackInfo && (
          <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
            <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>검증 결과 분기</p>
            <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
              <div style={{ background: "rgba(22,163,74,0.06)", border: `${px(0.667)}px solid rgba(22,163,74,0.3)`, borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`, display: "flex", alignItems: "flex-start", gap: rp(8) }}>
                <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#16a34a", flexShrink: 0, marginTop: rp(3) }} />
                <p style={{ fontFamily: FN, fontSize: rp(10), color: "#15803d", lineHeight: 1.55 }}><strong>통과</strong> → {item.loopbackInfo.pass}</p>
              </div>
              <div style={{ background: "rgba(239,68,68,0.05)", border: `${px(0.667)}px dashed rgba(239,68,68,0.3)`, borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`, display: "flex", alignItems: "flex-start", gap: rp(8) }}>
                <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#ef4444", flexShrink: 0, marginTop: rp(3) }} />
                <p style={{ fontFamily: FN, fontSize: rp(10), color: "#991b1b", lineHeight: 1.55 }}><strong>실패</strong> → {item.loopbackInfo.fail}</p>
              </div>
            </div>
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
            background: "rgba(217,119,6,0.05)", border: `${px(0.667)}px dashed rgba(217,119,6,0.35)`,
            borderRadius: rp(8), padding: `${rp(10)}px ${rp(12)}px`,
            display: "flex", flexDirection: "column", gap: rp(5),
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: rp(6) }}>
              <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#d97706", flexShrink: 0 }} />
              <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#d97706", letterSpacing: "0.8px", textTransform: "uppercase" }}>
                Lifecycle — 자체 검증 분기
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#92400e", lineHeight: 1.65 }}>
              검증 결과에 따라 생애 주기가 결정됩니다. <strong>통과 시 '처리 완료'</strong>로 전이하고, <strong>실패 시 3.3.2로 루프백</strong>하여 재작업 사이클을 돌립니다.
            </p>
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
          background: canPrev ? "rgba(34,107,239,0.07)" : "transparent",
          border: `${px(0.667)}px solid ${canPrev ? "rgba(34,107,239,0.2)" : "#e5e7eb"}`,
          borderRadius: rp(20), cursor: canPrev ? "pointer" : "default",
          opacity: canPrev ? 1 : 0.35, fontFamily: FN, fontSize: rp(10.5),
          color: canPrev ? "#226bef" : "#9ca3af", transition: "all 0.15s", boxShadow: "none",
        }}>← 이전</button>

        <div style={{ display: "flex", gap: rp(5) }}>
          {L3_ITEMS.map((it, i) => (
            <div key={i} onClick={() => onSelect(i)} style={{
              width: rp(6), height: rp(6), borderRadius: "50%",
              background: i === selected ? (it.isKeyNode ? "#7c3aed" : "#226bef") : "#d1d5db",
              cursor: "pointer", transition: "background 0.15s",
            }} />
          ))}
        </div>

        <button onClick={() => canNext && onSelect(selected + 1)} style={{
          padding: `${rp(6)}px ${rp(14)}px`,
          background: canNext ? "rgba(34,107,239,0.07)" : "transparent",
          border: `${px(0.667)}px solid ${canNext ? "rgba(34,107,239,0.2)" : "#e5e7eb"}`,
          borderRadius: rp(20), cursor: canNext ? "pointer" : "default",
          opacity: canNext ? 1 : 0.35, fontFamily: FN, fontSize: rp(10.5),
          color: canNext ? "#226bef" : "#9ca3af", transition: "all 0.15s", boxShadow: "none",
        }}>다음 →</button>
      </div>
    </div>
  );
}

// ─── MAIN SLIDE ───────────────────────────────────────────────────────────────

export default function Process33Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>3. 변경 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>3.3 변경 작업 실행</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 데이터 불변성(Source of Truth) 기반의 투명한 이력 관리 및 작업 통제</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          담당자 (운영/개발 실무자) 수행 — 모든 작업 이력은 Append-only로 기록되며, 검증 실패 시 DevOps 사이클로 루프백합니다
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