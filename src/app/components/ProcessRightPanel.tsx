// ProcessRightPanel.tsx
// 모든 Process*Slide 공유 우측 "L3 세부 정의" 패널
// ★ 디자인 기준: Process21Slide.tsx 우측 패널 (2.1 SR 등록)

import React from "react";

const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";
const S = 2.65;
const RP_SCALE = S * 0.612;

// ─── 스케일 함수 ──────────────────────────────────────────────────────────────
export function px(n: number): number { return Math.round(n * S); }
export function rp(n: number): number { return Math.round(n * RP_SCALE); }

// ─── 색상 헬퍼 ────────────────────────────────────────────────────────────────
export function hexToRgba(hex: string, alpha: number): string {
  try {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  } catch {
    return `rgba(34,107,239,${alpha})`;
  }
}

// ─── 타입 배지 헬퍼 ───────────────────────────────────────────────────────────
export type RpType = "screen" | "backend" | "lifecycle" | "mixed" | "custom";

export interface RpTypeMeta {
  label: string;
  color: string;
  bg: string;
  accent: string;
}

export function rpTypeMeta(type: RpType, override?: Partial<RpTypeMeta>): RpTypeMeta {
  const base: Record<RpType, RpTypeMeta> = {
    screen:    { label: "화면 (프론트)", color: "#6b7280", bg: "rgba(107,114,128,0.08)", accent: "#226bef" },
    backend:   { label: "백엔드",        color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" },
    lifecycle: { label: "Lifecycle",     color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" },
    mixed:     { label: "화면 + 백엔드", color: "#7c3aed", bg: "rgba(124,58,237,0.09)",  accent: "#7c3aed" },
    custom:    { label: "—",             color: "#6b7280", bg: "rgba(107,114,128,0.08)", accent: "#226bef" },
  };
  return { ...base[type], ...override };
}

// ─── RpItem 인터페이스 ────────────────────────────────────────────────────────
export interface RpItem {
  num: string;
  title: string;
  description: string;
  actions: string[];
  typeLabel: string;
  typeColor: string;
  typeBg: string;
  accentColor: string;
  tag?: string;
  tagColor?: string;
  tagBg?: string;
  stateManagement?: boolean;
  stateLabel?: string;
  stateText?: React.ReactNode;
  note?: string;
  extraBadge?: { label: string; color: string; bg: string };
}

// ─── Props ────────────────────────────────────────────────────────────────────
interface ProcessRightPanelProps {
  items: RpItem[];
  selected: number;
  onSelect: (i: number) => void;
  /** 탭·번호 배지 액센트 색 (기본 #226bef) */
  tabAccentColor?: string;
  /** 제목 아래 / Description 위에 렌더링할 슬라이드별 커스텀 콘텐츠 */
  extraContent?: (item: RpItem, idx: number) => React.ReactNode;
  /** Description 아래 / 주요 액션 위에 렌더링할 슬라이드별 커스텀 콘텐츠 */
  midContent?: (item: RpItem, idx: number) => React.ReactNode;
}

// ─── 섹션 레이블 (DESCRIPTION / 주요 액션 등 공통 헤더) ──────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: FN,
      fontSize: rp(9),
      fontWeight: 700,
      color: "#9ca3af",
      letterSpacing: "1px",
      textTransform: "uppercase" as const,
      marginBottom: 0,
    }}>
      {children}
    </p>
  );
}

