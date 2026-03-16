// Process22Slide.tsx
// "2.2 티켓 접수 및 분류" — Level 2 슬라이드
// 플로우: 시작 → 2.2.1 → [성공?] ─성공→ 2.2.3 직행
//                                 └─실패→ 2.2.2 → 2.2.3 → 종료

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

interface L3Item {
  num: string;
  title: string;
  description: string;
  actions: string[];
  note?: string;
}

const L3_ITEMS: L3Item[] = [
  {
    num: "2.2.1",
    title: "키워드 기반 1차 분류 (1-Layer)",
    description:
      "토큰 비용과 처리 시간을 최소화하기 위해, 명확한 단어가 포함된 요청을 가장 먼저 필터링하는 기초 분류 단계입니다.",
    actions: [
      "요청 제목 및 본문 텍스트에 대해 정규표현식 기반의 단순 키워드 매칭 수행.",
      "사전 정의된 명확한 키워드(예: \"비밀번호\", \"권한 신청\")와 일치할 경우, 외부 API 호출 없이 즉시 해당 '요청 유형'으로 할당.",
    ],
  },
  {
    num: "2.2.2",
    title: "LLM 기반 2차 추론 및 Fallback (2-Layer)",
    description:
      "1차 키워드 매칭으로 걸러지지 않은 복합적인 문장 형태의 요청에 대해, 외부 AI를 활용하여 맥락을 분석하고 유형을 도출하는 심화 기능입니다.",
    actions: [
      "미분류된 텍스트를 사전 정의된 시스템 프롬프트와 함께 외부 LLM API(GPT, Claude 등)로 전송하여 요청 유형 추론 및 반환.",
      "AI 추론에 실패하거나 API 타임아웃 발생 시, 시스템 프로세스 중단을 방지하기 위해 '기타/미분류' 상태로 자동 할당(Fallback) 처리.",
    ],
  },
  {
    num: "2.2.3",
    title: "담당자 매핑 및 추천 데이터 생성",
    description:
      "앞선 1, 2단계에서 도출된 '요청 유형'을 바탕으로, 실제 업무를 수행할 최적의 담당자(또는 부서)를 시스템이 계산하는 핵심 매핑 기능입니다.",
    actions: [
      "도출된 '요청 유형' 메타데이터를 기반으로 DB를 조회하여, 해당 유형에 사전 매핑된 '기본 담당 그룹 및 담당자' 정보 추출.",
      "최종 병합된 [요청 유형 + 추천 담당자] 데이터를 JSON 형태로 반환하여, 다음 단계(2.3) 관리자 화면의 'AI 추천 위젯'에 표출되도록 세팅.",
    ],
    note: "결과값을 2.3 프로세스로 전달",
  },
];

// ─── LeftPanel ────────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="시스템 (System)"
      screen="백그라운드 프로세스 (담당자 배정 화면 AI 추천 위젯)"
      description="접수된 요청을 2-Layer(키워드 매칭 → LLM 추론) 방식으로 분석하여 최적의 요청 유형을 판별하고, 담당자 추천 데이터를 백그라운드에서 자동 생성합니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CenterPanel 서브 컴포넌트 ────────────────────────────────────────────────

