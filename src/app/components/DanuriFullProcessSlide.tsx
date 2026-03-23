// DanuriFullProcessSlide.tsx
// 0.3 프로세스 전체 구조도 — 역할별 수영선 × L1 그룹 교차 다이어그램

import React, { useRef, useEffect, useState } from "react";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const S  = 2.65;
const LP_SCALE = S * 0.78; // 2.067
function px(n: number) { return Math.round(n * S); }
function lp(n: number) { return Math.round(n * LP_SCALE); }

// ── Group accent colors ──────────────────────────────────────────────────────
const G1C = "#7c3aed";
const G2C = "#1d4ed8";
const G3C = "#0f766e";
const G4C = "#b45309";

// ── Layout constants ─────────────────────────────────────────────────────────
const NODE_H = lp(20);   // 41px — chip height
const GAP    = lp(5);    // 10px — gap between chips
const CPVT   = lp(8);    // 17px — cell vertical padding
const CPHR   = lp(10);   // 21px — cell horizontal padding
const LBL_W  = lp(110);  // 227px — lane label column width
const HDR_H  = lp(32);   // 66px  — group header row height

function laneH(n: number): number {
  return CPVT * 2 + n * NODE_H + Math.max(0, n - 1) * GAP;
}

// Max node counts per lane (determines row heights)
// LaneA max = G4 (10 nodes), LaneB max = G3 (3 nodes), LaneD max = G3 (9 nodes)
const LA_H = laneH(10); // 534px
const LB_H = laneH(3);  // 177px
const LD_H = laneH(9);  // 483px

// ── Node data ────────────────────────────────────────────────────────────────
type NT = "screen" | "backend" | "alert";
interface Nd { num: string; label: string; type: NT; }

const CELLS: Record<string, Nd[] | null> = {
  // ── Lane A (Internal: 최고관리자/PM/Agent) ──
  "g1-a": [
    { num: "1.1.4", label: "가입 승인·권한 매핑", type: "screen" },
  ],
  "g2-a": [
    { num: "2.1",  label: "프로젝트 초기 설정", type: "screen" },
    { num: "2.2",  label: "프로젝트 환경 설정", type: "screen" },
    { num: "2.3",  label: "권한 및 멤버 관리",  type: "screen" },
  ],
  "g3-a": [
    { num: "3.1.1",  label: "관리자 대시보드",  type: "screen" },
    { num: "3.3.2a", label: "분류 검토·보정",   type: "screen" },
    { num: "3.3.2b", label: "우선순위 평가",    type: "screen" },
    { num: "3.4.2",  label: "담당자 수동 배정", type: "screen" },
    { num: "3.5.1",  label: "조치·답변 등록",   type: "screen" },
  ],
  "g4-a": [
    { num: "4.1.1",  label: "변경 대상 지정",   type: "screen" },
    { num: "4.1.2",  label: "영향도 평가",       type: "screen" },
    { num: "4.2.1b", label: "CAB 승인",          type: "screen" },
    { num: "4.2.1c", label: "ECAB 우회 승인",    type: "screen" },
    { num: "4.3.1",  label: "변경 작업 실행",    type: "screen" },
    { num: "4.3.2",  label: "작업 메모 기록",    type: "screen" },
    { num: "4.4.1",  label: "테스트 체크리스트", type: "screen" },
    { num: "4.4.2a", label: "증빙 산출물",        type: "screen" },
    { num: "4.5.1a", label: "배포 결과 확정",    type: "screen" },
    { num: "4.5.2",  label: "사후 모니터링",     type: "screen" },
  ],

  // ── Lane B (Customer: 고객사 사용자) ──
  "g1-b": [
    { num: "1.1.2", label: "가입 · 로그인", type: "screen" },
  ],
  "g2-b": null, // 해당 없음
  "g3-b": [
    { num: "3.1.2", label: "고객사 대시보드",   type: "screen" },
    { num: "3.2.1", label: "SR 등록",           type: "screen" },
    { num: "3.6.1", label: "처리 결과 평가",    type: "screen" },
  ],
  "g4-b": [
    { num: "4.4.2b", label: "고객사 UAT",        type: "screen" },
    { num: "4.5.1b", label: "고객사 배포 확인",  type: "screen" },
  ],

  // ── Lane D (System: 백엔드 자동) ──
  "g1-d": [
    { num: "1.1.3", label: "가입 요청 접수",  type: "backend" },
    { num: "1.1.5", label: "대시보드 라우팅", type: "backend" },
  ],
  "g2-d": [
    { num: "2.1.3", label: "DB 등록·ID 발번", type: "backend" },
  ],
  "g3-d": [
    { num: "3.2.2", label: "접수번호 체번",     type: "backend" },
    { num: "3.2.3", label: "접수 확인 알림",   type: "backend" },
    { num: "3.3.1", label: "AI 자동 분류",     type: "backend" },
    { num: "3.4.1", label: "자동 배정 규칙",   type: "backend" },
    { num: "3.4.3", label: "배정 알림 발송",   type: "backend" },
    { num: "3.5.2", label: "조치 완료 알림",   type: "backend" },
    { num: "3.5.3", label: "처리 이력 저장",   type: "backend" },
    { num: "3.6.2", label: "Re:SR 자동 등록", type: "backend" },
    { num: "3.6.3", label: "티켓 최종 종료",   type: "backend" },
  ],
  "g4-d": [
    { num: "4.1.3",  label: "3-트랙 승인 라우팅",  type: "backend" },
    { num: "4.2.1a", label: "표준 변경 자동 승인",  type: "backend" },
    { num: "4.2.2",  label: "승인/반려 이력 저장",  type: "backend" },
    { num: "4.4.3",  label: "검증 결과 판정",       type: "backend" },
    { num: "Loop①",  label: "반려 → 4.1 롤백",      type: "alert" },
    { num: "Loop②",  label: "실패 → 4.3 롤백",      type: "alert" },
    { num: "4.5.3",  label: "DB 최종 잠금",          type: "backend" },
  ],
};