// ─── 메인 컴포넌트 ─────────────────────────────────────────────────────────────
export function ProcessRightPanel({
  items,
  selected,
  onSelect,
  tabAccentColor = "#226bef",
  extraContent,
  midContent,
}: ProcessRightPanelProps) {
  const item = items[selected];
  const canPrev = selected > 0;
  const canNext = selected < items.length - 1;

  return (
    <div style={{
      width: rp(288),
      flexShrink: 0,
      height: "100%",
      borderLeft: `${px(0.667)}px solid #e8e8e8`,
      background: "#fff",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }}>

      {/* ── 탭 바 (카드 탭 스타일 — 2.1 기준) ── */}
      <div style={{
        flexShrink: 0,
        background: "#f8f9fa",
        borderBottom: `${px(0.667)}px solid #e8e8e8`,
        display: "flex",
        gap: 0,
        paddingTop: rp(8),
        paddingLeft: rp(8),
        paddingRight: rp(8),
        overflowX: "auto",
        scrollBehavior: "smooth",
      }}>
        {items.map((it, i) => {
          const active = i === selected;
          return (
            <button
              key={i}
              onClick={() => onSelect(i)}
              ref={el => {
                if (el && active) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
              }}
              style={{
                flex: "0 0 auto",
                minWidth: rp(72),
                padding: `${rp(7)}px ${rp(10)}px`,
                background: active ? "#fff" : "#f8f9fa",
                border: `${px(1)}px solid ${active ? "#e8e8e8" : "#f8f9fa"}`,
                borderBottom: active ? `${px(1)}px solid #fff` : `${px(1)}px solid #e8e8e8`,
                borderRadius: `${rp(6)}px ${rp(6)}px 0 0`,
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: rp(2),
                transition: "all 0.15s",
                boxShadow: "none",
                outline: "none",
              }}
            >
              <span style={{
                fontFamily: FM,
                fontSize: rp(9.5),
                color: active ? tabAccentColor : "#9ca3af",
                fontWeight: active ? 700 : 400,
                transition: "color 0.15s",
              }}>
                {it.num}
              </span>
              <span style={{
                fontFamily: FN,
                fontSize: rp(8.5),
                color: active ? "#374151" : "#c4c4c4",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: rp(100),
                transition: "color 0.15s",
              }}>
                {it.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── 본문 스크롤 영역 ── */}
      <div style={{
        flex: 1,
        overflowY: "auto",
        padding: `${rp(16)}px ${rp(14)}px`,
        display: "flex",
        flexDirection: "column",
        gap: rp(14),
      }}>

        {/* 배지 행: 번호 · 타입 · 태그 · extraBadge */}
        <div style={{ display: "flex", alignItems: "center", gap: rp(6), flexWrap: "wrap" }}>
          {/* 번호 배지 */}
          <span style={{
            background: hexToRgba(tabAccentColor, 0.1),
            color: tabAccentColor,
            fontFamily: FM,
            fontSize: rp(9.5),
            fontWeight: 700,
            padding: `${rp(2)}px ${rp(8)}px`,
            borderRadius: rp(20),
          }}>
            {item.num}
          </span>
          {/* 타입 배지 */}
          <span style={{
            fontFamily: FN,
            fontSize: rp(9),
            color: item.typeColor,
            background: item.typeBg,
            padding: `${rp(2)}px ${rp(7)}px`,
            borderRadius: rp(20),
          }}>
            {item.typeLabel}
          </span>
          {/* 태그 배지 (Lifecycle 등) */}
          {item.tag && (
            <span style={{
              fontFamily: FN,
              fontSize: rp(9),
              color: item.tagColor ?? "#d97706",
              background: item.tagBg ?? "rgba(217,119,6,0.08)",
              padding: `${rp(2)}px ${rp(7)}px`,
              borderRadius: rp(20),
              border: `${px(0.5)}px dashed ${item.tagColor ?? "#d97706"}`,
            }}>
              {item.tag}
            </span>
          )}
          {/* 추가 배지 (1-Layer, 2-Layer, track 등) */}
          {item.extraBadge && (
            <span style={{
              fontFamily: FM,
              fontSize: rp(9),
              color: item.extraBadge.color,
              background: item.extraBadge.bg,
              padding: `${rp(2)}px ${rp(7)}px`,
              borderRadius: rp(20),
            }}>
              {item.extraBadge.label}
            </span>
          )}
        </div>

        {/* 제목 — 하단 실선 구분 (2.1 기준) */}
        <div style={{ borderBottom: `${px(2)}px solid #111`, paddingBottom: rp(7) }}>
          <p style={{
            fontFamily: FN,
            fontSize: rp(13),
            fontWeight: 700,
            color: "#0a0a0a",
            lineHeight: 1.35,
          }}>
            {item.title}
          </p>
        </div>

        {/* 슬라이드별 커스텀 콘텐츠 슬롯 (분기 안내 카드 등) */}
        {extraContent?.(item, selected)}

        {/* Description 섹션 */}
        <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
          <SectionLabel>Description</SectionLabel>
          <div style={{
            background: "#f8f9fa",
            borderRadius: rp(8),
            border: `${px(0.667)}px solid #e5e7eb`,
            padding: `${rp(10)}px ${rp(12)}px`,
          }}>
            <p style={{
              fontFamily: FN,
              fontSize: rp(10.5),
              color: "#374151",
              lineHeight: 1.75,
            }}>
              {item.description}
            </p>
          </div>
        </div>

        {/* Description 아래 / 주요 액션 위 커스텀 콘텐츠 슬롯 */}
        {midContent?.(item, selected)}

        {/* 주요 액션 및 로직 섹션 */}
        <div style={{ display: "flex", flexDirection: "column", gap: rp(8) }}>
          <SectionLabel>주요 액션 및 로직</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: rp(7) }}>
            {item.actions.map((action, i) => (
              <div key={i} style={{
                background: "#fff",
                border: `${px(0.667)}px solid #e8e8e8`,
                borderLeft: `${rp(3)}px solid ${item.accentColor}`,
                borderRadius: `0 ${rp(6)}px ${rp(6)}px 0`,
                padding: `${rp(9)}px ${rp(11)}px`,
                display: "flex",
                gap: rp(9),
                alignItems: "flex-start",
              }}>
                <span style={{
                  fontFamily: FM,
                  fontSize: rp(9.5),
                  color: item.accentColor,
                  flexShrink: 0,
                  marginTop: rp(1),
                  fontWeight: 700,
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p style={{
                  fontFamily: FN,
                  fontSize: rp(10.5),
                  color: "#374151",
                  lineHeight: 1.7,
                }}>
                  {action}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 상태 관리 / Lifecycle 배너 */}
        {item.stateManagement && (
          <div style={{
            background: "rgba(217,119,6,0.05)",
            border: `${px(0.667)}px dashed rgba(217,119,6,0.35)`,
            borderRadius: rp(8),
            padding: `${rp(10)}px ${rp(12)}px`,
            display: "flex",
            flexDirection: "column",
            gap: rp(5),
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: rp(6) }}>
              <div style={{
                width: rp(4),
                height: rp(4),
                borderRadius: "50%",
                background: "#d97706",
                flexShrink: 0,
              }} />
              <p style={{
                fontFamily: FN,
                fontSize: rp(9),
                fontWeight: 700,
                color: "#d97706",
                letterSpacing: "0.8px",
                textTransform: "uppercase" as const,
              }}>
                {item.stateLabel ?? "상태 관리 (State Management)"}
              </p>
            </div>
            {item.stateText && (
              <div style={{
                fontFamily: FN,
                fontSize: rp(10),
                color: "#92400e",
                lineHeight: 1.65,
              }}>
                {item.stateText}
              </div>
            )}
          </div>
        )}

        {/* 자동 전이 안내 배너 */}
        {item.note && (
          <div style={{
            background: "rgba(34,107,239,0.04)",
            border: `${px(0.667)}px dashed rgba(34,107,239,0.25)`,
            borderRadius: rp(8),
            padding: `${rp(9)}px ${rp(12)}px`,
            display: "flex",
            alignItems: "center",
            gap: rp(8),
          }}>
            <div style={{
              width: rp(5),
              height: rp(5),
              borderRadius: "50%",
              background: "#226bef",
              flexShrink: 0,
              boxShadow: `0 0 0 ${rp(2)}px rgba(34,107,239,0.15)`,
            }} />
            <p style={{
              fontFamily: FN,
              fontSize: rp(10),
              color: "#1d4ed8",
              lineHeight: 1.6,
            }}>
              {item.note}
            </p>
          </div>
        )}
      </div>

      {/* ── 하단 넘기기 네비게이션 (2.1 기준) ── */}
      <div style={{
        flexShrink: 0,
        borderTop: `${px(0.667)}px solid #e8e8e8`,
        background: "#fafafa",
        padding: `${rp(10)}px ${rp(12)}px`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        {/* 이전 버튼 */}
        <button
          onClick={() => canPrev && onSelect(selected - 1)}
          style={{
            padding: `${rp(6)}px ${rp(14)}px`,
            background: canPrev ? hexToRgba(tabAccentColor, 0.07) : "transparent",
            border: `${px(0.667)}px solid ${canPrev ? hexToRgba(tabAccentColor, 0.2) : "#e5e7eb"}`,
            borderRadius: rp(20),
            cursor: canPrev ? "pointer" : "default",
            opacity: canPrev ? 1 : 0.35,
            fontFamily: FN,
            fontSize: rp(10.5),
            color: canPrev ? tabAccentColor : "#9ca3af",
            transition: "all 0.15s",
            boxShadow: "none",
          }}
        >
          ← 이전
        </button>

        {/* 페이지 도트 인디케이터 */}
        <div style={{ display: "flex", gap: rp(5), alignItems: "center" }}>
          {items.map((_, i) => (
            <div
              key={i}
              onClick={() => onSelect(i)}
              style={{
                width: rp(6),
                height: rp(6),
                borderRadius: "50%",
                background: i === selected ? tabAccentColor : "#d1d5db",
                cursor: "pointer",
                transition: "background 0.15s",
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        {/* 다음 버튼 */}
        <button
          onClick={() => canNext && onSelect(selected + 1)}
          style={{
            padding: `${rp(6)}px ${rp(14)}px`,
            background: canNext ? hexToRgba(tabAccentColor, 0.07) : "transparent",
            border: `${px(0.667)}px solid ${canNext ? hexToRgba(tabAccentColor, 0.2) : "#e5e7eb"}`,
            borderRadius: rp(20),
            cursor: canNext ? "pointer" : "default",
            opacity: canNext ? 1 : 0.35,
            fontFamily: FN,
            fontSize: rp(10.5),
            color: canNext ? tabAccentColor : "#9ca3af",
            transition: "all 0.15s",
            boxShadow: "none",
          }}
        >
          다음 →
        </button>
      </div>
    </div>
  );
}