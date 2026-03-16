// ProcessLeftPanel.tsx
// 모든 Process*Slide 공유 좌측 "프로세스 개요 + 범례" 패널
// ★ 디자인 기준: Process21Slide.tsx 좌측 패널 (2.1 SR 등록)

import React from "react";
import svgPaths2 from "../../imports/svg-ys9bvnmsfm";

const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const S  = 2.65;
const LP = S * 0.78;
function px(n: number) { return Math.round(n * S); }
function lp(n: number) { return Math.round(n * LP); }

// ─── 범례 아이템 타입 ─────────────────────────────────────────────────────────

export interface LpBoxItem {
  bg: string;
  border: string;
  lineColor: string;
  label: string;
  dashed?: boolean;
}

export interface LpArrowItem {
  color: string;
  dashed?: boolean;
  label: string;
}

// ─── Props ────────────────────────────────────────────────────────────────────

export interface ProcessLeftPanelProps {
  subject: string;
  version?: string;
  screen: string;
  description: string;
  legendTitle?: string;
  children?: React.ReactNode;
}

// ─── 범례 박스 아이템 ─────────────────────────────────────────────────────────

export function LpBox({ item }: { item: LpBoxItem }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: lp(8) }}>
      <div style={{
        width: lp(24), height: lp(12), borderRadius: lp(4), flexShrink: 0,
        background: item.bg,
        border: `${lp(1.5)}px ${item.dashed ? "dashed" : "solid"} ${item.border}`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ width: lp(8), height: lp(1.5), background: item.lineColor, borderRadius: 1 }} />
      </div>
      <span style={{ fontFamily: FN, fontSize: lp(10), color: "#4b5563" }}>{item.label}</span>
    </div>
  );
}

// ─── 범례 화살표 아이템 ───────────────────────────────────────────────────────

export function LpArrow({ item }: { item: LpArrowItem }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: lp(8) }}>
      <div style={{ width: lp(24), height: lp(7), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width={lp(24)} height={lp(7)} viewBox="0 0 24.9271 7.47811" fill="none">
          <path
            d="M0.311651 3.73905H19.0069"
            stroke={item.color}
            strokeWidth="1.40214"
            strokeDasharray={item.dashed ? "2.8 1.87" : undefined}
          />
          <path d={svgPaths2.p23b08500} fill={item.color} />
        </svg>
      </div>
      <span style={{ fontFamily: FN, fontSize: lp(10), color: "#6b7280" }}>{item.label}</span>
    </div>
  );
}

// ─── 라이프 사이클 범례 아이템 ────────────────────────────────────────────────

export function LpLifecycle() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: lp(8) }}>
      <div style={{
        width: lp(24), height: lp(12), borderRadius: lp(12), flexShrink: 0,
        background: "rgba(217,119,6,0.07)",
        border: `${lp(1.5)}px dashed rgba(217,119,6,0.5)`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ width: lp(4), height: lp(4), borderRadius: "50%", background: "#d97706", opacity: 0.8 }} />
      </div>
      <span style={{ fontFamily: FN, fontSize: lp(10), color: "#4b5563" }}>상태 관리 / Lifecycle</span>
    </div>
  );
}

// ─── 표준 범례 ───────────────────────────────────────────────────────────────
// ★ RULE: 모든 Process*Slide의 범례(children)는 반드시 <LpStandardLegend />만
//    사용해야 합니다. 슬라이드별 커스텀 범례 조합은 금지합니다.
//    항목 순서·스타일 변경이 필요하면 이 컴포넌트 하나만 수정합니다.

export function LpStandardLegend() {
  const BOX_ITEMS: LpBoxItem[] = [
    { bg: "#226bef", border: "white",  lineColor: "rgba(255,255,255,0.7)", label: "시작" },
    { bg: "black",   border: "white",  lineColor: "rgba(255,255,255,0.7)", label: "끝" },
    { bg: "white",   border: "#555",   lineColor: "#555",                  label: "화면 (프론트)" },
    { bg: "#f0f0f0", border: "#555",   lineColor: "#555",                  label: "백엔드" },
    { bg: "white",   border: "#555",   lineColor: "#555", dashed: true,    label: "화면 분기" },
    { bg: "#f9f9f9", border: "#555",   lineColor: "#555", dashed: true,    label: "프로그램 분기" },
  ];
  return (
    <>
      {BOX_ITEMS.map((item, i) => <LpBox key={i} item={item} />)}
      <LpArrow item={{ color: "#374151", label: "액션 흐름" }} />
      <LpArrow item={{ color: "#9CA3AF", dashed: true, label: "데이터 흐름" }} />
      <LpLifecycle />
    </>
  );
}

/** @deprecated LpStandardLegend 를 사용하세요 */
export function LpDefaultArrows() {
  return (
    <>
      <LpArrow item={{ color: "#374151", label: "액션 흐름" }} />
      <LpArrow item={{ color: "#9CA3AF", dashed: true, label: "데이터 흐름" }} />
    </>
  );
}