// ── Static metadata ──────────────────────────────────────────────────────────
const GROUPS = [
  { key: "g1", num: "01", label: "사용자 관리",  accent: G1C, l2: 2 },
  { key: "g2", num: "02", label: "프로젝트 관리", accent: G2C, l2: 3 },
  { key: "g3", num: "03", label: "SR 관리",       accent: G3C, l2: 6 },
  { key: "g4", num: "04", label: "변경 관리",     accent: G4C, l2: 5 },
];

const LANE_IDS = ["a", "b", "d"] as const;
type LaneId = typeof LANE_IDS[number];
const LANE_META: Record<LaneId, { label: string; labelColor: string; bg: string; h: number }> = {
  a: { label: "최고 관리자\nPM / Agent",    labelColor: "#1d4ed8", bg: "#f8fafc", h: LA_H },
  b: { label: "고객사 사용자\n(Customer)",   labelColor: "#16a34a", bg: "#f0fdf4", h: LB_H },
  d: { label: "시스템\n백엔드 자동",         labelColor: "#64748b", bg: "#f1f5f9", h: LD_H },
};

// ── NodeChip ─────────────────────────────────────────────────────────────────
function NodeChip({ node, accent }: { node: Nd; accent: string }) {
  const isBE = node.type === "backend";
  const isAL = node.type === "alert";
  const bg     = isAL ? "#fef3c7" : isBE ? "#eef2f7" : `${accent}18`;
  const border = isAL ? "#f59e0b" : isBE ? "#94a3b8" : accent;
  const numClr = isAL ? "#d97706" : isBE ? "#64748b" : accent;
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: lp(4),
      height: NODE_H, minHeight: NODE_H,
      background: bg, border: `1px solid ${border}`, borderRadius: lp(5),
      padding: `0 ${lp(6)}px`, overflow: "hidden", flexShrink: 0,
    }}>
      <span style={{
        fontFamily: FM, fontSize: lp(7), fontWeight: 700,
        color: numClr, flexShrink: 0, letterSpacing: "0.01em",
      }}>
        {node.num}
      </span>
      <span style={{
        fontFamily: FP, fontSize: lp(8.5), fontWeight: 500, color: "#374151",
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
      }}>
        {node.label}
      </span>
    </div>
  );
}

