// Process_3_1_Slide.tsx
// "3.1. SR 등록" — 그룹 3 · A타입 단순 직렬
// 흐름: 시작 → 3.1.1(요청 입력) → 3.1.2(정보 자동 수집) → 3.1.3(저장·접수 완료) → 종료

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
    num: "3.1.1",
    title: "요청 정보 및 파일 입력",
    description:
      "일반 사용자가 ITSM 위젯이나 포털을 통해 서비스 요청의 제목과 내용을 작성하는 화면 기능입니다. 복잡한 '요청 유형' 선택란을 제거하여 사용자 경험(UX)을 극대화했습니다.",
    actions: [
      "요청 제목 및 상세 내용 텍스트 작성.",
      "오류 상황 파악을 위한 화면 캡처 이미지 또는 산출물(첨부파일) 업로드.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
  },
  {
    num: "3.1.2",
    title: "시스템 정보 자동 수집",
    description:
      "사용자 편의성을 높이고 추후 장애 분석에 활용하기 위해, 요청자의 기본 정보와 환경 데이터를 백그라운드에서 자동으로 추출하는 기능입니다.",
    actions: [
      "로그인 세션을 기반으로 요청자의 계정 정보(사용자명, 소속, 메일 등) 자동 매핑.",
      "User-Agent를 활용하여 접속 기기의 OS 및 브라우저 버전 정보 자동 수집.",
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
    num: "3.1.3",
    title: "요청 데이터 저장 및 접수 완료",
    description:
      "사용자가 입력한 정보와 시스템이 수집한 데이터를 병합하여 SR 데이터베이스에 최종 저장하고 티켓 접수를 완료하는 단계입니다.",
    actions: [
      "전체 수집 데이터를 병합하여 DB에 저장하고 고유한 요구(Ticket) ID 생성.",
      "데이터 무결성 보호를 위해 접수 완료 후 본문의 임의 수정 차단 (수정은 별도 프로세스를 통해서만 가능).",
    ],
    typeLabel: "백엔드",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Backend",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
    note: "등록 완료 직후 처리 담당자 자동 배정을 위한 AI 분류 로직 실행",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="일반 사용자"
      version="v1.0 - 2026.03.04"
      screen="SR 등록 위젯 / 사용자 포털 화면"
      description="사용자가 복잡한 분류 선택 없이 요청의 핵심 내용만 작성하면, 시스템이 백그라운드에서 사용자 및 기기 정보를 자동 추출·결합하여 최종 서비스 요청(SR) 티켓으로 접수합니다."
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

function FlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isBackend = item.tag === "Backend";

  // 비활성 — 범례 준수
  const inactiveBg  = isBackend ? "#f0f0f0" : "#fff";
  const borderStyle = isBackend ? "dashed" : "solid";

  // 활성 — screen: 그룹 ACCENT(에메랄드), backend: C_LIFECYCLE(주황)
  const activeBorder = isBackend ? C_LIFECYCLE : ACCENT;
  const activeBg     = isBackend ? "rgba(217,119,6,0.08)" : "rgba(16,185,129,0.07)";
  const activeGlow   = isBackend ? "rgba(217,119,6,0.12)" : "rgba(16,185,129,0.12)";

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? activeBg : inactiveBg,
        border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`,
        padding: `${cp(9)}px ${cp(18)}px`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
        cursor: "pointer", width: cp(200), boxSizing: "border-box",
        boxShadow: active ? `0 0 0 ${cp(3)}px ${activeGlow}` : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.04)`,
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
      <div style={{ display: "flex", gap: cp(4), alignItems: "center", justifyContent: "center" }}>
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
        }}>3.1 SR 등록</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        <FlowStart label="프로세스 시작" sub="3.1 SR 등록" />
        <ArrowDown />

        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown />

        <FlowEnd label="접수 완료" />
        <FlowAutoTransition label="이후 백그라운드에서 '3.2 티켓 접수 및 분류 (AI 기반)' 프로세스로 자동 전이" />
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

export default function Process_3_1_Slide() {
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
          3.1 SR 등록
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 서비스 요청(SR) 등록
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          일반 사용자가 직관적인 UI로 요청을 작성하면, 시스템이 필요한 환경 정보를 자동 수집하여 빠르고 정확하게 접수하는 프로세스입니다.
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
