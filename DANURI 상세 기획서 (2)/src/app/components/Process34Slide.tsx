// Process34Slide.tsx
// "3.4 자체 검증 및 티켓 종료" — Level 2 슬라이드 (마지막)
// 플로우: 시작(3.3 유입) → 3.4.1(테스트 결과 등록) → [검증 판별]
//          → 실패: 3.4.2(루프백 → 3.3)
//          → 통과: 3.4.3(SLA 마감 & 처리 완료) → 3.4.4(고객 통보) → 티켓 최종 종료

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
  isMvpNode?: boolean;          // 3.4.2 MVP 방어 로직 강조
  isFinalNode?: boolean;        // 3.4.4 최종 종료 강조
}

const L3_ITEMS: L3Item[] = [
  {
    num: "3.4.1",
    title: "자체 테스트 및 결과 등록",
    type: "screen",
    description:
      "담당자가 개발/스테이징 망에서 변경된 기능이 정상 작동하는지 수동으로 검증(테스트)하고, 그 상태를 시스템에 직관적으로 입력하는 기능입니다.",
    actions: [
      "'테스트 통과', '실패', '보류' 등의 검증 결과를 드롭다운 또는 체크박스로 단순 선택.",
      "필요시 테스트 정상 작동을 증명하는 캡처 화면이나 간단한 산출물을 파일 첨부로 등록.",
    ],
  },
  {
    num: "3.4.2",
    title: "검증 실패 시 루프백 (DevOps 방어 로직)",
    type: "lifecycle",
    tag: "Lifecycle",
    stateManagement: true,
    isMvpNode: true,
    description:
      "테스트 중 오류나 버그가 발견되었을 때 티켓을 강제로 에러 종료시키지 않고, 안전하게 이전 작업 단계로 되돌려 지속적인 수정이 가능하도록 하는 핵심 방어 로직입니다.",
    actions: [
      "검증 결과로 '실패'가 등록되면, 티켓의 생애 주기가 강제로 [3.3 변경 작업 실행] 상태로 역전이(Loop-back)됨.",
      "실패 사유를 수정 불가능한 메모(댓글)로 남기고, 해당 담당자에게 재작업 알림 발송.",
    ],
  },
  {
    num: "3.4.3",
    title: "처리 완료(Closed) 상태 전이 및 SLA 마감",
    type: "mixed",
    typeLabelOverride: "백엔드 + Lifecycle",
    tag: "Lifecycle",
    stateManagement: true,
    description:
      "테스트를 무사히 통과한 건에 대해 시스템 내부의 논리적 처리 절차를 공식적으로 마감하고 목표 시간을 정산하는 기능입니다.",
    actions: [
      "검증 '통과' 시 티켓의 진행 상태를 '처리 완료(Closed)'로 최종 업데이트.",
      "해당 티켓 접수부터 완료까지 측정되던 SLA(서비스 수준 협약) 목표 시간 카운트를 종료하고 통계 DB에 저장.",
    ],
  },
  {
    num: "3.4.4",
    title: "최종 고객 통보 및 여정 종료",
    type: "mixed",
    typeLabelOverride: "백엔드 + 화면",
    isFinalNode: true,
    description:
      "최초로 문제를 접수했던 일반 사용자에게 해결 결과를 알리고, IT 서비스 요청의 전체 여정(User Journey)을 성공적으로 끝맺는 엔드포인트입니다.",
    actions: [
      "최초 요청자에게 처리 내역 및 조치 결과를 알림톡, 이메일, 위젯 푸시 등으로 자동 발송.",
      "일반 사용자가 자신의 '사용자 포털(요청 목록)' 화면에서 완료된 내역과 최종 답변을 확인.",
    ],
  },
];

// ─── 타입 헬퍼 ────────────────────────────────────────────────────────────────

