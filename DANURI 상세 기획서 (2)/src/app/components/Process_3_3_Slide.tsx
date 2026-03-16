// Process_3_3_Slide.tsx
// "3.3. 담당자 배정" — 그룹 3 · A타입 단순 직렬
// 흐름: 시작 → 3.3.1(신규 티켓 조회) → 3.3.2(유형·추천 검토) → 3.3.3(담당자 할당) → 3.3.4(상태 업데이트·알림) → 종료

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
const ACCENT      = "#10b981";

// ★ 범례 색상 상수 (PROCESS_RULES.md §18)
const C_START     = "#226bef";
const C_END       = "#111";
const C_ARROW     = "#374151";
const C_DATA      = "#9ca3af";
const C_BORDER    = "#555";
const C_LIFECYCLE = "#d97706";

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    // ── 노드 1: 신규 티켓 상세 조회 (screen) ────────────────────────────────
    num: "3.3.1",
    title: "신규 티켓 상세 조회",
    description:
      "관리자나 담당자가 '미배정 티켓 목록'에서 신규 건을 클릭하여 본문 내용을 파악하고 배정 작업을 준비하는 진입 단계입니다.",
    actions: [
      "접수된 티켓의 제목, 본문, 첨부파일 등 원본 기록(요청 내용) 확인.",
      "화면 우측 또는 하단에 3.2 단계에서 생성된 'AI 분석/추천 위젯' 로드.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
  },
  {
    // ── 노드 2: 요청 유형 및 추천 정보 검토 (mixed) ────────────────────────
    num: "3.3.2",
    title: "요청 유형 및 추천 정보 검토",
    description:
      "본격적인 배정에 앞서, AI가 분류한 '요청 유형'이 실제 내용과 부합하는지 먼저 판단하고, 그에 따른 '추천 담당자'의 적합성을 단계적으로 검증합니다.",
    actions: [
      "[1차 검토] AI가 매핑한 '요청 유형(카테고리)' 확인 및 오분류 시 수동 보정.",
      "[2차 검토] 확정된 요청 유형을 기반으로 표출된 '추천 담당자/그룹' 리스트의 적절성 판단.",
    ],
    typeLabel: "화면 + 백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
    note: "요청 유형을 수동으로 변경할 경우, 그에 맞춰 추천 담당자 목록도 실시간으로 재로드(백엔드 갱신)됩니다.",
  },
  {
    // ── 노드 3: 최종 담당자 할당 — 권한별 분기 (screen) ────────────────────
    num: "3.3.3",
    title: "최종 담당자 할당",
    description:
      "검토를 마친 후, 시스템 접속자의 권한 등급에 따라 최종적으로 업무를 수행할 실무자를 확정하고 지정하는 액션 단계입니다.",
    actions: [
      "총괄 관리자: 프로젝트 소속 멤버 전체를 조회하고, 추천 담당자 또는 직접 판단한 실무자에게 티켓을 자유롭게 배정.",
      "업무 담당자: 타인 지정 권한이 없으므로, 추천을 참고하여 본인 스스로 업무를 가져오는 '내게 배정(Self-Assign)' 기능만 수행.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
    extraBadge: { label: "권한별 분기", color: "#0d9488", bg: "rgba(13,148,136,0.1)" },
  },
  {
    // ── 노드 4: 상태 업데이트 및 알림 (lifecycle) ───────────────────────────
    num: "3.3.4",
    title: "상태 업데이트 및 알림",
    description:
      "담당자가 확정되면 티켓의 상태가 변경되고, 실제 작업자에게 업무 시작을 알리는 생애주기 전환점입니다.",
    actions: [
      "DB 상의 티켓 상태를 '신규 접수(미배정)'에서 '배정 완료(처리 중)'로 업데이트.",
      "새롭게 배정된 담당자에게 업무 할당 안내 알림(메신저/이메일) 즉시 발송.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Lifecycle",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
    stateManagement: true,
    stateLabel: "배정 완료 (Assigned)",
    stateText:
      "책임 소재가 명확해지고 본격적인 SLA(서비스 수준 협약) 처리 목표 시간이 카운트되기 시작합니다.",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="시스템 관리자(총괄), 업무 담당자"
      version="v1.0 - 2026.03.04"
      screen="티켓 상세 화면 / AI 추천 위젯"
      description="접수된 신규 티켓의 상세 내용을 확인하고, 시스템이 제안한 '요청 유형'과 '담당자'가 적절한지 1, 2차로 검증합니다. 이후 접속자의 권한(총괄 관리자 vs 일반 담당자)에 따라 본인 또는 타인에게 업무를 최종 할당하여 처리를 시작합니다."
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
        maxWidth: cp(380),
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
 *   Lifecycle tag  → bg #f0f0f0, border dashed #555
 *   screen / mixed → bg #fff,    border solid  #555
 *
 * 활성:
 *   Lifecycle      → C_LIFECYCLE (#d97706)
 *   screen         → C_START (#226bef)  ← screen 노드는 파랑
 *   mixed          → ACCENT (#10b981)   ← 그룹 에메랄드
 */
function FlowNode({
  item, active, onClick,
}: { item: RpItem; active: boolean; onClick: () => void }) {
  const isLifecycle = item.tag === "Lifecycle";
  const isMixed     = item.typeLabel?.includes("+");

  const inactiveBg   = isLifecycle ? "#f0f0f0" : "#fff";
  const borderStyle  = isLifecycle ? "dashed"  : "solid";
  const activeBorder = isLifecycle
    ? C_LIFECYCLE
    : isMixed
      ? ACCENT
      : C_START;
  const activeBg     = isLifecycle
    ? "rgba(217,119,6,0.08)"
    : isMixed
      ? "rgba(16,185,129,0.07)"
      : "rgba(34,107,239,0.07)";
  const activeGlow   = isLifecycle
    ? "rgba(217,119,6,0.12)"
    : isMixed
      ? "rgba(16,185,129,0.12)"
      : "rgba(34,107,239,0.12)";

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? activeBg : inactiveBg,
        border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`,
        padding: `${cp(9)}px ${cp(18)}px`,
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: cp(3),
        cursor: "pointer", width: cp(200), boxSizing: "border-box",
        boxShadow: active
          ? `0 0 0 ${cp(3)}px ${activeGlow}`
          : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`,
        transition: "all 0.18s ease",
      }}
    >
      <p style={{
        fontFamily: FN, fontSize: cp(11), fontWeight: 700,
        color: active ? activeBorder : "#111",
        textAlign: "center", lineHeight: 1.3, transition: "color 0.18s",
        whiteSpace: "nowrap",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(4), alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), color: C_DATA }}>{item.num}</span>

        {/* Lifecycle 태그 */}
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

        {/* mixed 뱃지 (tag 없을 때) */}
        {isMixed && !item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7.5), color: ACCENT,
            background: "rgba(16,185,129,0.1)",
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            화면+백엔드
          </span>
        )}

        {/* extraBadge (권한별 분기 등) */}
        {item.extraBadge && (
          <span style={{
            fontFamily: FN, fontSize: cp(7.5),
            color: item.extraBadge.color,
            background: item.extraBadge.bg,
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            {item.extraBadge.label}
          </span>
        )}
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
        }}>3.3 담당자 배정</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="프로세스 시작" sub="3.3 담당자 배정" />
        <ArrowDown />

        {/* ② 3.3.1 신규 티켓 상세 조회 (screen) */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        {/* ③ 3.3.2 요청 유형 및 추천 정보 검토 (mixed) */}
        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        {/* ④ 3.3.3 최종 담당자 할당 — 권한별 분기 (screen) */}
        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown />

        {/* ⑤ 3.3.4 상태 업데이트 및 알림 (lifecycle) */}
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />

        {/* ⑥ 종료 */}
        <FlowEnd label="배정 완료 및 처리 대기" />
        <FlowAutoTransition label="이후 실제 업무 처리를 수행하는 4.1 변경/작업 수행 단계(또는 티켓 처리 프로세스)로 이동" />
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

export default function Process_3_3_Slide() {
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
          3.3 담당자 배정
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 티켓 검토 및 담당자 확정
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          AI가 분석한 요청 유형과 추천 담당자를 검토한 후, 사용자 권한에 맞게 최종 처리 담당자를 확정하는 프로세스입니다.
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
