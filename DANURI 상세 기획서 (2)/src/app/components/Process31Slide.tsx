// Process31Slide.tsx
// "3.1 변경 계획 수립" — Level 2 슬라이드
// 플로우: 시작(2.3 유입) → 3.1.1 → 3.1.2 → 3.1.3 → 3.1.4(저장/Lifecycle)
//          → [위험도 판별] → 위험도 '상' ➜ 3.2 CAB  /  위험도 '하' ➜ 3.3 직행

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
  typeLabelOverride?: string;         // 3.1.2처럼 복합 타입
  description: string;
  actions: string[];
  tag?: string;
  stateManagement?: boolean;
  note?: string;
  routingInfo?: { high: string; low: string }; // 3.1.4 조건부 라우팅
}

const L3_ITEMS: L3Item[] = [
  {
    num: "3.1.1",
    title: "변경 대상 자원 및 일정 계획",
    type: "screen",
    description:
      "담당자가 시스템 변경이 발생할 타겟 영역을 지정하고, 예상되는 작업 완료 일정을 수립하는 초기 기획 기능입니다.",
    actions: [
      "드롭다운 메뉴를 통해 변경 대상 자원(DB, 서버, 애플리케이션, UI 등) 선택.",
      "작업 시작 예정일 및 완료 예정일 지정과 구체적인 변경 작업 방법론 작성.",
    ],
  },
  {
    num: "3.1.2",
    title: "영향도 및 긴급도 독립 평가",
    type: "mixed",
    typeLabelOverride: "화면 + 백엔드",
    description:
      "비즈니스 손실 규모를 의미하는 '영향도'와 시간에 쫓기는 '긴급도'를 철저히 분리하여 객관적인 리스크(우선순위)를 산정하는 기능입니다.",
    actions: [
      "영향도 산정(백엔드 로직): '서버 중단', '핵심 코드 수정', '장애 해결' 등의 체크박스를 담당자가 선택하면, 조합에 따라 시스템이 영향도(상/중/하)를 자동 계산.",
      "긴급도 평가: 사안의 시급성을 담당자가 영향도와 별개로 직접 선택(기본값: 하).",
    ],
  },
  {
    num: "3.1.3",
    title: "롤백(Roll-back) 계획 필수 작성",
    type: "screen",
    description:
      "배포 후 치명적 오류가 발생했을 때 즉시 원상 복구할 수 있도록 안전장치를 마련하는 단계입니다. 입력하지 않으면 진행이 차단되는 필수(Validation) 요소입니다.",
    actions: [
      "변경 전 코드 백업 여부 및 롤백 가능 여부를 체크박스로 확인.",
      "데이터 원복 절차 및 백업본 위치를 텍스트로 작성 (미작성 시 다음 단계 전이용 '저장' 버튼 비활성화).",
    ],
  },
  {
    num: "3.1.4",
    title: "계획 저장 및 조건부 라우팅",
    type: "lifecycle",
    tag: "Lifecycle",
    stateManagement: true,
    description:
      "작성된 계획을 저장하고, 산출된 리스크(영향도/긴급도) 점수를 바탕으로 티켓을 다음 결재 단계로 자동 분기(Routing)하는 생애 주기 기능입니다.",
    actions: [
      "필수 입력값 검증 후 변경 계획 데이터를 DB에 저장.",
      "산정된 '긴급도' 또는 '영향도' 중 하나라도 '상' 이상일 경우 → [3.2 변경 승인(CAB)] 단계로 자동 전이.",
      "모두 '하(저위험)'인 단순 작업(표준 변경)일 경우 → 승인 패스 후 [3.3 변경 작업 실행] 단계로 전이.",
    ],
    routingInfo: {
      high: "위험도 '상' → 3.2 변경 승인(CAB)",
      low:  "위험도 '하' → 3.3 변경 작업 실행 (직행)",
    },
  },
];

// ─── 타입 헬퍼 ────────────────────────────────────────────────────────────────