function typeBadgeProps(type: L3Type, labelOverride?: string) {
  if (type === "lifecycle") return { label: labelOverride ?? "Lifecycle",     color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
  if (type === "backend")   return { label: labelOverride ?? "백엔드",        color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
  if (type === "mixed")     return { label: labelOverride ?? "백엔드 + 화면", color: "#7c3aed", bg: "rgba(124,58,237,0.09)", accent: "#7c3aed" };
  /* screen */              return { label: labelOverride ?? "화면 (프론트)", color: "#6b7280", bg: "rgba(107,114,128,0.08)", accent: "#226bef" };
}

// ─── LeftPanel ────────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="담당자 (운영/개발 실무자) 및 시스템"
      screen="티켓 상세 '테스트/검증' 탭 / 사용자 포털"
      description="담당자가 수동으로 자체 기능 검증을 수행하고 결과를 등록하며, 성공 시 티켓을 종료하고 실패 시 이전 단계로 되돌려 재작업(DevOps)을 유도합니다."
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
      borderRadius: 9999, background: bg,
      border: `${cp(1.5)}px ${isLifecycle ? "dashed" : "solid"} ${borderColor}`,
      padding: `${cp(9)}px ${cp(22)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
      cursor: "pointer", minWidth: cp(210),
      boxShadow: active
        ? `0 0 0 ${cp(3)}px ${isLifecycle ? "rgba(217,119,6,0.12)" : isMixed ? "rgba(124,58,237,0.12)" : "rgba(34,107,239,0.12)"}`
        : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
      transition: "all 0.18s ease",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: active ? (isLifecycle ? "#d97706" : isMixed ? "#7c3aed" : "#226bef") : "#111", textAlign: "center", transition: "color 0.18s", whiteSpace: "nowrap" }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(5), alignItems: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{item.num}</span>
        {item.tag ? (
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#d97706", background: "rgba(217,119,6,0.1)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>{item.tag}</span>
        ) : isMixed ? (
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#7c3aed", background: "rgba(124,58,237,0.09)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>{item.typeLabelOverride ?? "혼합"}</span>
        ) : (
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#6b7280", background: "rgba(107,114,128,0.08)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>화면</span>
        )}
      </div>
    </div>
  );
}

// ★ MVP 방어 로직 — 3.4.2 강조 노드 (좌측 분기)
function MvpLoopbackNode({ item, active, onClick }: { item: L3Item; active: boolean; onClick: () => void }) {
  return (
    <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* MVP 배지 */}
      <div style={{
        position: "absolute", top: cp(-14),
        background: "linear-gradient(90deg, #ef4444 0%, #dc2626 100%)",
        borderRadius: cp(20), padding: `${cp(2)}px ${cp(10)}px`, zIndex: 2,
        boxShadow: `0 ${cp(2)}px ${cp(8)}px rgba(239,68,68,0.35)`,
      }}>
        <span style={{ fontFamily: FN, fontSize: cp(8.5), fontWeight: 700, color: "white", letterSpacing: "0.5px" }}>
          V1 MVP 핵심 안전망
        </span>
      </div>
      <div onClick={onClick} style={{
        borderRadius: 9999,
        background: active ? "rgba(239,68,68,0.09)" : "rgba(239,68,68,0.04)",
        border: `${cp(2)}px dashed ${active ? "#ef4444" : "#f87171"}`,
        padding: `${cp(10)}px ${cp(20)}px`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
        cursor: "pointer", minWidth: cp(195),
        boxShadow: active
          ? `0 0 0 ${cp(4)}px rgba(239,68,68,0.14), 0 ${cp(4)}px ${cp(14)}px rgba(239,68,68,0.16)`
          : `0 0 0 ${cp(2)}px rgba(239,68,68,0.08)`,
        transition: "all 0.18s ease", zIndex: 1,
      }}>
        <p style={{ fontFamily: FN, fontSize: cp(11), fontWeight: 700, color: active ? "#ef4444" : "#dc2626", textAlign: "center", transition: "color 0.18s", whiteSpace: "nowrap" }}>
          {item.title}
        </p>
        <div style={{ display: "flex", gap: cp(5), alignItems: "center" }}>
          <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{item.num}</span>
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#ef4444", background: "rgba(239,68,68,0.1)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>DevOps 루프백</span>
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#d97706", background: "rgba(217,119,6,0.09)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>Lifecycle</span>
        </div>
      </div>
    </div>
  );
}

// ★ 최종 종료 노드 — 3.4.4 강조
function FinalEndNode({ item, active, onClick }: { item: L3Item; active: boolean; onClick: () => void }) {
  return (
    <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div onClick={onClick} style={{
        borderRadius: 9999,
        background: active ? "rgba(16,163,74,0.1)" : "rgba(16,163,74,0.05)",
        border: `${cp(2)}px solid ${active ? "#16a34a" : "#4ade80"}`,
        padding: `${cp(9)}px ${cp(22)}px`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
        cursor: "pointer", minWidth: cp(210),
        boxShadow: active
          ? `0 0 0 ${cp(4)}px rgba(16,163,74,0.14), 0 ${cp(4)}px ${cp(14)}px rgba(16,163,74,0.18)`
          : `0 0 0 ${cp(2)}px rgba(16,163,74,0.08)`,
        transition: "all 0.18s ease",
      }}>
        <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: active ? "#16a34a" : "#15803d", whiteSpace: "nowrap", transition: "color 0.18s" }}>
          {item.title}
        </p>
        <div style={{ display: "flex", gap: cp(5), alignItems: "center" }}>
          <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{item.num}</span>
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#7c3aed", background: "rgba(124,58,237,0.09)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>백엔드 + 화면</span>
          <span style={{ fontFamily: FN, fontSize: cp(9), color: "#16a34a", background: "rgba(16,163,74,0.1)", padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20) }}>여정 종료</span>
        </div>
      </div>
    </div>
  );
}

// 검증 다이아몬드
function VerifyDiamond() {
  const size = cp(42);
  return (
    <div style={{ position: "relative", width: cp(150), height: cp(62), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", width: cp(190), height: cp(190), borderRadius: "50%", background: "radial-gradient(circle, rgba(107,114,128,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{
        position: "absolute", width: size, height: size,
        background: "#fafafa", border: `${cp(2)}px solid #555`,
        transform: "rotate(45deg)",
        boxShadow: `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.1)`,
      }} />
      <p style={{ position: "relative", zIndex: 1, fontFamily: FN, fontSize: cp(9.5), fontWeight: 700, color: "#374151", textAlign: "center", lineHeight: 1.3, whiteSpace: "pre-line" }}>
        {"검증 결과\n판별"}
      </p>
    </div>
  );
}