function StraightArrow({ h = 14 }: { h?: number }) {
  return (
    <div style={{ height: cp(h), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={cp(h)} viewBox={`0 0 12 ${h}`} fill="none">
        <line x1="6" y1="0" x2="6" y2={h - 6} stroke="#9ca3af" strokeWidth="2.5" />
        <path d={`M2 ${h - 10}L6 ${h - 1}L10 ${h - 10}`} fill="#9ca3af" />
      </svg>
    </div>
  );
}

function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: "#226bef",
      padding: `${cp(10)}px ${cp(26)}px`,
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
      padding: `${cp(10)}px ${cp(26)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
      minWidth: cp(160),
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "white", whiteSpace: "nowrap" }}>{label}</p>
    </div>
  );
}

function BackendNode({ item, active, onClick }: { item: L3Item; active: boolean; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? "#efefef" : "#f5f5f5",
        border: `${cp(1.5)}px solid ${active ? "#226bef" : "#888"}`,
        padding: `${cp(10)}px ${cp(20)}px`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
        cursor: "pointer",
        minWidth: cp(190),
        boxShadow: active
          ? `0 0 0 ${cp(3)}px rgba(34,107,239,0.12)`
          : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
        transition: "all 0.18s ease",
      }}
    >
      <p style={{
        fontFamily: FN, fontSize: cp(12), fontWeight: 700,
        color: active ? "#226bef" : "#111",
        textAlign: "center", transition: "color 0.18s",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(6), alignItems: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: "#9ca3af" }}>{item.num}</span>
        <span style={{
          fontFamily: FN, fontSize: cp(8.5),
          color: "#d97706", background: "rgba(217,119,6,0.1)",
          padding: `${cp(1)}px ${cp(6)}px`, borderRadius: cp(20),
        }}>백엔드</span>
      </div>
    </div>
  );
}

// 다이아몬드 결정 노드
function DiamondNode({ label }: { label: string }) {
  const size = cp(36);
  return (
    <div style={{
      position: "relative",
      width: cp(110), height: cp(60),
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
        lineHeight: 1.35, whiteSpace: "pre-line",
      }}>{label}</p>
    </div>
  );
}

// 분기 레이블
function BranchLabel({ label, success }: { label: string; success: boolean }) {
  const color  = success ? "#16a34a" : "#dc2626";
  const bg     = success ? "rgba(22,163,74,0.08)"  : "rgba(220,38,38,0.07)";
  const border = success ? "rgba(22,163,74,0.3)"   : "rgba(220,38,38,0.25)";
  return (
    <div style={{
      background: bg, border: `${cp(1)}px solid ${border}`,
      borderRadius: cp(20), padding: `${cp(2)}px ${cp(10)}px`,
    }}>
      <span style={{ fontFamily: FN, fontSize: cp(9), color, fontWeight: 700 }}>{label}</span>
    </div>
  );
}

// 자동 전이 배지
function AutoTransition({ label }: { label: string }) {
  return (
    <>
      <div style={{ height: cp(6) }} />
      <div style={{
        background: "rgba(34,107,239,0.05)",
        border: `${cp(1)}px dashed rgba(34,107,239,0.3)`,
        borderRadius: cp(20), padding: `${cp(5)}px ${cp(14)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        <div style={{
          width: cp(5), height: cp(5), borderRadius: "50%",
          background: "#226bef", flexShrink: 0,
          boxShadow: `0 0 0 ${cp(2)}px rgba(34,107,239,0.2)`,
        }} />
        <p style={{ fontFamily: FN, fontSize: cp(9.5), color: "#226bef", whiteSpace: "nowrap" }}>{label}</p>
      </div>
    </>
  );
}

// ─── 분기 플로우 레이아웃 ──────────────────────────────────────────────────────
//
//  [시작]
//    ↓
//  [2.2.1]
//    ↓
//  <성공?>
//  ↙ 실패       성공 ↘
// [2.2.2]          |  (직행)
//    ↘              ↙
//         [2.2.3]
//            ↓
//          [종료]

const BRANCH_TOTAL_W = 400; // 분기 섹션 전체 너비(px 기준, Figma)

// 곡선 병합 SVG: 두 지점에서 중앙으로 수렴
function ForkConnector({
  totalW, leftNodeW, rightIsEmpty,
}: {
  totalW: number;
  leftNodeW: number;
  rightIsEmpty?: boolean;
}) {
  const W = cp(totalW);
  const H = cp(22);
  const mid = W / 2;
  const left  = cp(leftNodeW / 2);         // 왼쪽 노드 중심
  const right = W - cp(leftNodeW / 2);    // 오른쪽 직행 선 중심

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      {/* 왼쪽 분기 (실패 경로) */}
      <path
        d={`M ${left} 0 C ${left} ${H * 0.7} ${mid} ${H * 0.8} ${mid} ${H}`}
        stroke="#9ca3af" strokeWidth="2" fill="none"
      />
      {/* 오른쪽 직행 (성공 경로) */}
      <path
        d={`M ${right} 0 C ${right} ${H * 0.7} ${mid} ${H * 0.8} ${mid} ${H}`}
        stroke="#9ca3af" strokeWidth="2" fill="none"
      />
      {/* 화살표 */}
      <path d={`M ${mid - 5} ${H - 9} L ${mid} ${H} L ${mid + 5} ${H - 9}`} fill="#9ca3af" />
    </svg>
  );
}

