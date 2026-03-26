// ProcessL3FlowSlide.tsx
// L3 전용 플로우차트 슬라이드 베이스 컴포넌트
// — FlowNode, FlowStart, FlowEnd, ArrowDown, cp(), hexToRgba() 공통 export
// — L3Node[], Branch[] 데이터 기반 자동 렌더링 (parallelGroup / isExit 지원)

import React, { useState, useEffect } from "react";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";
import { ProcessRightPanel, rpTypeMeta, RpItem, RpType } from "./ProcessRightPanel";

/* ── Scale & Fonts (exported for sub-slides) ─────────────────────── */
export const S = 2.65;
const _LP = S * 0.78;
export const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
export const FN = "'Noto Sans KR', sans-serif";
export const FM = "'Monaco', 'Menlo', 'Consolas', monospace";
export function px(n: number) { return Math.round(n * S); }
export function lp(n: number) { return Math.round(n * _LP); }
export function rp(n: number) { return Math.round(n * S * 0.612); }
export function cp(n: number) { return Math.round(n * S * 0.60); }
export function hexToRgba(hex: string, alpha: number): string {
  try {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  } catch { return `rgba(34,107,239,${alpha})`; }
}
export type { RpType };

/* ── Types ──────────────────────────────────────────────────────────── */

export interface Branch {
  /** 분기 조건 레이블 (예: "보정 완료", "이의 제기") */
  condition: string;
  /** 다음 노드 ID 또는 L2 번호 */
  nextId: string;
  /** 다음 노드 제목 (없으면 nextId 표시) */
  nextLabel?: string;
  /** true이면 현재 L2를 벗어나는 분기 — 점선 + 회색으로 표시 */
  isExit?: boolean;
}

export interface L3Node {
  id: string;
  title: string;
  /** 행위자: "시스템", "처리 담당자", "고객사" 등 */
  actor: string;
  type: RpType;
  /** 같은 값을 가진 연속 노드들은 가로로 렌더링 */
  parallelGroup?: string;
  /** 이 노드가 실행되는 조건 (이전 노드에서 온다) */
  trigger?: string;
  /** 핵심 액션 (비즈니스 언어, 1~2문장) */
  action: string;
  /** 분기 목록 */
  branches: Branch[];
  note?: string;
}

export interface L3FlowSlideProps {
  group: string;
  l2Num: string;
  l2Title: string;
  accentColor: string;
  nodes: L3Node[];
  /** 브레드크럼 그룹명 예: "3. 인시던트/요청(SR) 관리" */
  breadcrumbGroup: string;
  /** 슬라이드 제목 예: "3.3. 티켓 분류 상세" */
  slideTitle: string;
  /** 슬라이드 부제 예: "— 티켓 분류·보정·이력 저장 플로우" */
  slideSubtitle?: string;
  /** 서브 캡션 바 한 줄 요약 */
  caption: string;
  /** 좌측 패널 — 행위자 */
  leftSubject: string;
  /** 좌측 패널 — 주요 화면 */
  leftScreen: string;
  /** 좌측 패널 — 상세 설명 */
  leftDescription: string;
  /** 좌측 패널 — 버전 */
  leftVersion: string;
  /** 플로우 시작 라벨 */
  flowStartLabel: string;
  /** 플로우 시작 서브 (선택) */
  flowStartSub?: string;
  /** 플로우 종료 라벨 */
  flowEndLabel: string;
  /** L2로 복귀 콜백 (ProcessViewer에서 주입) */
  onBack?: () => void;
}

/* ── Shared UI primitives (exported) ────────────────────────────── */

export function Divider() {
  return (
    <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />
  );
}