// 분기 SVG: 왼쪽(실패→루프백), 오른쪽(통과→계속)
const SPLIT_W = 360;
function SplitSVG() {
  const W  = cp(SPLIT_W);
  const H  = cp(26);
  const cx = cp(SPLIT_W * 0.5);
  const lx = cp(SPLIT_W * 0.13);
  const rx = cp(SPLIT_W * 0.87);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      <path d={`M${cx} 0 C${cx} ${H * 0.45} ${lx} ${H * 0.7} ${lx} ${H}`} stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" fill="none" />
      <path d={`M${lx - 4} ${H - 7}L${lx} ${H}L${lx + 4} ${H - 7}`} fill="#ef4444" />
      <path d={`M${cx} 0 C${cx} ${H * 0.45} ${rx} ${H * 0.7} ${rx} ${H}`} stroke="#16a34a" strokeWidth="2" fill="none" />
      <path d={`M${rx - 4} ${H - 7}L${rx} ${H}L${rx + 4} ${H - 7}`} fill="#16a34a" />
    </svg>
  );
}

// 분기 레이블 배지
function VerifyBadge({ label, pass }: { label: string; pass: boolean }) {
  const c = pass ? "#16a34a" : "#ef4444";
  const bg = pass ? "rgba(22,163,74,0.07)" : "rgba(239,68,68,0.07)";
  const bd = pass ? "rgba(22,163,74,0.3)"  : "rgba(239,68,68,0.3)";
  return (
    <div style={{ background: bg, border: `${cp(1)}px ${pass ? "solid" : "dashed"} ${bd}`, borderRadius: cp(20), padding: `${cp(3)}px ${cp(10)}px` }}>
      <span style={{ fontFamily: FN, fontSize: cp(9.5), color: c, fontWeight: 700, whiteSpace: "nowrap" }}>{label}</span>
    </div>
  );
}