// 다이아몬드에서 좌우로 퍼지는 포크 SVG
function SplitConnector({ totalW, h }: { totalW: number; h: number }) {
  const W = cp(totalW);
  const H = cp(h);
  const mid = W / 2;
  const left  = cp(totalW * 0.25);
  const right = cp(totalW * 0.75);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" style={{ display: "block" }}>
      {/* 중앙 → 왼쪽 (실패) */}
      <path
        d={`M ${mid} 0 C ${mid} ${H * 0.4} ${left} ${H * 0.6} ${left} ${H}`}
        stroke="#9ca3af" strokeWidth="2" fill="none"
      />
      <path d={`M ${left - 5} ${H - 9} L ${left} ${H} L ${left + 5} ${H - 9}`} fill="#9ca3af" />
      {/* 중앙 → 오른쪽 (성공) */}
      <path
        d={`M ${mid} 0 C ${mid} ${H * 0.4} ${right} ${H * 0.6} ${right} ${H}`}
        stroke="#16a34a" strokeWidth="2" strokeDasharray="5 3" fill="none"
      />
      <path d={`M ${right - 5} ${H - 9} L ${right} ${H} L ${right + 5} ${H - 9}`} fill="#16a34a" />
    </svg>
  );
}

// ─── CenterPanel ─────────────────────────────────────────────────────────────

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const TW = BRANCH_TOTAL_W; // 분기 섹션 전체 너비
  const NW = 200;            // 각 노드 너비

  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${cp(10)}px ${cp(16)}px`,
    }}>
      {/* 상단 레이블 */}
      <div style={{ marginBottom: cp(8), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{
          fontFamily: FM, fontSize: cp(9.5), color: "#226bef",
          background: "rgba(34,107,239,0.1)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>2.2 티켓 접수 및 분류</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="2.1에서 유입" sub="SR 접수 완료 → 자동 전이" />
        <StraightArrow />

        {/* ② 2.2.1 */}
        <BackendNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <StraightArrow h={12} />

        {/* ③ 결정 다이아몬드 */}
        <DiamondNode label={"키워드\n분류 성공?"} />

        {/* ④ 분기 포크 SVG */}
        <SplitConnector totalW={TW} h={22} />

        {/* ⑤ 분기 행 */}
        <div style={{ display: "flex", width: cp(TW), alignItems: "flex-start" }}>

          {/* 왼쪽: 실패 → 2.2.2 */}
          <div style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
            borderRight: `${cp(1)}px dashed #e9e9e9`,
            paddingTop: cp(2), gap: cp(0),
          }}>
            <BranchLabel label="✗ 분류 실패" success={false} />
            <StraightArrow h={16} />
            <BackendNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
            <div style={{
              marginTop: cp(4),
              background: "rgba(220,38,38,0.05)",
              border: `${cp(1)}px dashed rgba(220,38,38,0.3)`,
              borderRadius: cp(20), padding: `${cp(2)}px ${cp(10)}px`,
            }}>
              <span style={{ fontFamily: FM, fontSize: cp(8.5), color: "#dc2626" }}>Fallback → 기타/미분류</span>
            </div>
          </div>

          {/* 오른쪽: 성공 → 직행 */}
          <div style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
            paddingTop: cp(2), gap: cp(0),
          }}>
            <BranchLabel label="✓ 분류 성공" success={true} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: cp(4), paddingTop: cp(6) }}>
              <svg width={cp(2)} height={cp(36)} viewBox={`0 0 2 36`} fill="none">
                <line x1="1" y1="0" x2="1" y2="36" stroke="#16a34a" strokeWidth="2" strokeDasharray="5 3" />
              </svg>
              <div style={{
                background: "rgba(22,163,74,0.08)",
                border: `${cp(1)}px solid rgba(22,163,74,0.3)`,
                borderRadius: cp(8), padding: `${cp(3)}px ${cp(8)}px`,
              }}>
                <span style={{ fontFamily: FM, fontSize: cp(8.5), color: "#15803d", whiteSpace: "nowrap" }}>2.2.2 생략 · 직행</span>
              </div>
            </div>
          </div>
        </div>

        {/* ⑥ 병합 커넥터 */}
        <ForkConnector totalW={TW} leftNodeW={NW} />

        {/* ⑦ 2.2.3 */}
        <BackendNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <StraightArrow />

        {/* ⑧ 종료 */}
        <FlowEnd label="분류 완료" />
        <AutoTransition label="결과값을 2.3 프로세스로 전달" />
      </div>
    </div>
  );
}

