// Process23Slide.tsx
// "2.3 담당자 배정" — Level 2 슬라이드
// 플로우: 시작(2.2 유입) → 2.3.1 → 2.3.2 → [적합?] → 2.3.3(원클릭|수동) → 2.3.4 → 종료 → 3.1 전이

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

type L3Type = "screen" | "backend" | "lifecycle";

interface L3Item {
  num: string;
  title: string;
  type: L3Type;
  description: string;
  actions: string[];
  tag?: string;
  stateManagement?: boolean;
  note?: string;
  branchInfo?: { ok: string; fail: string };
}

const L3_ITEMS: L3Item[] = [
  {
    num: "2.3.1",
    title: "신규 티켓 상세 조회 및 추천 위젯 로드",
    type: "screen",
    description:
      "관리자가 접수된 신규 티켓을 확인하기 위해 상세 화면에 진입하면, 백그라운드에서 분석된 AI 추천 데이터가 화면에 즉시 로드되는 기능입니다.",
    actions: [
      "대시보드 또는 미배정 티켓 목록에서 신규 건을 클릭하여 티켓의 상세 내용 조회.",
      "상세 화면 진입과 동시에 화면 한편에 2.2에서 생성된 'AI 담당자 추천 위젯(요청 유형 및 담당 그룹)' 자동 로드.",
    ],
  },
  {
    num: "2.3.2",
    title: "AI 추천 담당자 검토",
    type: "screen",
    description:
      "표출된 추천 담당자가 현재 해당 업무를 배정받기에 적합한지 관리자가 육안으로 확인하고 판단하는 단계입니다.",
    actions: [
      "위젯에 표출된 시스템 매핑 '요청 유형'과 '추천 담당자(또는 담당 그룹)' 정보 확인.",
      "추천된 담당자의 현재 업무 부하(처리 중인 건수 등) 현황을 화면에서 함께 확인하여 배정의 적합성 최종 판단.",
    ],
    branchInfo: {
      ok: "적합 → 원클릭 지정",
      fail: "부적합/미분류 → 수동 보정",
    },
  },
  {
    num: "2.3.3",
    title: "최종 담당자 선택 및 수동 보정 (Fallback)",
    type: "screen",
    description:
      "검토 결과를 바탕으로 최종 담당자를 지정하거나, 추천이 부적합할 경우 직접 다른 담당자를 검색하여 매핑하는 예외 처리 기능입니다.",
    actions: [
      "추천이 적합한 경우: 위젯에 표시된 추천 담당자를 클릭하여 담당자 지정 필드에 '원클릭(One-click)'으로 매핑.",
      "추천이 부적합하거나 미분류 건인 경우: 관리자가 직접 담당자 목록이나 조직도를 검색하여 가장 적합한 실무자를 수동으로 지정(Fallback 대응).",
    ],
  },
  {
    num: "2.3.4",
    title: "상태 업데이트 및 할당 알림 발송",
    type: "lifecycle",
    tag: "Lifecycle",
    stateManagement: true,
    description:
      "담당자 배정이 완료됨과 동시에 티켓의 생애 주기를 다음 단계로 넘기고, 관련자에게 즉시 알림을 발송하는 기능입니다.",
    actions: [
      "최종 담당자가 지정 및 저장되면 티켓의 상태가 '접수됨'에서 '배정 완료(처리 대기/처리 중)'로 자동 업데이트되며 SLA 측정 시작.",
      "지정된 실무 담당자에게 신규 티켓 할당 사실을 모바일 푸시 또는 이메일 알림으로 즉시 발송.",
    ],
    note: "3.1 변경 계획 수립으로 자동 전이",
  },
];

// ─── 타입 헬퍼 ────────────────────────────────────────────────────────────────