function typeBadgeProps(type: L3Type, labelOverride?: string) {
  if (type === "lifecycle") return { label: labelOverride ?? "Lifecycle",     color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
  if (type === "backend")   return { label: labelOverride ?? "백엔드",        color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
  if (type === "mixed")     return { label: labelOverride ?? "화면 + 백엔드", color: "#7c3aed", bg: "rgba(124,58,237,0.09)",  accent: "#7c3aed" };
  /* screen */              return { label: labelOverride ?? "화면 (프론트)", color: "#6b7280", bg: "rgba(107,114,128,0.08)", accent: "#226bef" };
}

// ─── LeftPanel ────────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="담당자 (운영/개발 실무자)"
      screen="티켓 상세 화면 내 '변경 계획' 탭"
      description="변경 작업 전 대상 자원, 일정, 영향도 및 긴급도를 평가하고, 장애 대비 롤백 계획을 의무적으로 수립하여 작업의 안전성을 확보합니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CenterPanel 서브 컴포넌트 ────────────────────────────────────────────────

function ArrowDown({ h = 14, dashed }: { h?: number; dashed?: boolean }) {
  return (
    <div style={{ height: cp(h), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={cp(h)} viewBox={`0 0 12 ${h}`} fill="none">
        {dashed
          ? <line x1="6" y1="0" x2="6" y2={h - 6} stroke="#9ca3af" strokeWidth="2.5" strokeDasharray="4 3" />
          : <line x1="6" y1="0" x2="6" y2={h - 6} stroke="#9ca3af" strokeWidth="2.5" />}
        <path d={`M2 ${h - 10}L6 ${h - 1}L10 ${h - 10}`} fill="#9ca3af" />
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
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999, background: bg,
        border: `${cp(1.5)}px ${isLifecycle ? "dashed" : "solid"} ${borderColor}`,
        padding: `${cp(9)}px ${cp(22)}px`,
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: cp(3),
        cursor: "pointer", minWidth: cp(210),
        boxShadow: active
          ? `0 0 0 ${cp(3)}px ${isLifecycle ? "rgba(217,119,6,0.12)" : isMixed ? "rgba(124,58,237,0.12)" : "rgba(34,107,239,0.12)"}`
          : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
        transition: "all 0.18s ease",
      }}
    >
      <p style={{
        fontFamily: FN, fontSize: cp(12), fontWeight: 700,
        color: active ? (isLifecycle ? "#d97706" : isMixed ? "#7c3aed" : "#226bef") : "#111",
        textAlign: "center", whiteSpace: "nowrap", transition: "color 0.18s",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(6), alignItems: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{item.num}</span>
        {item.tag ? (
          <span style={{
            fontFamily: FN, fontSize: cp(9),
            color: "#d97706", background: "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
          }}>{item.tag}</span>
        ) : isMixed ? (
          <span style={{
            fontFamily: FN, fontSize: cp(9),
            color: "#7c3aed", background: "rgba(124,58,237,0.09)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
          }}>화면 + 백엔드</span>
        ) : (
          <span style={{
            fontFamily: FN, fontSize: cp(9),
            color: "#6b7280", background: "rgba(107,114,128,0.08)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
          }}>화면</span>
        )}
      </div>
    </div>
  );
}

// 위험도 판별 다이아몬드
function RiskDiamond() {
  const size = cp(44);
  return (
    <div style={{
      position: "relative",
      width: cp(140), height: cp(62),
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        position: "absolute",
        width: cp(90), height: cp(90),
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(239,68,68,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        width: size, height: size,
        background: "linear-gradient(135deg, #fff5f5 0%, #fff 100%)",
        border: `${cp(2)}px solid #ef4444`,
        transform: "rotate(45deg)",
        boxShadow: `0 0 0 ${cp(3)}px rgba(239,68,68,0.12), 0 ${cp(4)}px ${cp(14)}px rgba(239,68,68,0.2)`,
      }} />
      <p style={{
        position: "relative", zIndex: 1,
        fontFamily: FN, fontSize: cp(9.5), fontWeight: 700,
        color: "#b91c1c", textAlign: "center",
        lineHeight: 1.3, whiteSpace: "pre-line",
      }}>{"위험도\n판별"}</p>
    </div>
  );
}

// 분기 커넥터 (다이아몬드 → 좌우)
function RiskSplitConnector({ totalW, h }: { totalW: number; h: number }) {
  const W = cp(totalW);
  const H = cp(h);
  const mid = W / 2;
  const left  = cp(totalW * 0.2);
  const right = cp(totalW * 0.8);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      <path d={`M ${mid} 0 C ${mid} ${H * 0.5} ${left} ${H * 0.7} ${left} ${H}`}
        stroke="#ef4444" strokeWidth="2" fill="none" />
      <path d={`M ${left - 5} ${H - 8} L ${left} ${H} L ${left + 5} ${H - 8}`} fill="#ef4444" />
      <path d={`M ${mid} 0 C ${mid} ${H * 0.5} ${right} ${H * 0.7} ${right} ${H}`}
        stroke="#16a34a" strokeWidth="2" strokeDasharray="6 3" fill="none" />
      <path d={`M ${right - 5} ${H - 8} L ${right} ${H} L ${right + 5} ${H - 8}`} fill="#16a34a" />
    </svg>
  );
}

// 분기 목적지 노드 (CAB / 직행)
function ExitNode({ label, sub, type }: { label: string; sub: string; type: "cab" | "direct" }) {
  const isCab = type === "cab";
  const bg      = isCab ? "rgba(239,68,68,0.06)"  : "rgba(22,163,74,0.06)";
  const border  = isCab ? "#ef4444"                : "#16a34a";
  const color   = isCab ? "#b91c1c"                : "#15803d";
  const subClr  = isCab ? "#ef4444"                : "#16a34a";
  return (
    <div style={{
      borderRadius: cp(10), background: bg,
      border: `${cp(1.5)}px ${isCab ? "solid" : "dashed"} ${border}`,
      padding: `${cp(10)}px ${cp(14)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4),
      minWidth: cp(155),
      boxShadow: isCab
        ? `0 0 0 ${cp(3)}px rgba(239,68,68,0.1), 0 ${cp(4)}px ${cp(12)}px rgba(239,68,68,0.12)`
        : `0 0 0 ${cp(3)}px rgba(22,163,74,0.08)`,
    }}>
      <span style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 700, color, textAlign: "center", whiteSpace: "nowrap" }}>
        {label}
      </span>
      <span style={{ fontFamily: FM, fontSize: cp(8.5), color: subClr, opacity: 0.85, whiteSpace: "nowrap" }}>
        {sub}
      </span>
    </div>
  );
}

// 분기 레이블 배지
function RiskBadge({ label, high }: { label: string; high: boolean }) {
  const color  = high ? "#ef4444" : "#16a34a";
  const bg     = high ? "rgba(239,68,68,0.07)"  : "rgba(22,163,74,0.07)";
  const border = high ? "rgba(239,68,68,0.3)"   : "rgba(22,163,74,0.3)";
  return (
    <div style={{
      background: bg, border: `${cp(1)}px solid ${border}`,
      borderRadius: cp(20), padding: `${cp(3)}px ${cp(10)}px`,
    }}>
      <span style={{ fontFamily: FN, fontSize: cp(9.5), color, fontWeight: 700, whiteSpace: "nowrap" }}>{label}</span>
    </div>
  );
}

// 강조 박스: 조건부 라우팅 핵심 설명
function RoutingCallout() {
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(239,68,68,0.05) 0%, rgba(124,58,237,0.04) 100%)",
      border: `${cp(1.5)}px solid rgba(239,68,68,0.25)`,
      borderRadius: cp(10),
      padding: `${cp(8)}px ${cp(14)}px`,
      display: "flex", alignItems: "center", gap: cp(8),
      marginTop: cp(8),
    }}>
      <div style={{
        width: cp(6), height: cp(6), borderRadius: "50%", flexShrink: 0,
        background: "#ef4444",
        boxShadow: `0 0 0 ${cp(3)}px rgba(239,68,68,0.15)`,
      }} />
      <p style={{ fontFamily: FN, fontSize: cp(9.5), color: "#7f1d1d", lineHeight: 1.6 }}>
        <strong>조건부 라우팅 분기점</strong> — 영향도 또는 긴급도 중 하나라도 '상'이면 CAB 결재 필수
      </p>
    </div>
  );
}

// ─── CenterPanel ─────────────────────────────────────────────────────────────

const BRANCH_W = 380;

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${px(8)}px ${px(16)}px`,
      overflowY: "auto",
    }}>
      {/* 상단 레이블 */}
      <div style={{ marginBottom: px(8), display: "flex", alignItems: "center", gap: px(8) }}>
        <span style={{
          fontFamily: FM, fontSize: px(9.5), color: "#7c3aed",
          background: "rgba(124,58,237,0.09)",
          padding: `${px(2)}px ${px(10)}px`, borderRadius: px(20),
        }}>3.1 변경 계획 수립</span>
        <span style={{ fontFamily: FN, fontSize: px(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* 시작 */}
        <FlowStart label="2.3에서 유입" sub="담당자 배정 완료 → 자동 전이" />
        <ArrowDown />

        {/* 3.1.1 */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        {/* 3.1.2 */}
        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        {/* 3.1.3 */}
        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown />

        {/* 3.1.4 Lifecycle */}
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown h={12} />

        {/* 위험도 판별 다이아몬드 */}
        <RiskDiamond />

        {/* 분기 커넥터 */}
        <RiskSplitConnector totalW={BRANCH_W} h={20} />

        {/* 분기 레이블 + 목적지 행 */}
        <div style={{
          display: "flex", width: px(BRANCH_W),
          justifyContent: "space-between",
          alignItems: "flex-start",
          paddingLeft: px(6), paddingRight: px(6),
        }}>
          {/* 왼쪽: 위험도 상 → 3.2 CAB */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: px(6) }}>
            <RiskBadge label="위험도 상 ↑" high={true} />
            <ExitNode label="3.2 변경 승인(CAB)" sub="결재 필수" type="cab" />
          </div>
          {/* 오른쪽: 위험도 하 → 3.3 직행 */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: px(6) }}>
            <RiskBadge label="위험도 하 ↓" high={false} />
            <ExitNode label="3.3 변경 작업 실행" sub="승인 패스 · 직행" type="direct" />
          </div>
        </div>

        {/* 핵심 경고 callout */}
        <RoutingCallout />
      </div>

      <p style={{ fontFamily: FN, fontSize: px(10), color: "#d1d5db", marginTop: px(10), letterSpacing: "0.3px" }}>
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
  const { label: typeLabel, color: typeColor, bg: typeBg, accent } =
    typeBadgeProps(item.type, item.typeLabelOverride);

  return (
    <div style={{
      width: rp(288), flexShrink: 0, height: "100%",
      borderLeft: `${px(0.667)}px solid #e8e8e8`,
      background: "#fff",
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>
      {/* 탭 */}
      <div style={{
        flexShrink: 0,
        background: "#f8f9fa",
        borderBottom: `${px(0.667)}px solid #e8e8e8`,
        display: "flex", gap: 0,
        paddingTop: rp(8), paddingLeft: rp(8), paddingRight: rp(8),
        overflowX: "auto", scrollBehavior: "smooth",
      }}>
        {L3_ITEMS.map((it, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            ref={(el) => {
              if (el && i === selected) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
            }}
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
            }}
          >
            <span style={{
              fontFamily: FM, fontSize: rp(9.5),
              color: i === selected ? "#7c3aed" : "#9ca3af",
              fontWeight: i === selected ? 700 : 400,
            }}>{it.num}</span>
            <span style={{
              fontFamily: FN, fontSize: rp(8.5),
              color: i === selected ? "#374151" : "#c4c4c4",
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              maxWidth: rp(95),
            }}>{it.title}</span>
          </button>
        ))}
      </div>

      {/* 본문 */}
      <div style={{
        flex: 1, overflowY: "auto",
        padding: `${rp(16)}px ${rp(14)}px`,
        display: "flex", flexDirection: "column", gap: rp(14),
      }}>
        {/* 배지 행 */}
        <div style={{ display: "flex", alignItems: "center", gap: rp(6), flexWrap: "wrap" }}>
          <span style={{
            background: "rgba(124,58,237,0.1)", color: "#7c3aed",
            fontFamily: FM, fontSize: rp(9.5), fontWeight: 700,
            padding: `${rp(2)}px ${rp(8)}px`, borderRadius: rp(20),
          }}>{item.num}</span>
          <span style={{
            fontFamily: FN, fontSize: rp(9),
            color: typeColor, background: typeBg,
            padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20),
          }}>{typeLabel}</span>
          {item.tag && (
            <span style={{
              fontFamily: FN, fontSize: rp(9),
              color: "#d97706", background: "rgba(217,119,6,0.08)",
              padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20),
              border: `${px(0.5)}px dashed #d97706`,
            }}>{item.tag}</span>
          )}
        </div>

        {/* 제목 */}
        <div style={{ borderBottom: "2px solid #111", paddingBottom: rp(7) }}>
          <p style={{ fontFamily: FN, fontSize: rp(13), fontWeight: 700, color: "#0a0a0a", lineHeight: 1.35 }}>
            {item.title}
          </p>
        </div>

        {/* 3.1.4 조건부 라우팅 카드 */}
        {item.routingInfo && (
          <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
            <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>
              조건부 라우팅
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
              <div style={{
                background: "rgba(239,68,68,0.05)",
                border: `${px(0.667)}px solid rgba(239,68,68,0.3)`,
                borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`,
                display: "flex", alignItems: "flex-start", gap: rp(8),
              }}>
                <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#ef4444", flexShrink: 0, marginTop: rp(2) }} />
                <p style={{ fontFamily: FN, fontSize: rp(10), color: "#991b1b", lineHeight: 1.55 }}>
                  <strong>위험도 '상'</strong> → {item.routingInfo.high}
                </p>
              </div>
              <div style={{
                background: "rgba(22,163,74,0.05)",
                border: `${px(0.667)}px dashed rgba(22,163,74,0.3)`,
                borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`,
                display: "flex", alignItems: "flex-start", gap: rp(8),
              }}>
                <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#16a34a", flexShrink: 0, marginTop: rp(2) }} />
                <p style={{ fontFamily: FN, fontSize: rp(10), color: "#15803d", lineHeight: 1.55 }}>
                  <strong>위험도 '하'</strong> → {item.routingInfo.low}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3.1.3: 필수 Validation 안내 */}
        {selected === 2 && (
          <div style={{
            background: "rgba(239,68,68,0.04)",
            border: `${px(0.667)}px solid rgba(239,68,68,0.2)`,
            borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`,
            display: "flex", alignItems: "flex-start", gap: rp(8),
          }}>
            <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#ef4444", flexShrink: 0, marginTop: rp(3) }} />
            <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#991b1b", lineHeight: 1.6 }}>
              <strong>필수(Required) 필드</strong> — 롤백 계획 미작성 시 '저장' 버튼이 비활성화되어 다음 단계로 진입할 수 없습니다.
            </p>
          </div>
        )}

        {/* Description */}
        <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
          <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>
            Description
          </p>
          <div style={{ background: "#f8f9fa", borderRadius: rp(8), border: `${px(0.667)}px solid #e5e7eb`, padding: `${rp(10)}px ${rp(12)}px` }}>
            <p style={{ fontFamily: FN, fontSize: rp(10.5), color: "#374151", lineHeight: 1.75 }}>
              {item.description}
            </p>
          </div>
        </div>

        {/* 주요 액션 */}
        <div style={{ display: "flex", flexDirection: "column", gap: rp(8) }}>
          <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>
            주요 액션 및 로직
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: rp(7) }}>
            {item.actions.map((action, i) => (
              <div key={i} style={{
                background: "#fff",
                border: `${px(0.667)}px solid #e8e8e8`,
                borderLeft: `${rp(3)}px solid ${accent}`,
                borderRadius: `0 ${rp(6)}px ${rp(6)}px 0`,
                padding: `${rp(9)}px ${rp(11)}px`,
                display: "flex", gap: rp(9), alignItems: "flex-start",
              }}>
                <span style={{ fontFamily: FM, fontSize: rp(9.5), color: accent, flexShrink: 0, marginTop: rp(1), fontWeight: 700 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p style={{ fontFamily: FN, fontSize: rp(10.5), color: "#374151", lineHeight: 1.7 }}>{action}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Lifecycle 배너 (3.1.4) */}
        {item.stateManagement && (
          <div style={{
            background: "rgba(217,119,6,0.05)",
            border: `${px(0.667)}px dashed rgba(217,119,6,0.35)`,
            borderRadius: rp(8),
            padding: `${rp(10)}px ${rp(12)}px`,
            display: "flex", flexDirection: "column", gap: rp(5),
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: rp(6) }}>
              <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#d97706", flexShrink: 0 }} />
              <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#d97706", letterSpacing: "0.8px", textTransform: "uppercase" }}>
                Lifecycle — 조건부 자동 라우팅
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#92400e", lineHeight: 1.65 }}>
              저장 시 위험도를 즉시 평가하여 다음 프로세스 단계를 자동으로 결정합니다. <strong>CAB 결재</strong> 또는 <strong>작업 직행</strong> 중 하나로 분기됩니다.
            </p>
          </div>
        )}
      </div>

      {/* 넘기기 네비게이션 */}
      <div style={{
        flexShrink: 0,
        borderTop: `${px(0.667)}px solid #e8e8e8`,
        background: "#fafafa",
        padding: `${rp(10)}px ${rp(12)}px`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <button
          onClick={() => canPrev && onSelect(selected - 1)}
          style={{
            padding: `${rp(6)}px ${rp(14)}px`,
            background: canPrev ? "rgba(124,58,237,0.07)" : "transparent",
            border: `${px(0.667)}px solid ${canPrev ? "rgba(124,58,237,0.2)" : "#e5e7eb"}`,
            borderRadius: rp(20), cursor: canPrev ? "pointer" : "default",
            opacity: canPrev ? 1 : 0.35, fontFamily: FN, fontSize: rp(10.5),
            color: canPrev ? "#7c3aed" : "#9ca3af", transition: "all 0.15s", boxShadow: "none",
          }}
        >← 이전</button>

        <div style={{ display: "flex", gap: rp(5) }}>
          {L3_ITEMS.map((_, i) => (
            <div key={i} onClick={() => onSelect(i)} style={{
              width: rp(6), height: rp(6), borderRadius: "50%",
              background: i === selected ? "#7c3aed" : "#d1d5db",
              cursor: "pointer", transition: "background 0.15s",
            }} />
          ))}
        </div>

        <button
          onClick={() => canNext && onSelect(selected + 1)}
          style={{
            padding: `${rp(6)}px ${rp(14)}px`,
            background: canNext ? "rgba(124,58,237,0.07)" : "transparent",
            border: `${px(0.667)}px solid ${canNext ? "rgba(124,58,237,0.2)" : "#e5e7eb"}`,
            borderRadius: rp(20), cursor: canNext ? "pointer" : "default",
            opacity: canNext ? 1 : 0.35, fontFamily: FN, fontSize: rp(10.5),
            color: canNext ? "#7c3aed" : "#9ca3af", transition: "all 0.15s", boxShadow: "none",
          }}
        >다음 →</button>
      </div>
    </div>
  );
}

// ─── MAIN SLIDE ───────────────────────────────────────────────────────────────

export default function Process31Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#7c3aed" }}>3. 변경 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#7c3aed" }}>3.1 변경 계획 수립</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 시스템 변경 리스크 사전 평가 및 필수 롤백(Roll-back) 안전망 구축</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          담당자 (운영/개발 실무자) 수행 — 영향도·긴급도 독립 평가 후 위험도에 따라 CAB 결재 또는 작업 직행으로 자동 분기됩니다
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