// ── Arrow overlay ─────────────────────────────────────────────────────────────
type CB = { left: number; top: number; right: number; bottom: number; cx: number; cy: number };
function toCB(r: DOMRect, base: DOMRect): CB {
  return {
    left:   r.left   - base.left,
    top:    r.top    - base.top,
    right:  r.right  - base.left,
    bottom: r.bottom - base.top,
    cx: (r.left + r.right)  / 2 - base.left,
    cy: (r.top  + r.bottom) / 2 - base.top,
  };
}

function ArrowOverlay({ swimRef }: { swimRef: React.RefObject<HTMLDivElement | null> }) {
  const [cells, setCells] = useState<Record<string, CB>>({});
  const [svgW, setSvgW] = useState(0);
  const [svgH, setSvgH] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = swimRef.current;
      if (!el) return;
      const base = el.getBoundingClientRect();
      setSvgW(base.width);
      setSvgH(base.height);
      const m: Record<string, CB> = {};
      el.querySelectorAll<HTMLElement>("[data-ac]").forEach(cell => {
        const id = cell.getAttribute("data-ac")!;
        m[id] = toCB(cell.getBoundingClientRect(), base);
      });
      setCells(m);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (swimRef.current) ro.observe(swimRef.current);
    return () => ro.disconnect();
  }, [swimRef]);

  if (!svgW) return null;

  const cc = (id: string) => cells[id] as CB | undefined;
  const g1a = cc("g1-a"), g2a = cc("g2-a"), g3a = cc("g3-a"), g4a = cc("g4-a");
  const g1b = cc("g1-b"), g3b = cc("g3-b"), g3d = cc("g3-d");

  // Horizontal S-curve arrow
  const hArr = (
    from: { x: number; y: number },
    to:   { x: number; y: number },
    color: string,
    markId: string,
    opts?: { dashed?: boolean; bold?: boolean; label?: string },
  ) => {
    const dx = to.x - from.x;
    const cp = Math.max(Math.abs(dx) * 0.35, 30);
    const d  = `M${from.x},${from.y} C${from.x + cp},${from.y} ${to.x - cp},${to.y} ${to.x},${to.y}`;
    const sw = opts?.bold ? 3.5 : 2;
    const midX = (from.x + to.x) / 2;
    const midY = Math.min(from.y, to.y) - (opts?.bold ? 12 : 8);
    return (
      <g key={markId + "_arr"}>
        <path d={d} stroke={color} strokeWidth={sw} fill="none"
          strokeDasharray={opts?.dashed ? "6 3" : undefined}
          markerEnd={`url(#arh-${markId})`} />
        {opts?.label && (
          <text x={midX} y={midY} textAnchor="middle"
            fontSize={lp(7.5)} fontFamily={FP} fill={color} fontWeight={700}>
            {opts.label}
          </text>
        )}
      </g>
    );
  };

  // Re:SR loop — bezier U-curve on the right edge of G3D
  const reSrArc = (() => {
    if (!g3d) return null;
    const nodeY = (idx: number) => g3d.top + CPVT + idx * (NODE_H + GAP) + NODE_H / 2;
    const y1 = nodeY(7); // index 7 = 3.6.2
    const y2 = nodeY(0); // index 0 = 3.2.2
    const ax = g3d.right - lp(8);
    const br = lp(10);
    const d  = `M${ax},${y1} C${ax + br},${y1} ${ax + br},${y2} ${ax},${y2}`;
    return (
      <g key="resr">
        <path d={d} stroke={G3C} strokeWidth={1.5} fill="none"
          strokeDasharray="6 3" markerEnd="url(#arh-g3c)" />
        <text x={ax + br + lp(3)} y={(y1 + y2) / 2}
          textAnchor="start" dominantBaseline="middle"
          fontSize={lp(7)} fontFamily={FP} fill={G3C} fontWeight={700}>
          Re:SR
        </text>
      </g>
    );
  })();

  return (
    <svg
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", overflow: "visible" }}
      width={svgW} height={svgH}
    >
      <defs>
        {[
          { id: "g2c",   color: G2C },
          { id: "g3c",   color: G3C },
          { id: "g4c",   color: G4C },
          { id: "g3c-b", color: G3C },
        ].map(({ id, color }) => (
          <marker key={id} id={`arh-${id}`}
            markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0 0, 7 2.5, 0 5" fill={color} />
          </marker>
        ))}
      </defs>

      {/* ① G1A → G2A */}
      {g1a && g2a && hArr(
        { x: g1a.right, y: g1a.cy },
        { x: g2a.left,  y: g2a.cy },
        G2C, "g2c", { label: "1.1.5a → 2.x" },
      )}

      {/* ③ G2A → G3A */}
      {g2a && g3a && hArr(
        { x: g2a.right, y: g2a.cy },
        { x: g3a.left,  y: g3a.cy },
        G3C, "g3c", { label: "설정 완료 → 운영" },
      )}

      {/* ④ G3A → G4A (bold) */}
      {g3a && g4a && hArr(
        { x: g3a.right, y: g3a.cy },
        { x: g4a.left,  y: g4a.cy },
        G4C, "g4c", { bold: true, label: "변경 필요 이관" },
      )}

      {/* ② G1B → G3B (dashed, skip G2) */}
      {g1b && g3b && hArr(
        { x: g1b.right, y: g1b.cy },
        { x: g3b.left,  y: g3b.cy },
        G3C, "g3c-b", { dashed: true, label: "1.1.5b → 3.1.2" },
      )}

      {/* ⑤ Re:SR loop */}
      {reSrArc}
    </svg>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function DanuriFullProcessSlide() {
  const swimRef = useRef<HTMLDivElement | null>(null);

  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#fff", fontFamily: FP,
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>

      {/* ── Slide header ── */}
      <div style={{
        height: 88, background: "#fff", borderBottom: "1.5px solid #e5e7eb",
        display: "flex", alignItems: "center", padding: "0 52px", gap: 20, flexShrink: 0,
      }}>
        <span style={{ fontFamily: FP, fontSize: 24, fontWeight: 700, color: "#111827" }}>
          Menu Structure
        </span>
        <div style={{ width: 1, height: 25, background: "#d9d9d9" }} />
        <span style={{ fontFamily: FP, fontSize: 24, fontWeight: 700, color: "#5e5e5e" }}>
          0.3. 프로세스 전체 구조도
        </span>
        <span style={{ fontFamily: FP, fontSize: 15, color: "#9ca3af", marginTop: 1 }}>
          — 역할별 수영선 기반 L1 프로세스 전체 흐름
        </span>
        <div style={{ marginLeft: "auto" }}>
          <div style={{
            background: "#1f2937", color: "#fff",
            fontFamily: FP, fontSize: 15, fontWeight: 700,
            letterSpacing: "2px", textTransform: "uppercase",
            padding: "6px 20px", borderRadius: 4,
          }}>
            SYSTEM PROCESS
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "row",
        overflow: "hidden",
        paddingRight: px(16),
      }}>
        {/* Left panel */}
        <ProcessLeftPanel
          subject="최고 관리자(System) / PM / Agent / 고객사 사용자(Customer)"
          screen="관리자 대시보드 / 고객사 대시보드"
          description="DANURI 시스템의 4개 L1 프로세스를 역할별 수영선으로 표현합니다. 내부(PM/Agent)는 G1 로그인 후 G2 설정 → G3 SR 운영 → G4 변경 관리로 흐르며, 고객사(Customer)는 G1 로그인 후 G3로 직접 진입합니다. G3에서 변경 필요 건은 G4로 이관되며, 고객 불만족 시 Re:SR 신규 티켓이 자동 생성됩니다."
        >
          <LpStandardLegend />
        </ProcessLeftPanel>

        {/* Swimlane container (position: relative for SVG overlay) */}
        <div
          ref={swimRef}
          style={{
            flex: 1,
            position: "relative",
            margin: `${lp(14)}px 0 ${lp(14)}px ${lp(14)}px`,
            overflow: "visible",
          }}
        >
          {/* CSS Grid swimlane */}
          <div style={{
            display: "grid",
            gridTemplateColumns: `${LBL_W}px 1fr 1.1fr 1.7fr 1.9fr`,
            gridTemplateRows: `${HDR_H}px ${LA_H}px ${LB_H}px ${LD_H}px`,
            border: "1.5px solid #cbd5e1",
            borderRadius: lp(4),
            overflow: "hidden",
            width: "100%",
          }}>

            {/* Row 1: corner + group headers */}
            <div style={{
              gridColumn: 1, gridRow: 1,
              background: "#1e293b",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{ fontFamily: FP, fontSize: lp(8), fontWeight: 700, color: "#64748b" }}>
                역할 \ 그룹
              </span>
            </div>

            {GROUPS.map((g, gi) => (
              <div key={g.key} style={{
                gridColumn: gi + 2, gridRow: 1,
                background: g.accent,
                borderLeft: "1px solid rgba(255,255,255,0.2)",
                display: "flex", alignItems: "center",
                gap: lp(7), padding: `0 ${lp(10)}px`,
              }}>
                <span style={{ fontFamily: FM, fontSize: lp(10), fontWeight: 800, color: "rgba(255,255,255,0.65)", flexShrink: 0 }}>
                  {g.num}
                </span>
                <span style={{ fontFamily: FP, fontSize: lp(10.5), fontWeight: 700, color: "#fff" }}>
                  {g.label}
                </span>
                <div style={{
                  marginLeft: "auto", flexShrink: 0,
                  background: "rgba(255,255,255,0.22)",
                  borderRadius: lp(3), padding: `${lp(2)}px ${lp(5)}px`,
                  fontFamily: FM, fontSize: lp(7.5), fontWeight: 700, color: "#fff",
                }}>
                  {g.l2} L2
                </div>
              </div>
            ))}

            {/* Rows 2–4: lane label + 4 cells each */}
            {LANE_IDS.map((lid, laneIdx) => {
              const meta = LANE_META[lid];
              return (
                <React.Fragment key={lid}>
                  <div style={{
                    gridColumn: 1, gridRow: laneIdx + 2,
                    background: meta.bg,
                    borderTop: "1px solid #cbd5e1",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: `0 ${lp(8)}px`,
                  }}>
                    <span style={{
                      fontFamily: FP, fontSize: lp(9), fontWeight: 700,
                      color: meta.labelColor, textAlign: "center",
                      lineHeight: 1.5, whiteSpace: "pre-line",
                    }}>
                      {meta.label}
                    </span>
                  </div>

                  {GROUPS.map((g, gi) => {
                    const cellId = `${g.key}-${lid}`;
                    const nodes = CELLS[cellId];
                    const isEmpty = nodes === null;
                    return (
                      <div
                        key={cellId}
                        data-ac={cellId}
                        style={{
                          gridColumn: gi + 2, gridRow: laneIdx + 2,
                          background: isEmpty ? "#f9fafb" : meta.bg,
                          borderTop: "1px solid #cbd5e1",
                          borderLeft: "1px solid #e2e8f0",
                          padding: `${CPVT}px ${CPHR}px`,
                          display: "flex", flexDirection: "column",
                          gap: GAP, alignItems: "stretch",
                        }}
                      >
                        {isEmpty ? (
                          <div style={{
                            flex: 1,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            border: "1px dashed #d1d5db", borderRadius: lp(5),
                            fontFamily: FP, fontSize: lp(9), color: "#9ca3af",
                          }}>
                            해당 없음
                          </div>
                        ) : (
                          nodes.map((nd, ni) => (
                            <NodeChip key={ni} node={nd} accent={g.accent} />
                          ))
                        )}
                      </div>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </div>

          {/* SVG arrow overlay */}
          <ArrowOverlay swimRef={swimRef} />
        </div>
      </div>
    </div>
  );
}