function typeBadgeProps(type: L3Type) {
  if (type === "screen")    return { label: "화면 (프론트)", color: "#6b7280", bg: "rgba(107,114,128,0.08)", accent: "#226bef" };
  if (type === "backend")   return { label: "백엔드",        color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
  /* lifecycle */           return { label: "Lifecycle",     color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
}

// ─── LeftPanel ────────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="플랫폼 관리자 / 시스템 관리자"
      screen="접수 목록 화면 / 티켓 상세 및 담당자 배정 화면"
      description="2.2 단계에서 시스템이 자동 생성한 'AI 추천 데이터'를 활용하여, 관리자가 신속하게 타당성을 검토하고 최종 처리 담당자를 확정하여 업무를 할당합니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CenterPanel 서브 컴포넌트 ────────────────────────────────────────────────

function ArrowDown({ h = 12, dashed }: { h?: number; dashed?: boolean }) {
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

function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: "#111",
      padding: `${cp(9)}px ${cp(26)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
      minWidth: cp(160),
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "white", whiteSpace: "nowrap" }}>{label}</p>
    </div>
  );
}

function FlowAutoTransition({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
      <ArrowDown dashed />
      <div style={{
        background: "rgba(34,107,239,0.05)",
        border: `${cp(1)}px dashed rgba(34,107,239,0.3)`,
        borderRadius: cp(20),
        padding: `${cp(5)}px ${cp(14)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        <div style={{
          width: cp(5), height: cp(5), borderRadius: "50%",
          background: "#226bef", flexShrink: 0,
          boxShadow: `0 0 0 ${cp(2)}px rgba(34,107,239,0.2)`,
        }} />
        <p style={{ fontFamily: FN, fontSize: cp(9.5), color: "#226bef", whiteSpace: "nowrap" }}>{label}</p>
      </div>
    </div>
  );
}

function FlowNode({ item, active, onClick }: { item: L3Item; active: boolean; onClick: () => void }) {
  const isLifecycle = item.tag === "Lifecycle";
  const borderColor = active
    ? (isLifecycle ? "#d97706" : "#226bef")
    : (isLifecycle ? "#888" : "#555");
  const bg = active
    ? (isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(34,107,239,0.07)")
    : (isLifecycle ? "#f7f5f2" : "#fff");

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: bg,
        border: `${cp(1.5)}px ${isLifecycle ? "dashed" : "solid"} ${borderColor}`,
        padding: `${cp(9)}px ${cp(22)}px`,
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: cp(3),
        cursor: "pointer",
        minWidth: cp(210),
        boxShadow: active
          ? `0 0 0 ${cp(3)}px ${isLifecycle ? "rgba(217,119,6,0.12)" : "rgba(34,107,239,0.12)"}`
          : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
        transition: "all 0.18s ease",
      }}
    >
      <p style={{
        fontFamily: FN, fontSize: cp(12), fontWeight: 700,
        color: active ? (isLifecycle ? "#d97706" : "#226bef") : "#111",
        textAlign: "center", whiteSpace: "nowrap",
        transition: "color 0.18s",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(6), alignItems: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{item.num}</span>
        {item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(9),
            color: "#d97706", background: "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
          }}>
            {item.tag}
          </span>
        )}
        {!item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(9),
            color: "#6b7280", background: "rgba(107,114,128,0.08)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
          }}>
            화면
          </span>
        )}
      </div>
    </div>
  );
}

// 다이아몬드 결정 노드
function DiamondNode({ label }: { label: string }) {
  const size = cp(34);
  return (
    <div style={{
      position: "relative",
      width: cp(110), height: cp(48),
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        position: "absolute",
        width: size, height: size,
        background: "#fafafa",
        border: `${cp(1.5)}px solid #555`,
        transform: "rotate(45deg)",
      }} />
      <p style={{
        position: "relative", zIndex: 1,
        fontFamily: FN, fontSize: cp(9.5), fontWeight: 700,
        color: "#374151", textAlign: "center",
        lineHeight: 1.3, whiteSpace: "pre-line",
      }}>{label}</p>
    </div>
  );
}

// 다이아몬드에서 좌우로 퍼지는 포크 SVG
function SplitConnector({ totalW, h }: { totalW: number; h: number }) {
  const W = cp(totalW);
  const H = cp(h);
  const mid = W / 2;
  const left  = cp(totalW * 0.22);
  const right = cp(totalW * 0.78);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      {/* 중앙 → 왼쪽 (부적합/수동) */}
      <path d={`M ${mid} 0 C ${mid} ${H * 0.5} ${left} ${H * 0.7} ${left} ${H}`}
        stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 3" fill="none" />
      <path d={`M ${left - 5} ${H - 8} L ${left} ${H} L ${left + 5} ${H - 8}`} fill="#dc2626" />
      {/* 중앙 → 오른쪽 (적합/원클릭) */}
      <path d={`M ${mid} 0 C ${mid} ${H * 0.5} ${right} ${H * 0.7} ${right} ${H}`}
        stroke="#16a34a" strokeWidth="1.8" fill="none" />
      <path d={`M ${right - 5} ${H - 8} L ${right} ${H} L ${right + 5} ${H - 8}`} fill="#16a34a" />
    </svg>
  );
}