// ─── RightDetailPanel ─────────────────────────────────────────────────────────

function RightDetailPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const item = L3_ITEMS[selected];
  const canPrev = selected > 0;
  const canNext = selected < L3_ITEMS.length - 1;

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
              flex: "0 0 auto", minWidth: rp(72),
              padding: `${rp(7)}px ${rp(10)}px`,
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
              maxWidth: rp(100),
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
            color: "#d97706", background: "rgba(217,119,6,0.1)",
            padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20),
          }}>백엔드</span>
          {selected === 0 && (
            <span style={{ fontFamily: FM, fontSize: rp(9), color: "#2563eb", background: "rgba(37,99,235,0.08)", padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20) }}>1-Layer</span>
          )}
          {selected === 1 && (
            <span style={{ fontFamily: FM, fontSize: rp(9), color: "#7c3aed", background: "rgba(124,58,237,0.08)", padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20) }}>2-Layer</span>
          )}
        </div>

        {/* 제목 */}
        <div style={{ borderBottom: "2px solid #111", paddingBottom: rp(7) }}>
          <p style={{ fontFamily: FN, fontSize: rp(13), fontWeight: 700, color: "#0a0a0a", lineHeight: 1.35 }}>
            {item.title}
          </p>
        </div>

        {/* 분기 흐름 안내 카드 (2.2.1 / 2.2.2) */}
        {selected === 0 && (
          <div style={{
            background: "rgba(22,163,74,0.05)",
            border: `${px(0.667)}px solid rgba(22,163,74,0.25)`,
            borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`,
            display: "flex", alignItems: "flex-start", gap: rp(8),
          }}>
            <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#16a34a", flexShrink: 0, marginTop: rp(3) }} />
            <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#15803d", lineHeight: 1.65 }}>
              <strong>성공</strong> → 2.2.2 생략, 즉시 2.2.3으로 직행 (API 비용 절감)<br />
              <strong>실패</strong> → 2.2.2 LLM 추론 단계로 이동
            </p>
          </div>
        )}
        {selected === 1 && (
          <div style={{
            background: "rgba(220,38,38,0.04)",
            border: `${px(0.667)}px dashed rgba(220,38,38,0.25)`,
            borderRadius: rp(8), padding: `${rp(8)}px ${rp(10)}px`,
            display: "flex", alignItems: "flex-start", gap: rp(8),
          }}>
            <div style={{ width: rp(4), height: rp(4), borderRadius: "50%", background: "#dc2626", flexShrink: 0, marginTop: rp(3) }} />
            <p style={{ fontFamily: FN, fontSize: rp(9.5), color: "#991b1b", lineHeight: 1.65 }}>
              AI 추론 실패·타임아웃 시 → <strong>Fallback</strong>: '기타/미분류'로 자동 할당하여 프로세스 중단 방지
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
                borderLeft: `${rp(3)}px solid #f59e0b`,
                borderRadius: `0 ${rp(6)}px ${rp(6)}px 0`,
                padding: `${rp(9)}px ${rp(11)}px`,
                display: "flex", gap: rp(9), alignItems: "flex-start",
              }}>
                <span style={{ fontFamily: FM, fontSize: rp(9.5), color: "#d97706", flexShrink: 0, marginTop: rp(1), fontWeight: 700 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p style={{ fontFamily: FN, fontSize: rp(10.5), color: "#374151", lineHeight: 1.7 }}>{action}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 자동 전달 안내 (2.2.3) */}
        {item.note && (
          <div style={{
            background: "rgba(34,107,239,0.04)",
            border: `${px(0.667)}px dashed rgba(34,107,239,0.25)`,
            borderRadius: rp(8), padding: `${rp(9)}px ${rp(12)}px`,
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

export default function Process22Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>2.2 티켓 접수 및 분류</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 경량화된 2-Layer AI 알고리즘을 활용한 백그라운드 자동 분류 및 담당자 추천</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          키워드 매칭 → LLM 추론 2-Layer 분류 후 담당자 추천 데이터를 백그라운드에서 자동 생성하는 시스템 프로세스입니다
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