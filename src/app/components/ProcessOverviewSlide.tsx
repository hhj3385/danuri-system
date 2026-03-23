// ProcessOverviewSlide.tsx — 0.1. 프로세스 정의서 개요

import svgPaths  from "../../imports/svg-khvk77ia7u";
import svgPaths2 from "../../imports/svg-ys9bvnmsfm";
import svgH63    from "../../imports/svg-h63y89ssjs";
import imgImage  from "figma:asset/29e77beaba28a32bad9b9f14892a12b171a509af.png";
import imgImage1 from "figma:asset/978a22f767541c15364aa4ebe2f69fb1abeac71b.png";

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

// ─────────────────────────────────────────────────────────────────────────────
// LEFT COLUMN — Figma faithful 디자인
// ─────────────────────────────────────────────────────────────────────────────

function FigmaLeftPanel() {
  return (
    <div style={{
      width: 620,
      flexShrink: 0,
      height: "100%",
      background: "#fff",
      borderRight: "0.667px solid #e2e8f0",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }}>
      <div style={{
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        padding: "39px 29px 39px",
        display: "flex",
        flexDirection: "column",
        gap: 36,
      }}>

        {/* ── 다크 헤더 카드 "2. 프로세스 정의서" ── */}
        <div style={{
          width: "100%",
          height: 114,
          borderRadius: 16,
          background: "linear-gradient(172deg, rgb(12,30,58) 6%, rgb(22,45,88) 54%, rgb(30,62,122) 94%)",
          boxShadow: "0px 4px 20px 0px rgba(12,30,58,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 21px",
          flexShrink: 0,
          position: "relative",
          overflow: "hidden",
        }}>
          {/* 내부 하이라이트 */}
          <div style={{
            position: "absolute", inset: 0,
            borderRadius: 16,
            boxShadow: "inset 0px 1px 0px 0px rgba(255,255,255,0.07)",
            pointerEvents: "none",
          }} />
          {/* 텍스트 */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <p style={{
              fontFamily: FP, fontSize: 9, fontWeight: 700,
              color: "rgba(255,255,255,0.45)", letterSpacing: "1.4px",
              textTransform: "uppercase",
            }}>DANURI SYSTEM</p>
            <p style={{
              fontFamily: FP, fontSize: 28, fontWeight: 700,
              color: "#fff", letterSpacing: "-0.3px", lineHeight: "1.15",
            }}>2. 프로세스 정의서</p>
            <p style={{
              fontFamily: FP, fontSize: 13.5, fontWeight: 400,
              color: "#7ea8d8", lineHeight: "1.5",
            }}>Process Definition Document</p>
          </div>
          {/* 우측 아이콘 박스 */}
          <div style={{
            width: 37, height: 37, flexShrink: 0,
            background: "rgba(96,165,250,0.12)",
            border: "1.333px solid rgba(96,165,250,0.28)",
            boxShadow: "0px 0px 16px 0px rgba(96,165,250,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="15.5" height="9.2" viewBox="0 0 15.4632 9.22723" fill="none">
              <path d={svgH63.pbaa1180} stroke="#60A5FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2886" />
            </svg>
          </div>
        </div>

        {/* ── 프로세스 구조 개요 섹션 ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0, flexShrink: 0 }}>
          {/* 제목 */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 30 }}>
            <div style={{
              width: 2.85, height: 21, flexShrink: 0,
              background: "linear-gradient(180deg, #226bef, #7c3aed)",
              borderRadius: 3,
            }} />
            <p style={{ fontFamily: FP, fontSize: 23, fontWeight: 700, color: "#111827", letterSpacing: "-0.3px" }}>
              프로세스 구조 개요
            </p>
          </div>

          {/* 설명 텍스트 */}
          <div style={{ paddingLeft: 11, display: "flex", flexDirection: "column", marginBottom: 6 }}>
            {[
              "DANURI 관리자 시스템은 내부(데이터누리)와 외부(고객사) 2개 진영으로 구분되며,",
              "4개 역할 등급(System / PM / Agent / Customer)을 바탕으로 상호 작용한다.",
              "데이터의 등록부터 처리 완료까지의 과정을 화면이나 데이터가",
              "아닌 업무의 개념적 흐름을 바탕으로 정의한다.",
            ].map((line, i) => (
              <p key={i} style={{ fontFamily: FP, fontSize: 18.5, color: "#4b5563", lineHeight: "31px" }}>{line}</p>
            ))}
          </div>

          {/* NUMBERING 박스 */}
          <div style={{
            marginTop: 27,
            background: "linear-gradient(173deg, rgb(239,246,255) 0%, rgb(240,249,255) 100%)",
            border: "0.667px solid #bae6fd",
            borderLeft: "none",
            borderRadius: "0 10px 10px 0",
            padding: "10px 14px 10px 14px",
            position: "relative",
          }}>
            {/* NUMBERING 레이블 행 */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <p style={{ fontFamily: FM, fontSize: 9.5, color: "#0369a1", letterSpacing: "1px" }}>NUMBERING</p>
              <div style={{ flex: 1, height: 0.8, background: "#bae6fd" }} />
            </div>
            <p style={{ fontFamily: FP, fontSize: 13.5, color: "#374151", lineHeight: "22px" }}>
              {`모든 프로세스 번호 앞에는 정의서 번호인 `}
              <span style={{ background: "#e0f2fe", color: "#0369a1", fontWeight: 700, padding: "1px 4px", borderRadius: 3, fontSize: 13.5 }}>2.</span>
              {` 이 체번되나, 문서 작성 편의상 생략합니다.`}
            </p>
            <p style={{ fontFamily: FP, fontSize: 12.5, color: "#6b7280", lineHeight: "20px" }}>
              {`(예: 정의서 개요 원번호 → `}
              <span style={{ fontFamily: FM, color: "#0369a1" }}>2.0.1</span>
              {` → 표기 `}
              <span style={{ fontFamily: FM, color: "#0369a1" }}>0.1.</span>
              {`)`}
            </p>
          </div>

          {/* 작성 규칙 박스 */}
          <div style={{
            marginTop: 15,
            background: "linear-gradient(175deg, rgb(239,241,255) 0%, rgb(240,245,255) 100%)",
            border: "0.667px solid #c7d2fe",
            borderLeft: "none",
            borderRadius: "0 10px 10px 0",
            padding: "10px 14px",
          }}>
            <p style={{ fontFamily: FP, fontSize: 12, fontWeight: 700, color: "#1d4ed8", marginBottom: 8 }}>작성 규칙</p>
            <p style={{ fontFamily: FP, fontSize: 13.5, color: "#374151", lineHeight: "20px" }}>
              버전 관리는 각 프로세스 별로 진행되며 프로세스 개요란에 작성
            </p>
          </div>
        </div>

        {/* ── 가이드 이미지 두 개 ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, flexShrink: 0 }}>
          {[
            { label: "제목 작성가이드",   src: imgImage  },
            { label: "프로세스 요소 설명", src: imgImage1 },
          ].map((g, i) => (
            <div key={i} style={{
              background: "#f9fafb",
              border: "0.667px solid #e5e7eb",
              borderRadius: 12,
              overflow: "hidden",
              display: "flex", flexDirection: "column",
            }}>
              {/* 레이블 */}
              <div style={{
                flexShrink: 0,
                padding: "12px 18px",
                display: "flex", alignItems: "center", gap: 8,
                borderBottom: "0.667px solid #e5e7eb",
              }}>
                <div style={{ width: 2.4, height: 9.8, borderRadius: 2, background: "#226bef" }} />
                <p style={{ fontFamily: FP, fontSize: 10, fontWeight: 700, color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" }}>
                  {g.label}
                </p>
              </div>
              {/* 이미지 — 자연 비율 유지, 상하 공백 없음 */}
              <img src={g.src} alt={g.label} style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 사용자 권한 — Role Cards
// ─────────────────────────────────────────────────────────────────────────────

const ROLE_ROWS = [
  {
    tierLabel: "System", tierBg: "#ede9fe", tierColor: "#7c3aed",
    tierH: 46, showTier: true,
    badge: "최고 관리자(System)", badgeBg: "#ede9fe", badgeColor: "#7c3aed",
    borderColor: "rgba(124,58,237,0.13)",
    desc: ["DANURI 시스템 전사 설정, 고객사/프로젝트 최초 생성, 공통 코드 관리"],
  },
  {
    tierLabel: "PM", tierBg: "#dbeafe", tierColor: "#1d4ed8",
    tierH: 48, showTier: true,
    badge: "프로젝트 관리자(PM)", badgeBg: "#dbeafe", badgeColor: "#1d4ed8",
    borderColor: "rgba(29,78,216,0.13)",
    desc: ["담당 프로젝트 내 환경 설정, 멤버 관리, 배포/계획 최종 승인"],
  },
  {
    tierLabel: "Agent", tierBg: "#dbeafe", tierColor: "#1d4ed8",
    tierH: 48, showTier: true,
    badge: "처리 담당자(Agent)", badgeBg: "#dbeafe", badgeColor: "#1d4ed8",
    borderColor: "rgba(29,78,216,0.13)",
    desc: ["SR 요청 조치, 변경 작업 수행, 테스트 결과 등록"],
  },
  {
    tierLabel: "Customer", tierBg: "#dcfce7", tierColor: "#16a34a",
    tierH: 31, showTier: true,
    badge: "고객사 사용자(Customer)", badgeBg: "#dcfce7", badgeColor: "#16a34a",
    borderColor: "rgba(22,163,74,0.13)",
    desc: ["위젯/포털 SR 등록, 진행 상황 조회, 통계 조회"],
  },
];

function RoleCards() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5.7 }}>
      {ROLE_ROWS.map((row, ri) => (
        <div key={ri} style={{ display: "flex", alignItems: "stretch", height: 49 }}>
          {/* Tier pill */}
          <div style={{ width: 23, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {row.showTier && (
              <div style={{
                height: row.tierH, width: 18,
                background: row.tierBg, borderRadius: 5,
                display: "flex", alignItems: "center", justifyContent: "center",
                writingMode: "vertical-lr", transform: "rotate(180deg)",
              }}>
                <span style={{ fontFamily: FP, fontSize: 8.5, fontWeight: 700, color: row.tierColor, letterSpacing: "0.6px" }}>
                  {row.tierLabel}
                </span>
              </div>
            )}
          </div>
          {/* Card */}
          <div style={{
            flex: 1, height: "100%",
            background: "#fff",
            border: `0.667px solid ${row.borderColor}`,
            borderRadius: "0 11px 11px 0",
            display: "flex", alignItems: "center",
            gap: 11, padding: "0 8px 0 15px",
          }}>
            <div style={{
              height: 19.5, borderRadius: 7,
              background: row.badgeBg,
              border: `0.667px solid ${row.badgeColor}33`,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0, padding: "0 10px",
            }}>
              <span style={{ fontFamily: FP, fontSize: 13.5, fontWeight: 700, color: row.badgeColor }}>
                {row.badge}
              </span>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              {row.desc.map((line, li) => (
                <div key={li} style={{ display: "flex", alignItems: "flex-start", gap: 5 }}>
                  <span style={{ fontFamily: FP, fontSize: 11, color: "#d1d5db", lineHeight: "23px", flexShrink: 0 }}>—</span>
                  <span style={{ fontFamily: FP, fontSize: 13.5, color: "#374151", lineHeight: "23px" }}>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PREVIEW CARD — 정의서 예시 (compact Figma-faithful)
// ─────────────────────────────────────────────────────────────────────────────

function LegendBox({ bg, border, dashed, lineColor }: {
  bg: string; border: string; dashed?: boolean; lineColor: string;
}) {
  return (
    <div style={{
      width: 44, height: 24, borderRadius: 7,
      background: bg, border: `1.2px ${dashed ? "dashed" : "solid"} ${border}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}>
      <div style={{ width: 15, height: 2.4, background: lineColor, borderRadius: 2 }} />
    </div>
  );
}

function LegendPanel() {
  const LT = (text: string, color = "#4b5563") => (
    <span style={{ fontFamily: FN, fontSize: 18, color }}>{text}</span>
  );

  const LEGEND_ITEMS = [
    { bg: "#226bef", border: "white",  lineColor: "rgba(255,255,255,0.7)", label: "시작" },
    { bg: "black",   border: "white",  lineColor: "rgba(255,255,255,0.7)", label: "끝" },
    { bg: "white",   border: "#555",   lineColor: "#555",                  label: "화면 (프론트)" },
    { bg: "#f0f0f0", border: "#555",   lineColor: "#555",                  label: "백엔드" },
    { bg: "white",   border: "#555",   dashed: true, lineColor: "#555",    label: "화면 분기" },
    { bg: "#f9f9f9", border: "#555",   dashed: true, lineColor: "#555",    label: "프로그램 분기" },
  ];

  return (
    <div style={{
      height: "100%", borderRight: "1.3px solid #e8e8e8",
      width: 276, flexShrink: 0,
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>
      {/* 프로세스 개요 — 0.1 개요 기준 */}
      <div style={{
        flexShrink: 0,
        background: "rgba(255,255,255,0.72)",
        borderBottom: "1px solid #dde4f0",
        padding: "22px 18px 20px",
        display: "flex", flexDirection: "column", gap: 16,
      }}>
        {/* 섹션 타이틀 — 그라디언트 바 + 텍스트 */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 5, height: 28, flexShrink: 0,
            background: "linear-gradient(180deg, #226bef 0%, #7c3aed 100%)",
            borderRadius: 3,
          }} />
          <p style={{ fontFamily: FN, fontSize: 17, fontWeight: 700, color: "#0f172a", letterSpacing: "0.3px" }}>
            프로세스 개요
          </p>
        </div>

        {/* 상단 구분선 */}
        <div style={{ height: 1, background: "linear-gradient(90deg, #dde4f0 0%, transparent 100%)" }} />

        {/* 메타 정보 행들 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { label: "수행주체", val: "최고 관리자(System) / PM / Agent / 고객사 사용자(Customer)", bold: true },
            { label: "Version",  val: "v1.0 — 2024.01.15",       mono: true },
            { label: "관련 화면", val: "없음 (문서 전용)" },
          ].map((row, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <span style={{
                fontFamily: FN, fontSize: 12, color: "#94a3b8",
                letterSpacing: "0.5px", textTransform: "uppercase" as const, fontWeight: 600,
              }}>{row.label}</span>
              <p style={{
                fontFamily: row.mono ? FM : FN,
                fontSize: row.mono ? 13 : 15,
                fontWeight: row.bold ? 700 : 400,
                color: row.bold ? "#1e3a5f" : "#4b5563",
                lineHeight: 1.4, paddingLeft: 1,
              }}>{row.val}</p>
            </div>
          ))}
        </div>

        {/* 하단 구분선 */}
        <div style={{ height: 1, background: "linear-gradient(90deg, rgba(34,107,239,0.18) 0%, transparent 100%)" }} />

        {/* 프로세스 설명 — 좌측 파란 border */}
        <div style={{
          borderLeft: "4px solid #226bef",
          borderRadius: "0 5px 5px 0",
          background: "rgba(34,107,239,0.04)",
          padding: "10px 12px",
        }}>
          <p style={{ fontFamily: FN, fontSize: 13, color: "#334155", lineHeight: 1.78 }}>
            정의서의 전체 구성, 작성 규칙, 범례 체계를 안내합니다.
          </p>
        </div>
      </div>

      {/* 범례 */}
      <div style={{
        flex: 1, minHeight: 0,
        padding: "16px 0 14px 18px",
        display: "flex", flexDirection: "column", gap: 12,
        overflow: "hidden",
      }}>
        <p style={{ fontFamily: FN, fontSize: 18, fontWeight: 700, color: "#374151", flexShrink: 0 }}>범례</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {LEGEND_ITEMS.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, height: 24 }}>
              <LegendBox bg={item.bg} border={item.border} dashed={item.dashed} lineColor={item.lineColor} />
              {LT(item.label)}
            </div>
          ))}
          {[
            { stroke: "#374151", dasharray: "", label: "액션 흐름" },
            { stroke: "#9CA3AF", dasharray: "2.8 1.87", label: "데이터 흐름" },
          ].map((row, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, height: 20 }}>
              <div style={{ width: 44, height: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="40" height="12" viewBox="0 0 24.9271 7.47811" fill="none">
                  <path d="M0.311651 3.73905H19.0069" stroke={row.stroke}
                    strokeDasharray={row.dasharray || undefined} strokeWidth="1.40214" />
                  <path d={svgPaths2.p23b08500} fill={row.stroke} />
                </svg>
              </div>
              {LT(row.label, "#6b7280")}
            </div>
          ))}
          {/* 라이프 사이클 */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, height: 24 }}>
            <div style={{
              width: 44, height: 24, borderRadius: 20,
              background: "rgba(34,107,239,0.06)",
              border: "1.2px dashed #226bef",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#226bef", opacity: 0.7 }} />
            </div>
            {LT("라이프 사이클")}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Flowchart ──────────────────────────────────────────────────────────────

const NODE_W  = 180;
const NODE_H  = 76;
const ARROW_H = 32;
const ARROW_ML = 86;

function FlowNode({ bg, border, borderStyle, label, sub, textColor, w, h }: {
  bg: string; border?: string; borderStyle?: string;
  label: string; sub?: string; textColor: string; w?: number; h?: number;
}) {
  return (
    <div style={{
      width: w ?? NODE_W, height: h ?? NODE_H, borderRadius: 75,
      background: bg,
      border: border ? `${borderStyle === "dashed" ? "2.6px dashed" : "2.4px solid"} ${border}` : "none",
      boxShadow: "8px 8px 0px 0px rgba(0,0,0,0.05)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 3, flexShrink: 0,
    }}>
      <p style={{ fontFamily: FN, fontSize: 19, fontWeight: 700, color: textColor, textAlign: "center" }}>{label}</p>
      {sub && <p style={{ fontFamily: FN, fontSize: 15, color: textColor, opacity: 0.7, textAlign: "center" }}>{sub}</p>}
    </div>
  );
}

function ArrowDownFlow() {
  return (
    <div style={{ width: 6, height: ARROW_H, marginLeft: ARROW_ML, flexShrink: 0 }}>
      <svg width="11.2" height={ARROW_H + 4} viewBox="0 0 5.60272 34.003" fill="none" style={{ display: "block" }}>
        <path d={svgPaths2.p1b6c5b00} stroke="black" strokeWidth="2.49081" />
      </svg>
    </div>
  );
}

function DetailPopup() {
  return (
    <div style={{
      position: "absolute", left: NODE_W + 16, top: 8,
      width: 220,
      background: "#fff", borderRadius: 22,
      border: "2.4px solid #ddd",
      boxShadow: "16px 16px 0px 0px rgba(0,0,0,0.05)",
      padding: "14px 18px",
      display: "flex", flexDirection: "column", gap: 8,
      boxSizing: "border-box",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontFamily: FN, fontSize: 20, color: "#111" }}>☞</span>
        <span style={{ fontFamily: FN, fontSize: 20, fontWeight: 700, color: "#111" }}>세부 설명</span>
      </div>
      <div style={{ borderTop: "1.2px solid #e5e7eb", paddingTop: 8 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
          <span style={{ fontFamily: FN, fontSize: 17, color: "#111", lineHeight: "26px", flexShrink: 0 }}>•</span>
          <span style={{ fontFamily: FN, fontSize: 17, color: "#9ca3af", lineHeight: "26px", wordBreak: "keep-all", overflowWrap: "break-word" }}>
            정의서 작성 규칙 및 체번 기준 안내
          </span>
        </div>
      </div>
    </div>
  );
}

function FlowchartPanel() {
  const n3H = 56;
  const t1 = 0;
  const a1 = t1 + NODE_H;
  const t2 = a1 + ARROW_H;
  const a2 = t2 + NODE_H;
  const t3 = a2 + ARROW_H;
  const a3 = t3 + n3H;
  const t4 = a3 + ARROW_H;
  const a4 = t4 + NODE_H;
  const t5 = a4 + ARROW_H;
  const totalH = t5 + NODE_H;

  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd", borderRight: "1.3px solid #e8e8e8",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative",
    }}>
      <div style={{ position: "relative", width: NODE_W, height: totalH }}>
        {/* 시작 */}
        <div style={{ position: "absolute", top: t1, left: 0 }}>
          <FlowNode bg="#226bef" label="정의서 개요 진입" sub="0.1 · 현재 페이지" textColor="white" />
        </div>
        <div style={{ position: "absolute", top: a1, left: 0 }}><ArrowDownFlow /></div>

        {/* 작성규칙 확인 */}
        <div style={{ position: "absolute", top: t2, left: 0 }}>
          <FlowNode bg="white" border="black" label="작성 규칙 확인" sub="체번·범례·버전 체계" textColor="black" />
          <div style={{ position: "absolute", top: NODE_H / 2 - 2, left: NODE_W, width: 20, borderTop: "3px solid #e3e2e2" }} />
          <DetailPopup />
        </div>
        <div style={{ position: "absolute", top: a2, left: 0 }}><ArrowDownFlow /></div>

        {/* 목차 확인 — 분기 */}
        <div style={{ position: "absolute", top: t3, left: -3 }}>
          <FlowNode bg="#f9f9f9" border="black" borderStyle="dashed" label="목차 및 구조도 확인" textColor="black" w={NODE_W + 4} h={n3H} />
        </div>
        <div style={{ position: "absolute", top: a3, left: 0 }}><ArrowDownFlow /></div>

        {/* 세부 프로세스 열람 */}
        <div style={{ position: "absolute", top: t4, left: -10 }}>
          <FlowNode bg="white" border="#27ae60" label="세부 프로세스 열람" sub="1.x ~ 4.x 각 정의서" textColor="black" w={NODE_W + 20} h={NODE_H} />
        </div>
        <div style={{ position: "absolute", top: a4, left: 0 }}><ArrowDownFlow /></div>

        {/* 끝 */}
        <div style={{ position: "absolute", top: t5, left: 0 }}>
          <FlowNode bg="black" label="업무 프로세스 활용" sub="실무 적용 및 수행" textColor="white" />
        </div>
      </div>
    </div>
  );
}

// ── TOC Panel ─────────────────────────────────────────────────────────────────

const MOCK_L3 = [
  {
    num: "0.1.1", title: "작성 규칙 확인",
    typeLabel: "화면 (프론트)", typeColor: "#6b7280", typeBg: "rgba(107,114,128,0.08)", accent: "#226bef",
    description: "정의서의 체번 기준, 버전 관리 방식, 범례 표기 규칙 등 전체 작성 체계를 확인하는 단계입니다.",
    actions: ["체번 기준 및 생략 규칙 확인 (예: 2.0.1 → 0.1.)", "버전 관리 방식 및 변경 이력 작성 기준 숙지"],
  },
  {
    num: "0.1.2", title: "구조도 열람",
    typeLabel: "문서 전용", typeColor: "#6b7280", typeBg: "rgba(107,114,128,0.08)", accent: "#226bef",
    description: "전체 프로세스 계층 구조와 그룹별 번호 체계를 파악합니다.",
    actions: ["0 ~ 4 그룹 구조 파악", "각 그룹의 L2 · L3 번호 체계 확인"],
  },
  {
    num: "0.1.3", title: "범례 체계 확인",
    typeLabel: "문서 전용", typeColor: "#6b7280", typeBg: "rgba(107,114,128,0.08)", accent: "#226bef",
    description: "플로우차트 내 박스 · 화살표 · 라이프사이클 등 시각 요소의 의미를 정의합니다.",
    actions: ["박스 유형별 의미 확인 (시작·끝·화면·백엔드·분기)", "화살표 유형 및 데이터 흐름 구분 기준 확인"],
  },
];

function TocPanel() {
  const activeIdx = 0;
  const item = MOCK_L3[activeIdx];

  return (
    <div style={{
      width: 296, flexShrink: 0, height: "100%",
      borderLeft: "1.3px solid #e8e8e8",
      background: "#fff",
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>

      {/* ── 카드 탭 바 ── */}
      <div style={{
        flexShrink: 0,
        background: "#f8f9fa",
        borderBottom: "1px solid #e8e8e8",
        display: "flex",
        paddingTop: 8, paddingLeft: 8, paddingRight: 8,
        overflowX: "auto",
      }}>
        {MOCK_L3.map((it, i) => {
          const active = i === activeIdx;
          return (
            <div key={i} style={{
              flex: "0 0 auto",
              minWidth: 72,
              padding: "7px 10px",
              background: active ? "#fff" : "#f8f9fa",
              border: `1px solid ${active ? "#e8e8e8" : "#f8f9fa"}`,
              borderBottom: active ? "1px solid #fff" : "1px solid #e8e8e8",
              borderRadius: "6px 6px 0 0",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
              cursor: "default",
            }}>
              <span style={{
                fontFamily: FM, fontSize: 12,
                color: active ? "#226bef" : "#9ca3af",
                fontWeight: active ? 700 : 400,
              }}>{it.num}</span>
              <span style={{
                fontFamily: FN, fontSize: 11,
                color: active ? "#374151" : "#c4c4c4",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                maxWidth: 80,
              }}>{it.title}</span>
            </div>
          );
        })}
      </div>

      {/* ── 본문 ── */}
      <div style={{
        flex: 1, overflowY: "auto",
        padding: "14px 13px",
        display: "flex", flexDirection: "column", gap: 12,
      }}>

        {/* 배지 행 */}
        <div style={{ display: "flex", alignItems: "center", gap: 5, flexWrap: "wrap" }}>
          <span style={{
            background: "rgba(34,107,239,0.1)", color: "#226bef",
            fontFamily: FM, fontSize: 12, fontWeight: 700,
            padding: "2px 8px", borderRadius: 20,
          }}>{item.num}</span>
          <span style={{
            fontFamily: FN, fontSize: 11,
            color: item.typeColor, background: item.typeBg,
            padding: "2px 7px", borderRadius: 20,
          }}>{item.typeLabel}</span>
        </div>

        {/* 제목 — 하단 실선 */}
        <div style={{ borderBottom: "2px solid #111", paddingBottom: 6 }}>
          <p style={{ fontFamily: FN, fontSize: 15, fontWeight: 700, color: "#0a0a0a", lineHeight: 1.35 }}>
            {item.title}
          </p>
        </div>

        {/* Description */}
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <p style={{
            fontFamily: FN, fontSize: 11, fontWeight: 700,
            color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" as const,
          }}>Description</p>
          <div style={{
            background: "#f8f9fa", borderRadius: 7,
            border: "1px solid #e5e7eb",
            padding: "9px 11px",
          }}>
            <p style={{ fontFamily: FN, fontSize: 13, color: "#374151", lineHeight: 1.75 }}>
              {item.description}
            </p>
          </div>
        </div>

        {/* 주요 액션 및 로직 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <p style={{
            fontFamily: FN, fontSize: 11, fontWeight: 700,
            color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase" as const,
          }}>주요 액션 및 로직</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {item.actions.map((action, i) => (
              <div key={i} style={{
                background: "#fff",
                border: "1px solid #e8e8e8",
                borderLeft: `3px solid ${item.accent}`,
                borderRadius: "0 6px 6px 0",
                padding: "8px 10px",
                display: "flex", gap: 8, alignItems: "flex-start",
              }}>
                <span style={{
                  fontFamily: FM, fontSize: 11,
                  color: item.accent,
                  flexShrink: 0, marginTop: 1, fontWeight: 700,
                }}>{String(i + 1).padStart(2, "0")}</span>
                <p style={{ fontFamily: FN, fontSize: 13, color: "#374151", lineHeight: 1.7 }}>
                  {action}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 안내 배너 */}
        <div style={{
          background: "rgba(34,107,239,0.04)",
          border: "1px dashed rgba(34,107,239,0.25)",
          borderRadius: 7,
          padding: "8px 11px",
          display: "flex", alignItems: "center", gap: 7,
        }}>
          <div style={{
            width: 6, height: 6, borderRadius: "50%",
            background: "#226bef", flexShrink: 0,
            boxShadow: "0 0 0 3px rgba(34,107,239,0.15)",
          }} />
          <p style={{ fontFamily: FN, fontSize: 12, color: "#1d4ed8", lineHeight: 1.6 }}>
            이후 0.2 목차 및 0.3 전체 구조도 확인으로 이동
          </p>
        </div>
      </div>

      {/* ── 하단 네비게이션 ── */}
      <div style={{
        flexShrink: 0,
        borderTop: "1px solid #e8e8e8",
        background: "#fafafa",
        padding: "9px 12px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{
          padding: "5px 13px",
          background: "transparent",
          border: "1px solid #e5e7eb",
          borderRadius: 20,
          fontFamily: FN, fontSize: 13,
          color: "#9ca3af",
          opacity: 0.4,
        }}>← 이전</div>

        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          {MOCK_L3.map((_, i) => (
            <div key={i} style={{
              width: 6, height: 6, borderRadius: "50%",
              background: i === activeIdx ? "#226bef" : "#d1d5db",
            }} />
          ))}
        </div>

        <div style={{
          padding: "5px 13px",
          background: "rgba(34,107,239,0.07)",
          border: "1px solid rgba(34,107,239,0.2)",
          borderRadius: 20,
          fontFamily: FN, fontSize: 13,
          color: "#226bef",
        }}>다음 →</div>
      </div>
    </div>
  );
}

// ── Preview Card ──────────────────────────────────────────────────────────────

function ProcessPreviewCard() {
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#fff",
      border: "1.3px solid #e5e7eb",
      borderRadius: 20,
      boxShadow: "0px 8px 32px 0px rgba(0,0,0,0.07)",
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>
      {/* 헤더 */}
      <div style={{
        height: 56, flexShrink: 0,
        background: "#fff", borderBottom: "1.3px solid #e5e7eb",
        display: "flex", alignItems: "center", gap: 14, paddingLeft: 22,
      }}>
        <span style={{ fontFamily: FP, fontSize: 21, fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <div style={{ width: 1.4, height: 16, background: "#d9d9d9" }} />
        <span style={{ fontFamily: FP, fontSize: 21, fontWeight: 700, color: "#226bef" }}>0.1 프로세스 정의서 개요</span>
        <span style={{ fontFamily: FP, fontSize: 20, color: "#9ca3af" }}>— 정의서 구성 및 작성 체계 안내</span>
      </div>
      {/* 서브 캡션 */}
      <div style={{
        height: 40, flexShrink: 0,
        background: "#fafafa", borderBottom: "1.3px solid #f0f0f0",
        display: "flex", alignItems: "center", paddingLeft: 22,
      }}>
        <p style={{ fontFamily: FN, fontSize: 17, color: "#9ca3af" }}>
          전체 프로세스 정의서의 구성, 작성 규칙, 범례 체계를 안내합니다
        </p>
      </div>
      {/* 3-column body */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <LegendPanel />
        <FlowchartPanel />
        <TocPanel />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SLIDE
// ─────────────────────────────────────────────────────────────────────────────

export default function ProcessOverviewSlide() {
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#f5f6f8",
      fontFamily: FP,
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>

      {/* ── Header ── */}
      <div style={{
        height: 49.854, flexShrink: 0,
        background: "#fff", borderBottom: "0.667px solid #e5e7eb",
        display: "flex", alignItems: "center",
        padding: "0 30px", gap: 14,
        position: "relative",
      }}>
        <span style={{ fontFamily: FP, fontSize: 22, fontWeight: 700, color: "#111827" }}>Menu Structure</span>
        <div style={{ width: 0.831, height: 14.956, background: "#d9d9d9" }} />
        <span style={{ fontFamily: FP, fontSize: 22, fontWeight: 700, color: "#5e5e5e" }}>프로세스 정의서 개요</span>

        {/* 배지 */}
        <div style={{
          position: "absolute", right: 30,
          background: "#1f2937", borderRadius: 6, height: 30,
          display: "flex", alignItems: "center", gap: 7, padding: "0 13px",
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
            style={{ flexShrink: 0 }}>
            <path d={svgPaths.p6a0d460} />
          </svg>
          <span style={{ fontFamily: FP, fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: "0.4px", whiteSpace: "nowrap" }}>
            2. 프로세스 정의서
          </span>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

        {/* ════ LEFT COLUMN — Figma 디자인 패널 ════ */}
        <FigmaLeftPanel />

        {/* ════ RIGHT COLUMN ════ */}
        <div style={{
          flex: 1, minWidth: 0,
          background: "#f5f6f8",
          padding: "18px 26px 16px 24px",
          display: "flex", flexDirection: "column",
          gap: 12,
          overflow: "hidden",
        }}>

          {/* ─ 사용자 권한 (flex 3) ─ */}
          <div style={{ flex: 2.7, minHeight: 0, display: "flex", flexDirection: "column" }}>
            {/* 섹션 제목 */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, flexShrink: 0 }}>
              <div style={{ width: 2.44, height: 17.9, borderRadius: 3, background: "#226bef" }} />
              <span style={{ fontFamily: FP, fontSize: 21, fontWeight: 700, color: "#1f2937", letterSpacing: "-0.3px" }}>
                사용자 권한
              </span>
            </div>

            {/* 역할 카드 컨테이너 */}
            <div style={{
              flex: 1, minHeight: 0,
              background: "#fff",
              border: "0.667px solid #e2e8f0",
              borderRadius: 16,
              boxShadow: "0px 2px 12px 0px rgba(0,0,0,0.05)",
              padding: "15px 18px 0",
              display: "flex", flexDirection: "column",
              overflow: "hidden",
            }}>
              <RoleCards />

              {/* 구분선 */}
              <div style={{ height: 0.814, background: "#f1f5f9", margin: "12px 0" }} />

              {/* ⚠️ Warning */}
              <div style={{
                background: "linear-gradient(178deg, #fffbeb 0%, #fef9ec 100%)",
                border: "0.667px solid #f59e0b",
                borderLeft: "4px solid #f59e0b",
                borderRadius: "0 10px 10px 0",
                display: "flex", alignItems: "center", gap: 10,
                padding: "0 16px 0 16px",
                height: 51,
                flexShrink: 0,
              }}>
                <span style={{ fontSize: 17, flexShrink: 0 }}>⚠️</span>
                <div>
                  <p style={{ fontFamily: FP, fontSize: 14.5, fontWeight: 700, color: "#92400e" }}>
                    수행 주체를 작성할 때는 가장 낮은 권한을 기준으로 한다.
                  </p>
                  <p style={{ fontFamily: FP, fontSize: 11.5, color: "#b45309" }}>
                    (상위 권한은 하위 권한을 모두 수용한다는 조건)
                  </p>
                </div>
              </div>

              {/* 하단 주석 */}
              <p style={{ fontFamily: FP, fontSize: 11.5, color: "#9ca3af", lineHeight: 1.7, paddingBottom: 12 }}>
                ※ 기존 '사내 임직원' 등급은 역할에 따라 PM / Agent로 분리됨.&nbsp;&nbsp;
                기존 '일반 계정'은 '고객사 사용자(Customer)'로 통합됨.
              </p>
            </div>
          </div>

          {/* ─ 프로세스 정의서 예시 (flex 5) ─ */}
          <div style={{ flex: 6.3, minHeight: 0, display: "flex", flexDirection: "column", gap: 8 }}>
            {/* 섹션 제목 */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              <div style={{ width: 2.44, height: 17.9, borderRadius: 3, background: "#226bef" }} />
              <span style={{ fontFamily: FP, fontSize: 21, fontWeight: 700, color: "#1f2937", letterSpacing: "-0.3px" }}>
                프로세스 정의서 예시
              </span>
            </div>
            {/* 카드 */}
            <div style={{ flex: 1, minHeight: 0 }}>
              <ProcessPreviewCard />
            </div>
          </div>

          {/* ─ 읽는 방법 (flex 2) ─ */}
          <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
            <div style={{
              flex: 1, minHeight: 0,
              background: "#fff",
              border: "0.667px solid #e2e8f0",
              borderRadius: 14,
              padding: "14px 22px",
              display: "flex", flexDirection: "column", gap: 8,
              overflow: "hidden",
            }}>
              {/* 제목 */}
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <div style={{ width: 2.44, height: 15, borderRadius: 3, background: "#226bef" }} />
                <span style={{ fontFamily: FP, fontSize: 17, fontWeight: 700, color: "#1f2937" }}>읽는 방법</span>
              </div>
              {/* 항목 */}
              {[
                "각 2 LEVEL의 프로세스는 상하 화살표로 이동하며, 각 프로세스의 하위 3LEVEL 프로세스는 좌우 화살표로 이동하며 읽습니다.",
                "좌측 패널의 프로세스 개요란(수행주체·버전·관련화면)을 먼저 확인한 뒤 중앙 플로우차트를 순서대로 따라 읽습니다.",
              ].map((text, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{
                    fontFamily: FM, fontSize: 13, fontWeight: 700,
                    color: "#226bef", lineHeight: "24px",
                    flexShrink: 0, minWidth: 18,
                  }}>{i + 1}.</span>
                  <p style={{ fontFamily: FP, fontSize: 15, color: "#374151", lineHeight: "24px" }}>{text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}