export function ArrowDown() {
  return (
    <div style={{ height: cp(22), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width={cp(12)} height={cp(22)} viewBox="0 0 12 22" fill="none">
        <line x1="6" y1="0" x2="6" y2="14" stroke="#374151" strokeWidth="2.5" />
        <path d="M2 10L6 21L10 10" fill="#374151" />
      </svg>
    </div>
  );
}

export function FlowStart({ label, sub, accentColor }: { label: string; sub?: string; accentColor: string }) {
  return (
    <div style={{
      borderRadius: 9999,
      background: accentColor,
      padding: `${cp(11)}px ${cp(28)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      minWidth: cp(170), flexShrink: 0,
      boxShadow: `0 ${cp(3)}px ${cp(12)}px ${hexToRgba(accentColor, 0.25)}`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(13), fontWeight: 700, color: "white", whiteSpace: "nowrap", margin: 0 }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9.5), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap", margin: 0 }}>{sub}</p>}
    </div>
  );
}

export function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: "#111",
      padding: `${cp(11)}px ${cp(28)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
      minWidth: cp(170), flexShrink: 0,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(13), fontWeight: 700, color: "white", whiteSpace: "nowrap", margin: 0 }}>{label}</p>
    </div>
  );
}

export function FlowNode({
  node, accentColor, active, onClick, compact,
}: {
  node: L3Node; accentColor: string; active: boolean; onClick: () => void; compact?: boolean;
}) {
  const isBackend = node.type === "backend";
  const borderColor = active ? accentColor : (isBackend ? "#888" : "#555");
  const bg = active
    ? hexToRgba(accentColor, 0.07)
    : (isBackend ? "#f0f0f0" : "#fff");

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: bg,
        border: `${cp(1.5)}px solid ${borderColor}`,
        padding: compact ? `${cp(9)}px ${cp(14)}px` : `${cp(11)}px ${cp(22)}px`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
        cursor: "pointer", flexShrink: 0,
        minWidth: compact ? cp(120) : cp(190),
        maxWidth: compact ? cp(160) : cp(260),
        boxShadow: active
          ? `0 0 0 ${cp(3)}px ${hexToRgba(accentColor, 0.12)}`
          : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
        transition: "all 0.18s ease",
      }}
    >
      <p style={{
        fontFamily: FN,
        fontSize: compact ? cp(10) : cp(12),
        fontWeight: 700,
        color: active ? accentColor : "#111",
        textAlign: "center",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        maxWidth: "100%",
        transition: "color 0.18s",
        margin: 0,
      }}>
        {node.title}
      </p>
      <span style={{ fontFamily: FM, fontSize: cp(9), color: "#9ca3af" }}>{node.id}</span>
    </div>
  );
}

/* ── Node grouping ───────────────────────────────────────────────── */

type NodeGroup = { nodes: L3Node[]; isParallel: boolean };

function groupNodes(nodes: L3Node[]): NodeGroup[] {
  const result: NodeGroup[] = [];
  let i = 0;
  while (i < nodes.length) {
    const node = nodes[i];
    if (!node.parallelGroup) {
      result.push({ nodes: [node], isParallel: false });
      i++;
    } else {
      const pgid = node.parallelGroup;
      const group: L3Node[] = [];
      while (i < nodes.length && nodes[i].parallelGroup === pgid) {
        group.push(nodes[i]);
        i++;
      }
      result.push({ nodes: group, isParallel: true });
    }
  }
  return result;
}

/* ── Branch transition label (between node groups) ───────────────── */