// 루프백 안내 (실패 쪽 아래)
function LoopbackExit() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: cp(5) }}>
      <div style={{
        background: "rgba(239,68,68,0.06)", border: `${cp(1.5)}px dashed rgba(239,68,68,0.38)`,
        borderRadius: cp(10), padding: `${cp(9)}px ${cp(14)}px`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4), minWidth: cp(150),
      }}>
        <span style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 700, color: "#ef4444", whiteSpace: "nowrap" }}>3.3 작업 실행으로</span>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), color: "#ef4444", opacity: 0.75, whiteSpace: "nowrap" }}>Loop-back · 재작업 알림</span>
      </div>
    </div>
  );
}

// 최종 티켓 종료 박스
function TicketClosedBox() {
  return (
    <div style={{
      borderRadius: 9999, background: "#111",
      padding: `${cp(10)}px ${cp(28)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
      boxShadow: `0 ${cp(3)}px ${cp(14)}px rgba(0,0,0,0.22)`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "white", whiteSpace: "nowrap" }}>티켓 최종 종료</p>
      <p style={{ fontFamily: FM, fontSize: cp(8.5), color: "rgba(255,255,255,0.45)", whiteSpace: "nowrap" }}>User Journey 완료 · DANURI ITSM V1</p>
    </div>
  );
}

// MVP 완성 콜아웃 (하단 강조)
function MvpCompleteCallout() {
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(16,163,74,0.07) 0%, rgba(34,107,239,0.05) 100%)",
      border: `${cp(1.5)}px solid rgba(16,163,74,0.3)`,
      borderRadius: cp(10), padding: `${cp(9)}px ${cp(16)}px`,
      display: "flex", alignItems: "center", gap: cp(10),
    }}>
      <div style={{
        width: cp(8), height: cp(8), borderRadius: "50%", flexShrink: 0,
        background: "#16a34a", boxShadow: `0 0 0 ${cp(3)}px rgba(16,163,74,0.18)`,
      }} />
      <p style={{ fontFamily: FN, fontSize: cp(9.5), color: "#14532d", lineHeight: 1.65 }}>
        <strong>DANURI ITSM V1 마스터 프로세스 완료</strong> — [1. 프로젝트 생성] → [2. 요청 접수/배정] → [3. 변경 통제 및 종료]로 이어지는 전체 여정이 이 단계에서 마무리됩니다.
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
      <div style={{ marginBottom: cp(10), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#16a34a", background: "rgba(22,163,74,0.09)", padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>
          3.4 자체 검증 및 티켓 종료
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        <FlowStart label="3.3에서 유입" sub="변경 작업 실행 완료 → 자동 전이" />
        <ArrowDown h={12} />

        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown h={10} />

        <VerifyDiamond />
        <SplitSVG />

        <div style={{ display: "flex", width: cp(SPLIT_W), justifyContent: "space-between", alignItems: "flex-start", paddingLeft: cp(6), paddingRight: cp(6) }}>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: cp(5), paddingTop: cp(4) }}>
            <VerifyBadge label="✗ 검증 실패" pass={false} />
            <MvpLoopbackNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
            <ArrowDown h={10} color="#ef4444" dashed />
            <LoopbackExit />
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: cp(5), paddingTop: cp(4) }}>
            <VerifyBadge label="✓ 검증 통과" pass={true} />
            <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
            <ArrowDown h={10} color="#16a34a" />
            <FinalEndNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
            <ArrowDown h={10} color="#16a34a" />
            <TicketClosedBox />
          </div>
        </div>

        <div style={{ marginTop: cp(16), width: cp(SPLIT_W + 20) }}>
          <MvpCompleteCallout />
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

  const tabColor = (i: number) => {
    if (L3_ITEMS[i].isMvpNode) return "#ef4444";
    if (L3_ITEMS[i].isFinalNode) return "#16a34a";
    return "#226bef";
  };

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
              cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: rp(2),
              transition: "all 0.15s", boxShadow: "none", outline: "none",
            }}>
            <span style={{ fontFamily: FM, fontSize: rp(9.5), color: i === selected ? tabColor(i) : "#9ca3af", fontWeight: i === selected ? 700 : 400 }}>{it.num}</span>
            <span style={{ fontFamily: FN, fontSize: rp(8.5), color: i === selected ? "#374151" : "#c4c4c4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: rp(92) }}>{it.title}</span>
          </button>
        ))}
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, overflowY: "auto", padding: `${rp(16)}px ${rp(14)}px`, display: "flex", flexDirection: "column", gap: rp(14) }}>

        {/* 배지 행 */}
        <div style={{ display: "flex", alignItems: "center", gap: rp(6), flexWrap: "wrap" }}>
          <span style={{
            background: item.isMvpNode ? "rgba(239,68,68,0.1)" : item.isFinalNode ? "rgba(22,163,74,0.1)" : "rgba(34,107,239,0.1)",
            color: item.isMvpNode ? "#ef4444" : item.isFinalNode ? "#16a34a" : "#226bef",
            fontFamily: FM, fontSize: rp(9.5), fontWeight: 700,
            padding: `${rp(2)}px ${rp(8)}px`, borderRadius: rp(20),
          }}>{item.num}</span>
          <span style={{ fontFamily: FN, fontSize: rp(9), color: typeColor, background: typeBg, padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20) }}>{typeLabel}</span>
          {item.tag && (
            <span style={{ fontFamily: FN, fontSize: rp(9), color: "#d97706", background: "rgba(217,119,6,0.08)", padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20), border: `${px(0.5)}px dashed #d97706` }}>{item.tag}</span>
          )}
          {item.isMvpNode && (
            <span style={{ fontFamily: FN, fontSize: rp(9), color: "#ef4444", background: "rgba(239,68,68,0.08)", padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20) }}>V1 MVP</span>
          )}
          {item.isFinalNode && (
            <span style={{ fontFamily: FN, fontSize: rp(9), color: "#16a34a", background: "rgba(22,163,74,0.09)", padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20) }}>여정 종료</span>
          )}
        </div>

        {/* 제목 */}
        <div style={{ borderBottom: `2px solid ${item.isMvpNode ? "#ef4444" : item.isFinalNode ? "#16a34a" : "#111"}`, paddingBottom: rp(7) }}>
          <p style={{ fontFamily: FN, fontSize: rp(13), fontWeight: 700, color: item.isMvpNode ? "#dc2626" : item.isFinalNode ? "#15803d" : "#0a0a0a", lineHeight: 1.35 }}>{item.title}</p>
        </div>

        {/* 3.4.2 MVP 방어 로직 설명 카드 */}
        {item.isMvpNode && (
          <div style={{
            background: "linear-gradient(135deg, rgba(239,68,68,0.07) 0%, rgba(220,38,38,0.04) 100%)",
            border: `${px(1)}px dashed rgba(239,68,68,0.35)`,
            borderRadius: rp(8), padding: `${rp(10)}px ${rp(12)}px`,
            display: "flex", flexDirection: "column", gap: rp(7),
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: rp(6) }}>
              <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#ef4444", flexShrink: 0 }} />
              <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#ef4444", letterSpacing: "0.8px", textTransform: "uppercase" }}>
                V1 MVP — 최소·최강 안전망
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#7f1d1d", lineHeight: 1.65 }}>
              부사장님께서 우려하신 <strong>"과도한 스펙으로 인한 사용성 저하"</strong>를 막기 위해 Phase 2(배포 연동), Phase 3(AI 롤백)을 과감히 제거했습니다.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: rp(4) }}>
              {[
                { label: "제거 (Phase 2)", desc: "배포 시스템 자동 연동", c: "#9ca3af" },
                { label: "제거 (Phase 3)", desc: "AI 기반 자동 롤백", c: "#9ca3af" },
                { label: "채택 (V1)",      desc: "실패 시 3.3으로 루프백", c: "#ef4444" },
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: rp(7) }}>
                  <div style={{ width: rp(3), height: rp(3), borderRadius: "50%", background: r.c, flexShrink: 0, marginTop: rp(4) }} />
                  <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#374151" }}>
                    <strong style={{ color: r.c }}>{r.label}</strong> — {r.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3.4.3 SLA 마감 안내 */}
        {selected === 2 && (
          <div style={{
            background: "rgba(217,119,6,0.05)", border: `${px(0.667)}px dashed rgba(217,119,6,0.35)`,
            borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`,
            display: "flex", alignItems: "flex-start", gap: rp(8),
          }}>
            <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#d97706", flexShrink: 0, marginTop: rp(3) }} />
            <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#92400e", lineHeight: 1.6 }}>
              <strong>SLA 카운터 종료</strong> — 티켓 접수 시점부터 이 단계까지 축적된 처리 시간이 확정되어 통계 DB에 영구 기록됩니다.
            </p>
          </div>
        )}

        {/* 3.4.4 최종 여정 종료 안내 */}
        {item.isFinalNode && (
          <div style={{
            background: "linear-gradient(135deg, rgba(16,163,74,0.07) 0%, rgba(34,107,239,0.04) 100%)",
            border: `${px(1)}px solid rgba(16,163,74,0.28)`,
            borderRadius: rp(8), padding: `${rp(10)}px ${rp(12)}px`,
            display: "flex", flexDirection: "column", gap: rp(6),
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: rp(6) }}>
              <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#16a34a", flexShrink: 0 }} />
              <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#16a34a", letterSpacing: "0.8px", textTransform: "uppercase" }}>
                User Journey 엔드포인트
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#14532d", lineHeight: 1.65 }}>
              최초 요청자가 처리 결과를 확인하는 순간, <strong>[1. 프로젝트 생성]</strong>에서 시작된 DANURI ITSM V1 전체 여정이 성공적으로 완료됩니다.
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
            background: item.isMvpNode ? "rgba(239,68,68,0.05)" : "rgba(217,119,6,0.05)",
            border: `${px(0.667)}px dashed ${item.isMvpNode ? "rgba(239,68,68,0.35)" : "rgba(217,119,6,0.35)"}`,
            borderRadius: rp(8), padding: `${rp(10)}px ${rp(12)}px`,
            display: "flex", flexDirection: "column", gap: rp(5),
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: rp(6) }}>
              <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: item.isMvpNode ? "#ef4444" : "#d97706", flexShrink: 0 }} />
              <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: item.isMvpNode ? "#ef4444" : "#d97706", letterSpacing: "0.8px", textTransform: "uppercase" }}>
                {item.isMvpNode ? "Lifecycle — DevOps 루프백 전이" : "Lifecycle — 처리 완료(Closed) 전이"}
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: item.isMvpNode ? "#7f1d1d" : "#92400e", lineHeight: 1.65 }}>
              {item.isMvpNode
                ? "검증 실패가 저장되는 즉시 티켓 상태가 [3.3]으로 역전이되며, 실패 사유가 Append-only 메모로 기록됩니다."
                : "검증 통과가 확인되는 순간 티켓 상태가 '처리 완료(Closed)'로 전환되고 SLA 카운터가 종료됩니다."}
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
              background: i === selected
                ? (it.isMvpNode ? "#ef4444" : it.isFinalNode ? "#16a34a" : "#226bef")
                : "#d1d5db",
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

export default function Process34Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#16a34a" }}>3. 변경 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#16a34a" }}>3.4 자체 검증 및 티켓 종료</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— V1 MVP 스코프에 맞춘 직관적 검증 처리 및 DevOps 루프백(Loop-back)</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          담당자 (운영/개발 실무자) 및 시스템 수행 — DANURI ITSM V1 마스터 프로세스의 최종 엔드포인트입니다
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