// ─── 메인 컴포넌트 ─────────────────────────────────────────────────────────────

export function ProcessLeftPanel({
  subject,
  version = "v1.0 - 2026.03.03",
  screen,
  description,
  legendTitle = "범례",
  children,
}: ProcessLeftPanelProps) {
  return (
    <div style={{
      width: lp(165.626),
      flexShrink: 0,
      height: "100%",
      borderRight: `${px(0.667)}px solid #dde4f0`,
      background: "linear-gradient(180deg, #f8faff 0%, #f2f5fc 100%)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }}>

      {/* ── 상단 개요 섹션 ── */}
      <div style={{
        flexShrink: 0,
        borderBottom: `${px(0.667)}px solid #dde4f0`,
        padding: `${lp(14)}px ${lp(12)}px ${lp(13)}px`,
        display: "flex",
        flexDirection: "column",
        gap: lp(10),
        background: "rgba(255,255,255,0.72)",
      }}>

        {/* 섹션 타이틀 */}
        <div style={{ display: "flex", alignItems: "center", gap: lp(8) }}>
          <div style={{
            width: lp(3.5), height: lp(20), flexShrink: 0,
            background: "linear-gradient(180deg, #226bef 0%, #7c3aed 100%)",
            borderRadius: lp(3),
          }} />
          <p style={{
            fontFamily: FN,
            fontSize: lp(11.5),
            fontWeight: 700,
            color: "#0f172a",
            letterSpacing: "0.3px",
          }}>
            프로세스 개요
          </p>
        </div>

        {/* 상단 구분선 */}
        <div style={{
          height: px(0.667),
          background: "linear-gradient(90deg, #dde4f0 0%, transparent 100%)",
        }} />

        {/* 메타 정보 */}
        <div style={{ display: "flex", flexDirection: "column", gap: lp(8) }}>
          <MetaRow label="수행주체" value={subject} accent />
          <MetaRow label="Version"  value={version} mono />
          <MetaRow label="관련 화면" value={screen} />
        </div>

        {/* 하단 구분선 */}
        <div style={{
          height: px(0.667),
          background: "linear-gradient(90deg, rgba(34,107,239,0.18) 0%, transparent 100%)",
        }} />

        {/* 프로세스 설명 */}
        <div style={{
          borderLeft: `${lp(3)}px solid #226bef`,
          borderRadius: `0 ${lp(4)}px ${lp(4)}px 0`,
          background: "rgba(34,107,239,0.04)",
          padding: `${lp(8)}px ${lp(10)}px`,
        }}>
          <p style={{
            fontFamily: FN,
            fontSize: lp(9.5),
            color: "#334155",
            lineHeight: 1.78,
          }}>
            {description}
          </p>
        </div>
      </div>

      {/* ── 범례 섹션 ── */}
      <div style={{
        flex: 1,
        minHeight: 0,
        padding: `${lp(12)}px ${lp(12)}px ${lp(10)}px`,
        display: "flex",
        flexDirection: "column",
        gap: lp(0),
        overflowY: "auto",
      }}>

        {/* 범례 헤더 */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: lp(7),
          marginBottom: lp(8),
          paddingBottom: lp(6),
          borderBottom: `${px(0.667)}px solid #e8edf5`,
        }}>
          <div style={{
            width: lp(14), height: lp(14), borderRadius: lp(3),
            background: "rgba(107,114,128,0.1)",
            border: `${px(0.667)}px solid rgba(107,114,128,0.18)`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: lp(6), height: lp(1.5), background: "#9ca3af", borderRadius: 1 }} />
          </div>
          <p style={{
            fontFamily: FN,
            fontSize: lp(10.5),
            fontWeight: 700,
            color: "#475569",
            letterSpacing: "0.5px",
          }}>
            {legendTitle}
          </p>
        </div>

        {/* 범례 아이템들 */}
        <div style={{ display: "flex", flexDirection: "column", gap: lp(6.5) }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── MetaRow 헬퍼 ──────────────────────────────────────────────────────────────

function MetaRow({
  label, value, accent, mono,
}: {
  label: string;
  value: string;
  accent?: boolean;
  mono?: boolean;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: lp(2.5) }}>
      <span style={{
        fontFamily: FN,
        fontSize: lp(9),
        color: "#94a3b8",
        letterSpacing: "0.5px",
        textTransform: "uppercase" as const,
        fontWeight: 600,
      }}>
        {label}
      </span>
      <p style={{
        fontFamily: mono ? FM : FN,
        fontSize: mono ? lp(9.5) : lp(10.5),
        fontWeight: accent ? 700 : 400,
        color: accent ? "#1e3a5f" : (mono ? "#6b7280" : "#4b5563"),
        lineHeight: 1.4,
        paddingLeft: lp(1),
      }}>
        {value}
      </p>
    </div>
  );
}