function BranchTransition({
  branches, accentColor,
}: { branches: Branch[]; accentColor: string }) {
  if (branches.length === 0) return null;

  // Single internal branch → simple label
  if (branches.length === 1 && !branches[0].isExit) {
    return (
      <div style={{
        background: hexToRgba(accentColor, 0.05),
        border: `${cp(1)}px dashed ${hexToRgba(accentColor, 0.3)}`,
        borderRadius: cp(8),
        padding: `${cp(5)}px ${cp(18)}px`,
        flexShrink: 0,
      }}>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: accentColor }}>
          {branches[0].condition}
        </span>
      </div>
    );
  }

  // Multiple branches → diamond split indicator
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(4), flexShrink: 0,
    }}>
      {/* Diamond */}
      <div style={{
        width: cp(18), height: cp(18),
        background: hexToRgba(accentColor, 0.1),
        border: `${cp(1.5)}px solid ${accentColor}`,
        transform: "rotate(45deg)",
        flexShrink: 0,
      }} />
      {/* Conditions */}
      <div style={{ display: "flex", flexDirection: "row", gap: cp(8), alignItems: "center" }}>
        {branches.map((b, i) => (
          <span key={i} style={{
            fontFamily: FN, fontSize: cp(9),
            color: b.isExit ? "#9ca3af" : accentColor,
            background: b.isExit ? "#f9fafb" : hexToRgba(accentColor, 0.06),
            border: `${cp(0.8)}px ${b.isExit ? "dashed" : "solid"} ${b.isExit ? "#d1d5db" : hexToRgba(accentColor, 0.25)}`,
            borderRadius: cp(20), padding: `${cp(2)}px ${cp(8)}px`,
          }}>
            {b.condition}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Center Panel ────────────────────────────────────────────────── */

function CenterPanel({
  nodes, accentColor, selectedIdx, onSelect,
  flowStartLabel, flowStartSub, flowEndLabel,
}: {
  nodes: L3Node[];
  accentColor: string;
  selectedIdx: number;
  onSelect: (i: number) => void;
  flowStartLabel: string;
  flowStartSub?: string;
  flowEndLabel: string;
}) {
  const groups = groupNodes(nodes);

  // Build flatIdx map: node.id → index in nodes[]
  const flatIdx = new Map<string, number>();
  nodes.forEach((n, i) => flatIdx.set(n.id, i));

  return (
    <div style={{
      flex: 1, minWidth: 0,
      display: "flex", flexDirection: "column",
      alignItems: "center",
      justifyContent: groups.length <= 4 ? "center" : "flex-start",
      padding: `${cp(18)}px ${cp(14)}px`,
      gap: 0,
      overflowY: "auto",
    }}>
      {/* ── FlowStart ── */}
      <FlowStart label={flowStartLabel} sub={flowStartSub} accentColor={accentColor} />
      <ArrowDown />

      {/* ── Node groups ── */}
      {groups.map((group, gi) => {
        const isLast = gi === groups.length - 1;

        if (group.isParallel) {
          return (
            <React.Fragment key={gi}>
              <div style={{ display: "flex", flexDirection: "row", gap: cp(12), alignItems: "stretch" }}>
                {group.nodes.map((node) => {
                  const ni = flatIdx.get(node.id) ?? 0;
                  return (
                    <FlowNode
                      key={node.id}
                      node={node}
                      accentColor={accentColor}
                      active={ni === selectedIdx}
                      onClick={() => onSelect(ni)}
                      compact
                    />
                  );
                })}
              </div>
              {!isLast && <ArrowDown />}
            </React.Fragment>
          );
        }

        // Solo node
        const node = group.nodes[0];
        const ni = flatIdx.get(node.id) ?? 0;
        // Show transition label between this node and next group
        const hasBranches = node.branches.length > 0;

        return (
          <React.Fragment key={gi}>
            <FlowNode
              node={node}
              accentColor={accentColor}
              active={ni === selectedIdx}
              onClick={() => onSelect(ni)}
            />
            {!isLast && (
              <>
                {hasBranches ? (
                  <>
                    <ArrowDown />
                    <BranchTransition branches={node.branches} accentColor={accentColor} />
                    <ArrowDown />
                  </>
                ) : (
                  <ArrowDown />
                )}
              </>
            )}
          </React.Fragment>
        );
      })}

      {/* ── FlowEnd ── */}
      <ArrowDown />
      <FlowEnd label={flowEndLabel} />
    </div>
  );
}

/* ── L3Node → RpItem conversion ─────────────────────────────────── */

function nodeToRpItem(node: L3Node, accentColor: string): RpItem {
  const meta = rpTypeMeta(node.type);
  return {
    num: node.id,
    title: node.title,
    description: node.trigger
      ? `실행 조건: ${node.trigger}`
      : `행위자: ${node.actor}`,
    actions: [node.action],
    typeLabel: meta.label,
    typeColor: meta.color,
    typeBg: meta.bg,
    accentColor,
    tag: node.actor,
    note: node.note,
  };
}

/* ── Branch detail section (ProcessRightPanel midContent) ─────────── */

function BranchDetail({ node, accentColor }: { node: L3Node; accentColor: string }) {
  if (node.branches.length === 0) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
      {/* Section label */}
      <p style={{
        fontFamily: FN, fontSize: rp(9), fontWeight: 700,
        color: "#9ca3af", letterSpacing: "1px",
        textTransform: "uppercase" as const, margin: 0,
      }}>
        분기 조건
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
        {node.branches.map((b, i) => (
          <div
            key={i}
            style={{
              background: b.isExit ? "#f9fafb" : hexToRgba(accentColor, 0.04),
              border: `${px(0.667)}px ${b.isExit ? "dashed" : "solid"} ${b.isExit ? "#d1d5db" : hexToRgba(accentColor, 0.22)}`,
              borderRadius: rp(7),
              padding: `${rp(8)}px ${rp(10)}px`,
              display: "flex", alignItems: "flex-start", gap: rp(7),
            }}
          >
            <span style={{
              fontFamily: FM, fontSize: rp(10), flexShrink: 0,
              color: b.isExit ? "#9ca3af" : accentColor,
              marginTop: rp(1),
            }}>
              {b.isExit ? "↗" : "→"}
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: rp(2) }}>
              <span style={{
                fontFamily: FN, fontSize: rp(10), fontWeight: 700,
                color: b.isExit ? "#9ca3af" : "#374151",
              }}>
                [{b.condition}]
              </span>
              <span style={{
                fontFamily: FN, fontSize: rp(9.5),
                color: b.isExit ? "#9ca3af" : "#6b7280",
              }}>
                → {b.nextLabel ?? b.nextId}
                {b.isExit && <span style={{ color: "#d1d5db" }}> (현재 L2 종료)</span>}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main Component ──────────────────────────────────────────────── */

export function ProcessL3FlowSlide({
  breadcrumbGroup,
  slideTitle,
  slideSubtitle,
  caption,
  accentColor,
  nodes,
  leftSubject,
  leftScreen,
  leftDescription,
  leftVersion,
  flowStartLabel,
  flowStartSub,
  flowEndLabel,
  onBack,
}: L3FlowSlideProps) {
  const [selected, setSelected] = useState(0);

  // Keyboard: ArrowLeft / ArrowRight navigate RpItem tabs
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        e.stopImmediatePropagation();
        setSelected((p) => Math.min(p + 1, nodes.length - 1));
      } else if (e.key === "ArrowLeft") {
        e.stopImmediatePropagation();
        setSelected((p) => Math.max(p - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [nodes.length]);

  const items: RpItem[] = nodes.map((n) => nodeToRpItem(n, accentColor));

  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#fff",
      display: "flex", flexDirection: "column",
      overflow: "hidden",
      fontFamily: FP,
    }}>

      {/* ── 헤더 (브레드크럼 바) ── */}
      <div style={{
        display: "flex", alignItems: "center", gap: px(6),
        padding: `${px(10)}px ${px(18)}px ${px(4)}px`,
        borderBottom: `${px(0.5)}px solid #e5e7eb`,
        flexShrink: 0,
      }}>
        {onBack && (
          <button
            onClick={onBack}
            style={{
              display: "flex", alignItems: "center", gap: px(4),
              background: hexToRgba(accentColor, 0.07),
              border: `${px(0.8)}px solid ${hexToRgba(accentColor, 0.2)}`,
              borderRadius: px(6),
              padding: `${px(3)}px ${px(8)}px`,
              cursor: "pointer",
              fontFamily: FN, fontSize: px(4.5), color: accentColor,
              fontWeight: 600, marginRight: px(4),
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = hexToRgba(accentColor, 0.13);
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = hexToRgba(accentColor, 0.07);
            }}
          >
            ← 뒤로
          </button>
        )}
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#9ca3af" }}>Menu Structure</span>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#d1d5db" }}>&gt;</span>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#9ca3af" }}>{breadcrumbGroup}</span>
        <span style={{ fontFamily: FN, fontSize: px(5), color: "#d1d5db" }}>&gt;</span>
        <span style={{ fontFamily: FN, fontSize: px(5.5), fontWeight: 700, color: accentColor }}>{slideTitle}</span>
        {slideSubtitle && (
          <span style={{ fontFamily: FN, fontSize: px(5), color: "#6b7280", marginLeft: px(4) }}>
            {slideSubtitle}
          </span>
        )}
      </div>

      {/* ── 서브 캡션 바 ── */}
      <div style={{
        padding: `${px(5)}px ${px(18)}px`,
        background: hexToRgba(accentColor, 0.04),
        borderBottom: `${px(0.5)}px solid ${hexToRgba(accentColor, 0.12)}`,
        flexShrink: 0,
      }}>
        <p style={{ fontFamily: FN, fontSize: px(4.2), color: "#374151", lineHeight: 1.55, margin: 0 }}>
          {caption}
        </p>
      </div>

      {/* ── 3-패널 영역 ── */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>

        {/* 좌측 패널 */}
        <ProcessLeftPanel
          subject={leftSubject}
          screen={leftScreen}
          description={leftDescription}
          version={leftVersion}
        >
          <LpStandardLegend />
        </ProcessLeftPanel>

        <Divider />

        {/* 센터 패널 — 플로우차트 */}
        <CenterPanel
          nodes={nodes}
          accentColor={accentColor}
          selectedIdx={selected}
          onSelect={setSelected}
          flowStartLabel={flowStartLabel}
          flowStartSub={flowStartSub}
          flowEndLabel={flowEndLabel}
        />

        <Divider />

        {/* 우측 패널 — L3 세부 정의 */}
        <ProcessRightPanel
          items={items}
          selected={selected}
          onSelect={setSelected}
          tabAccentColor={accentColor}
          midContent={(_item, idx) => (
            <BranchDetail node={nodes[idx]} accentColor={accentColor} />
          )}
        />
      </div>
    </div>
  );
}
