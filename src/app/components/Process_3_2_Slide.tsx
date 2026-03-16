// Process_3_2_Slide.tsx
// "3.2. 티켓 접수 및 분류" — 그룹 3 · C타입 혼합 (직렬 + Bypass 분기)
// 흐름: 시작 → 3.2.1(키워드 1차 분류) → [성공: Bypass→3.2.3 / 실패: 3.2.2→3.2.3]
//         → 3.2.3(담당자 매핑) → 3.2.4(관리자 목록 표출) → 종료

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

// ★ 그룹 3 ACCENT — #10b981 (에메랄드 그린)
const ACCENT = "#10b981";

// ★ 범례 색상 상수 (PROCESS_RULES.md §18)
const C_START     = "#226bef";  // 시작 노드 bg
const C_END       = "#111";     // 종료 노드 bg
const C_ARROW     = "#374151";  // 액션 흐름 (실선)
const C_DATA      = "#9ca3af";  // 데이터 흐름 (점선)
const C_BORDER    = "#555";     // 비활성 노드 테두리
const C_LIFECYCLE = "#d97706";  // Backend/Lifecycle 주황

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    // ── 노드 1: 키워드 1차 분류 (backend · 분기점) ───────────────────────────
    num: "3.2.1",
    title: "키워드 1차 분류",
    description:
      "토큰 비용과 처리 시간을 최소화하기 위해, 명확한 단어가 포함된 요청을 가장 먼저 필터링하는 기초 분류 단계입니다.",
    actions: [
      "요청 제목 및 본문에 대해 정규표현식 기반의 단순 키워드 매칭 수행.",
      "사전 정의된 핵심 키워드(예: '비밀번호', '권한')와 일치 시 즉시 유형 할당 및 2차 추론 생략(Bypass).",
    ],
    typeLabel: "백엔드",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Backend",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
  },
  {
    // ── 노드 2: LLM 2차 추론 (backend · 실패 경로) ───────────────────────────
    num: "3.2.2",
    title: "LLM 2차 추론",
    description:
      "1차 키워드 매칭에 실패한 복잡한 요청의 문맥을 파악하기 위해, 외부 LLM API를 활용하여 심층적으로 카테고리를 추론합니다.",
    actions: [
      "경량화된 LLM 프롬프트를 통해 티켓 본문의 의도를 분석하고 최적의 요청 유형 도출.",
      "LLM 추론마저 실패하거나 오류 발생 시, 시스템 기본값인 '기타/미분류'로 Fallback 처리하여 흐름 중단 방지.",
    ],
    typeLabel: "백엔드",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Backend",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
  },
  {
    // ── 노드 3: 담당자 매핑 및 추천 (backend · 합류점) ───────────────────────
    num: "3.2.3",
    title: "담당자 매핑 및 추천",
    description:
      "앞선 단계에서 도출된 '요청 유형'을 바탕으로, 해당 카테고리를 전담하는 부서나 실무자 풀(Pool)을 검색하여 추천 데이터를 생성합니다.",
    actions: [
      "분류된 카테고리 값과 시스템 DB의 조직/권한 테이블 대조.",
      "다음 단계(3.3) 관리자 화면의 '추천 위젯'에 띄워줄 담당자 후보군 리스트 자동 생성.",
    ],
    typeLabel: "백엔드",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Backend",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
  },
  {
    // ── 노드 4: 관리자 목록 표출 (mixed · UI Update) ─────────────────────────
    num: "3.2.4",
    title: "관리자 목록 표출",
    description:
      "내부 분류와 추천 데이터 생성을 마친 티켓을 관리자 포털의 '미배정 요청 목록'에 즉시 노출하여 관리자의 인지를 돕는 최종 단계입니다.",
    actions: [
      "티켓의 상태를 '신규 접수(미배정)'로 확정하고 관리자 대시보드의 실시간 목록에 업데이트.",
      "목록에서 해당 티켓 클릭 시, 3.2.3에서 생성된 추천 데이터가 화면 우측 위젯에 즉시 렌더링되도록 준비.",
    ],
    typeLabel: "화면 + 백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
    tag: "UI Update",
    tagColor: "#0d9488",
    tagBg: "rgba(13,148,136,0.1)",
    stateManagement: true,
    stateLabel: "분류 완료 (Ready for Assignment)",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="시스템 (백그라운드 처리)"
      version="v1.0 - 2026.03.04"
      screen="관리자 포털 / 미배정 티켓 목록 화면"
      description="사용자가 등록한 서비스 요청을 시스템이 넘겨받아 1차 키워드 매칭과 2차 LLM 추론을 거쳐 최적의 카테고리와 담당자 추천 데이터를 생성합니다. 이후 최종 분류된 티켓을 관리자 화면의 목록에 신규 건으로 업데이트합니다."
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
        maxWidth: cp(360),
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
 * 플로우 노드 (범례 §18 완전 준수)
 *
 * 비활성:
 *   Backend / Lifecycle tag → bg #f0f0f0, border dashed #555
 *   screen / mixed (그 외)  → bg #fff,    border solid  #555
 *
 * 활성:
 *   Backend / Lifecycle     → C_LIFECYCLE(#d97706)
 *   screen / mixed          → ACCENT(#10b981)
 */
function FlowNode({
  item, active, onClick, compact = false,
}: {
  item: RpItem; active: boolean; onClick: () => void; compact?: boolean;
}) {
  const isSpecial    = item.tag === "Backend" || item.tag === "Lifecycle";
  const isMixed      = item.typeLabel?.includes("+");

  const inactiveBg   = isSpecial ? "#f0f0f0" : "#fff";
  const borderStyle  = isSpecial ? "dashed"  : "solid";
  const activeBorder = isSpecial ? C_LIFECYCLE : ACCENT;
  const activeBg     = isSpecial ? "rgba(217,119,6,0.08)"  : "rgba(16,185,129,0.07)";
  const activeGlow   = isSpecial ? "rgba(217,119,6,0.12)"  : "rgba(16,185,129,0.12)";

  const nodeW = compact ? cp(132) : cp(178);

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? activeBg : inactiveBg,
        border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`,
        padding: `${cp(9)}px ${compact ? cp(12) : cp(18)}px`,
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
        fontFamily: FN, fontSize: cp(compact ? 10 : 11), fontWeight: 700,
        color: active ? activeBorder : "#111",
        textAlign: "center", lineHeight: 1.3, transition: "color 0.18s",
        whiteSpace: "nowrap",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(4), alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), color: C_DATA }}>{item.num}</span>
        {item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7.5),
            color: item.tagColor ?? C_LIFECYCLE,
            background: item.tagBg ?? "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            {item.tag}
          </span>
        )}
        {isMixed && !item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7.5), color: ACCENT,
            background: "rgba(16,185,129,0.1)",
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            화면+백엔드
          </span>
        )}
      </div>
    </div>
  );
}

// ─── Bypass 분기 섹션 ─────────────────────────────────────────────────────────
// 구조: 3.2.1 → [실패→3.2.2 | 성공→Bypass] → 합류 → 3.2.3

function BypassSection({
  selected, onSelect,
}: { selected: number; onSelect: (i: number) => void }) {
  // ── 치수 계산 ──────────────────────────────────────────────────────────────
  const NW_c  = cp(132);            // compact 노드 너비 (3.2.2)
  const BGAP  = cp(22);             // 두 열 간격
  const BW    = NW_c * 2 + BGAP;   // 분기 섹션 전체 너비
  const BCX   = Math.round(BW / 2);
  const LC    = Math.round(NW_c / 2);
  const RC    = NW_c + BGAP + Math.round(NW_c / 2);

  // Fork SVG: 3.2.1 하단 → 두 가지 화살표 시작점
  const FH = cp(42);
  const FY = cp(18);  // 수평 분기 바 y

  // Merge SVG: 두 가지 → 3.2.3 상단
  const MH = cp(42);
  const MY = cp(22);  // 수평 합류 바 y

  // Branch 레이블 스타일 공통
  const labelBase: React.CSSProperties = {
    fontFamily: FM,
    fontSize: cp(7.5),
    padding: `${cp(1)}px ${cp(7)}px`,
    borderRadius: cp(20),
    whiteSpace: "nowrap",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: BW }}>

      {/* ── Fork SVG ─────────────────────────────────────────────────────── */}
      <svg width={BW} height={FH} viewBox={`0 0 ${BW} ${FH}`} fill="none" style={{ display: "block" }}>
        {/* 중심 수직선 → 수평 분기 바 */}
        <line x1={BCX} y1={0} x2={BCX} y2={FY}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1={LC} y1={FY} x2={RC} y2={FY}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        {/* 왼쪽 (실패) 화살표 */}
        <line x1={LC} y1={FY} x2={LC} y2={FH}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        <path d={`M${LC - 3.5} ${FH - 8} L${LC} ${FH} L${LC + 3.5} ${FH - 8}`} fill={C_DATA} />
        {/* 오른쪽 (성공/Bypass) 화살표 */}
        <line x1={RC} y1={FY} x2={RC} y2={FH}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        <path d={`M${RC - 3.5} ${FH - 8} L${RC} ${FH} L${RC + 3.5} ${FH - 8}`} fill={C_DATA} />
      </svg>

      {/* ── 두 열: 실패(3.2.2) | 성공(Bypass) ───────────────────────────── */}
      <div style={{ display: "flex", gap: BGAP, alignItems: "stretch", width: BW }}>

        {/* 왼쪽: 실패 → 3.2.2 */}
        <div style={{ width: NW_c, display: "flex", flexDirection: "column", alignItems: "center", gap: cp(5) }}>
          <span style={{ ...labelBase, color: C_DATA, background: "rgba(156,163,175,0.12)" }}>
            실패 (1차)
          </span>
          <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} compact />
        </div>

        {/* 오른쪽: 성공 → Bypass (노드 없음, 점선만) */}
        <div style={{
          width: NW_c,
          display: "flex", flexDirection: "column", alignItems: "center", gap: cp(5),
        }}>
          <span style={{ ...labelBase, color: "#0d9488", background: "rgba(13,148,136,0.1)" }}>
            성공 (Bypass)
          </span>
          {/* 점선 수직 통과선 */}
          <div style={{
            flex: 1,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{
              width: 0,
              height: "100%",
              borderLeft: `${cp(1.8)}px dashed ${C_DATA}`,
            }} />
          </div>
        </div>
      </div>

      {/* ── Merge SVG ────────────────────────────────────────────────────── */}
      <svg width={BW} height={MH} viewBox={`0 0 ${BW} ${MH}`} fill="none" style={{ display: "block" }}>
        {/* 왼쪽·오른쪽 수직 상승 */}
        <line x1={LC} y1={0} x2={LC} y2={MY}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1={RC} y1={0} x2={RC} y2={MY}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        {/* 수평 합류 바 */}
        <line x1={LC} y1={MY} x2={RC} y2={MY}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        {/* 중심 수직선 + 화살표 */}
        <line x1={BCX} y1={MY} x2={BCX} y2={MH}
          stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3" />
        <path d={`M${BCX - 3.5} ${MH - 8} L${BCX} ${MH} L${BCX + 3.5} ${MH - 8}`} fill={C_DATA} />
      </svg>

      {/* 합류 안내 레이블 */}
      <div style={{
        marginBottom: cp(6),
        display: "flex", alignItems: "center", gap: cp(5),
      }}>
        <div style={{ width: cp(14), height: cp(1.5), background: "rgba(156,163,175,0.4)", borderRadius: 1 }} />
        <span style={{ fontFamily: FN, fontSize: cp(8), color: "#9ca3af", letterSpacing: "0.02em" }}>
          분류 결과와 무관하게 합류 — 3.2.3 담당자 매핑
        </span>
        <div style={{ width: cp(14), height: cp(1.5), background: "rgba(156,163,175,0.4)", borderRadius: 1 }} />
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
          background: "rgba(16,185,129,0.09)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>3.2 티켓 접수 및 분류</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="프로세스 시작" sub="3.2 티켓 접수 및 분류" />
        <ArrowDown />

        {/* ② 3.2.1 키워드 1차 분류 (분기점) */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />

        {/* ③ Bypass 분기 섹션: 실패→3.2.2 / 성공→직통 */}
        <BypassSection selected={selected} onSelect={onSelect} />

        {/* ④ 3.2.3 담당자 매핑 및 추천 (합류점) */}
        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown />

        {/* ⑤ 3.2.4 관리자 목록 표출 (mixed + UI Update) */}
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />

        {/* ⑥ 종료 */}
        <FlowEnd label="분류 완료 및 목록 표출" />
        <FlowAutoTransition label="이후 관리자가 개입하여 최종 배정하는 3.3 담당자 배정 프로세스로 이동" />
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

export default function Process_3_2_Slide() {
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
          3. 인시던트/SR 관리
        </span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>
          3.2 티켓 접수 및 분류
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — AI 기반 티켓 자동 분류
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          경량화된 2-Layer AI(키워드+LLM) 알고리즘으로 요청 유형을 판별하고, 분류가 완료된 티켓을 관리자 대시보드에 즉시 표출하는 프로세스입니다.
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