// 두 분기가 합쳐지는 병합 SVG
function MergeConnector({ totalW, h }: { totalW: number; h: number }) {
  const W = cp(totalW);
  const H = cp(h);
  const mid = W / 2;
  const left  = cp(totalW * 0.22);
  const right = cp(totalW * 0.78);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      <path d={`M ${left} 0 C ${left} ${H * 0.4} ${mid} ${H * 0.6} ${mid} ${H}`}
        stroke="#9ca3af" strokeWidth="1.8" fill="none" />
      <path d={`M ${right} 0 C ${right} ${H * 0.4} ${mid} ${H * 0.6} ${mid} ${H}`}
        stroke="#9ca3af" strokeWidth="1.8" fill="none" />
      <path d={`M ${mid - 5} ${H - 8} L ${mid} ${H} L ${mid + 5} ${H - 8}`} fill="#9ca3af" />
    </svg>
  );
}

// 분기 레이블 카드
function BranchCard({ label, sub, success }: { label: string; sub: string; success: boolean }) {
  const color  = success ? "#16a34a" : "#dc2626";
  const bg     = success ? "rgba(22,163,74,0.07)" : "rgba(220,38,38,0.05)";
  const border = success ? "rgba(22,163,74,0.3)"  : "rgba(220,38,38,0.25)";
  const bdStyle = success ? "solid" : "dashed";
  return (
    <div style={{
      background: bg, border: `${cp(1)}px ${bdStyle} ${border}`,
      borderRadius: cp(8), padding: `${cp(4)}px ${cp(10)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
    }}>
      <span style={{ fontFamily: FN, fontSize: cp(9.5), color, fontWeight: 700, whiteSpace: "nowrap" }}>{label}</span>
      <span style={{ fontFamily: FM, fontSize: cp(8.5), color: "#6b7280", whiteSpace: "nowrap" }}>{sub}</span>
    </div>
  );
}

// ─── CenterPanel ─────────────────────────────────────────────────────────────

const BRANCH_W = 370; // 분기 섹션 너비

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${cp(10)}px ${cp(16)}px`,
      overflowY: "auto",
    }}>
      {/* 상단 레이블 */}
      <div style={{ marginBottom: cp(8), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{
          fontFamily: FM, fontSize: cp(9.5), color: "#226bef",
          background: "rgba(34,107,239,0.1)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>2.3 담당자 배정</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* 시작 */}
        <FlowStart label="2.2에서 유입" sub="AI 분류 완료 → 자동 전이" />
        <ArrowDown />

        {/* 2.3.1 */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        {/* 2.3.2 */}
        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        {/* 결정 다이아몬드 */}
        <DiamondNode label={"추천 담당자\n적합 여부?"} />

        {/* 분기 포크 */}
        <SplitConnector totalW={BRANCH_W} h={18} />

        {/* 분기 레이블 행 */}
        <div style={{
          display: "flex", width: cp(BRANCH_W),
          justifyContent: "space-between",
          alignItems: "flex-start",
          paddingLeft: cp(4), paddingRight: cp(4),
        }}>
          <BranchCard label="✗ 부적합 / 미분류" sub="수동 보정 (Fallback)" success={false} />
          <BranchCard label="✓ 적합" sub="원클릭 지정" success={true} />
        </div>

        {/* 병합 커넥터 */}
        <MergeConnector totalW={BRANCH_W} h={18} />

        {/* 2.3.3 */}
        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown />

        {/* 2.3.4 Lifecycle */}
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />

        {/* 종료 */}
        <FlowEnd label="배정 완료" />

        {/* 자동 전이 */}
        <FlowAutoTransition label="3.1 변경 계획 수립으로 자동 전이" />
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
  const { label: typeLabel, color: typeColor, bg: typeBg, accent } = typeBadgeProps(item.type);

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
            <span style={{ fontFamily: FM, fontSize: rp(9.5), color: i === selected ? "#226bef" : "#9ca3af", fontWeight: i === selected ? 700 : 400 }}>
              {it.num}
            </span>
            <span style={{
              fontFamily: FN, fontSize: rp(8.5),
              color: i === selected ? "#374151" : "#c4c4c4",
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              maxWidth: rp(95),
            }}>
              {it.title}
            </span>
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
            background: "rgba(34,107,239,0.1)", color: "#226bef",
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

        {/* 2.3.2: 분기 안내 카드 */}
        {item.branchInfo && (
          <div style={{
            display: "flex", flexDirection: "column", gap: rp(5),
          }}>
            <p style={{ fontFamily: FN, fontSize: rp(9), fontWeight: 700, color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>
              분기 조건
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
              <div style={{
                background: "rgba(22,163,74,0.06)",
                border: `${px(0.667)}px solid rgba(22,163,74,0.25)`,
                borderRadius: rp(8), padding: `${rp(7)}px ${rp(10)}px`,
                display: "flex", alignItems: "center", gap: rp(8),
              }}>
                <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#16a34a", flexShrink: 0 }} />
                <p style={{ fontFamily: FN, fontSize: rp(10), color: "#15803d", lineHeight: 1.5 }}>
                  <strong>적합</strong> → {item.branchInfo.ok}
                </p>
              </div>
              <div style={{
                background: "rgba(220,38,38,0.04)",
                border: `${px(0.667)}px dashed rgba(220,38,38,0.25)`,
                borderRadius: rp(8), padding: `${rp(7)}px ${rp(10)}px`,
                display: "flex", alignItems: "center", gap: rp(8),
              }}>
                <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#dc2626", flexShrink: 0 }} />
                <p style={{ fontFamily: FN, fontSize: rp(10), color: "#991b1b", lineHeight: 1.5 }}>
                  <strong>부적합/미분류</strong> → {item.branchInfo.fail}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2.3.3: 양방향 처리 안내 */}
        {selected === 2 && (
          <div style={{
            background: "rgba(34,107,239,0.04)",
            border: `${px(0.667)}px solid rgba(34,107,239,0.15)`,
            borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`,
            display: "flex", alignItems: "flex-start", gap: rp(8),
          }}>
            <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#226bef", flexShrink: 0, marginTop: rp(3) }} />
            <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#1d4ed8", lineHeight: 1.65 }}>
              두 분기(원클릭 / 수동)가 모두 이 노드에서 처리됩니다.<br />
              결과적으로 동일하게 <strong>최종 담당자 지정 완료</strong> 상태로 수렴합니다.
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

        {/* Lifecycle 배너 (2.3.4) */}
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
                Lifecycle 전이 — SLA 측정 시작
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#92400e", lineHeight: 1.65 }}>
              담당자 저장 즉시 티켓 상태가 <strong>'배정 완료'</strong>로 전환되며, SLA 카운트가 시작됩니다. 담당자에게는 모바일 푸시 또는 이메일 알림이 즉시 발송됩니다.
            </p>
          </div>
        )}

        {/* 자동 전이 안내 */}
        {item.note && (
          <div style={{
            background: "rgba(34,107,239,0.04)",
            border: `${px(0.667)}px dashed rgba(34,107,239,0.25)`,
            borderRadius: rp(8),
            padding: `${rp(9)}px ${rp(12)}px`,
            display: "flex", alignItems: "center", gap: rp(8),
          }}>
            <div style={{
              width: rp(5), height: rp(5), borderRadius: "50%",
              background: "#226bef", flexShrink: 0,
              boxShadow: `0 0 0 ${rp(2)}px rgba(34,107,239,0.15)`,
            }} />
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#1d4ed8", lineHeight: 1.6 }}>{item.note}</p>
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
            background: canPrev ? "rgba(34,107,239,0.07)" : "transparent",
            border: `${px(0.667)}px solid ${canPrev ? "rgba(34,107,239,0.2)" : "#e5e7eb"}`,
            borderRadius: rp(20), cursor: canPrev ? "pointer" : "default",
            opacity: canPrev ? 1 : 0.35, fontFamily: FN, fontSize: rp(10.5),
            color: canPrev ? "#226bef" : "#9ca3af", transition: "all 0.15s", boxShadow: "none",
          }}
        >← 이전</button>

        <div style={{ display: "flex", gap: rp(5) }}>
          {L3_ITEMS.map((_, i) => (
            <div key={i} onClick={() => onSelect(i)} style={{
              width: rp(6), height: rp(6), borderRadius: "50%",
              background: i === selected ? "#226bef" : "#d1d5db",
              cursor: "pointer", transition: "background 0.15s",
            }} />
          ))}
        </div>

        <button
          onClick={() => canNext && onSelect(selected + 1)}
          style={{
            padding: `${rp(6)}px ${rp(14)}px`,
            background: canNext ? "rgba(34,107,239,0.07)" : "transparent",
            border: `${px(0.667)}px solid ${canNext ? "rgba(34,107,239,0.2)" : "#e5e7eb"}`,
            borderRadius: rp(20), cursor: canNext ? "pointer" : "default",
            opacity: canNext ? 1 : 0.35, fontFamily: FN, fontSize: rp(10.5),
            color: canNext ? "#226bef" : "#9ca3af", transition: "all 0.15s", boxShadow: "none",
          }}
        >다음 →</button>
      </div>
    </div>
  );
}

// ─── MAIN SLIDE ───────────────────────────────────────────────────────────────

export default function Process23Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>2. SR 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>2.3 담당자 배정</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— AI 추천 데이터를 활용한 신속한 담당자 확정 및 업무 할당</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          플랫폼 관리자 / 시스템 관리자 수행 — AI 추천 타당성 검토 후 최종 담당자를 확정하고 알림을 발송하는 프로세스입니다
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