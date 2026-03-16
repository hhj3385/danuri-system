// Process_4_3_Slide.tsx
// "4.3. 변경 작업 수행 및 이력 관리" — 그룹 4 · C타입 혼합
// 흐름: 시작 → 4.3.1(이력 활성화·Backend) → 4.3.2(작업 수행·mixed)
//        → 4.3.3(루프백 수용·Lifecycle) → 4.3.4(완료 선언·screen) → 종료
// 특수: 4.3.3 왼쪽에 "4.4에서 루프백" 진입 화살표 표시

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

// ★ 그룹 4 ACCENT — #f59e0b (앰버)
const ACCENT      = "#f59e0b";

// ★ 범례 색상 (PROCESS_RULES.md §18)
const C_START     = "#226bef";
const C_END       = "#111";
const C_ARROW     = "#374151";
const C_DATA      = "#9ca3af";
const C_BORDER    = "#555";
const C_LIFECYCLE = "#d97706";

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    num: "4.3.1",
    title: "변경 이력 영역 활성화 및 자동 기록",
    description:
      "4.2 단계에서 최종 승인이 떨어지면, 시스템이 해당 티켓의 처리 이력 영역을 활성화하고 작업 착수 기반을 마련합니다.",
    actions: [
      "신규 접수, 담당자 지정 일시, 승인 일시 등 조건에 따라 달라지는 '기본 기록 이력'을 DB에 자동 저장 (시스템 스냅샷).",
      "담당자에게 작업 시작 가능 알림 발송 및 티켓 상태를 '처리 중'으로 전환.",
    ],
    typeLabel: "백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_BORDER,
    tag: "Backend",
    tagColor: "#6b7280",
    tagBg: "rgba(107,114,128,0.1)",
  },
  {
    num: "4.3.2",
    title: "실제 변경 작업 수행 및 단방향 메모",
    description:
      "담당자가 실제 조치를 수행하며, 진행 상황이나 특이사항을 타임스탬프와 함께 조작 불가능한 단방향 메모로 남깁니다.",
    actions: [
      "변경 작업에 대한 진행 사항 및 특이 사항을 '단방향 메모' 형태로 입력.",
      "등록 시 작성자와 타임스탬프가 강제 매핑되며, 등록된 메모는 절대 수정/삭제 불가 처리 (DB 원본 기록 보장).",
    ],
    typeLabel: "화면 + 백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
    tag: "Append-only (Source of Truth)",
    tagColor: ACCENT,
    tagBg: "rgba(245,158,11,0.1)",
  },
  {
    num: "4.3.3",
    title: "테스트 반려 수용 및 재작업 (Loop-back)",
    description:
      "다음 단계(4.4 테스트)에서 결함으로 인해 반려(루프백)되었을 때 이를 수용하고, 추가 수정 내역을 이력에 이어 붙이는 방어 체계입니다.",
    actions: [
      "4.4에서 루프백 유입 시, 반려 사유와 시간을 진행 사항 이력에 자동 표출.",
      "담당자가 재작업을 수행한 후, 추가 조치 내역을 새로운 단방향 메모(4.3.2)로 등록하도록 유도.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "루프백 수용",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.1)",
  },
  {
    num: "4.3.4",
    title: "작업 완료 선언 및 상태 전이",
    description:
      "예정된 작업(또는 재작업)이 물리적으로 끝났음을 담당자가 시스템에 선언하고 검증 단계로 넘기는 단계입니다.",
    actions: [
      "작업 산출물 및 소스 이관 내역(버전 등) 최종 등록 및 [완료 보고] 버튼 클릭.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
    stateManagement: true,
    stateLabel: "작업 수행 완료 (Pending Verification)",
    stateText:
      "실무자의 작업이 종료되었으며, 티켓 생애 주기가 객관적인 검증을 받는 '4.4 테스트 및 검증' 대기 상태로 넘어갑니다.",
  },
];

// ─── 진행 사항 이력 (4.3.2) ───────────────────────────────────────────────────

const PROGRESS_HISTORY_ITEMS = [
  { label: "단방향 메모" },
  { label: "타임스탬프/작성자" },
];

// ─── 테스트 이력 (4.3.3) ─────────────────────────────────────────────────────

const TEST_HISTORY_ITEMS = [
  { label: "테스트 완료 일시" },
  { label: "변경 결과 작성 일시", state: "완료", stateColor: "#10b981" },
  { label: "타임스탬프/작성자" },
];

// ─── 배포 이력 (4.3.4) ───────────────────────────────────────────────────────

const DEPLOY_HISTORY_ITEMS = [
  { label: "배포 예정 일시" },
  { label: "배포 일시", state: "종료", stateColor: "#6b7280" },
  { label: "타임스탬프/작성자" },
];

// ─── 공용 심플 이력 테이블 카드 ───────────────────────────────────────────────

function SimpleHistoryCard({
  title,
  subtitle,
  items,
  accentColor = "#6b7280",
}: {
  title: string;
  subtitle: string;
  items: { label: string; state?: string; stateColor?: string }[];
  accentColor?: string;
}) {
  return (
    <div style={{
      border: `${cp(0.8)}px solid ${accentColor}30`,
      borderRadius: cp(8),
      overflow: "hidden",
    }}>
      {/* 헤더 */}
      <div style={{
        background: `${accentColor}0d`,
        borderBottom: `${cp(0.8)}px solid ${accentColor}22`,
        padding: `${cp(5)}px ${cp(10)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        <svg width={cp(11)} height={cp(11)} viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6.5" stroke={accentColor} strokeWidth="1.5" />
          <path d="M8 4.5V8.5L10.5 10" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), fontWeight: 700, color: accentColor }}>
          {title}
        </span>
        <span style={{
          fontFamily: FN, fontSize: cp(7.5), color: accentColor,
          background: `${accentColor}18`, borderRadius: cp(20),
          padding: `${cp(1)}px ${cp(6)}px`, marginLeft: "auto", whiteSpace: "nowrap",
        }}>
          {subtitle}
        </span>
      </div>
      {/* 테이블 */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>
          {items.map((row, i) => (
            <tr key={i} style={{ borderBottom: i < items.length - 1 ? `${cp(0.5)}px solid #f3f4f6` : undefined }}>
              <td style={{
                fontFamily: FN, fontSize: cp(9.5), color: "#374151",
                padding: `${cp(5)}px ${cp(10)}px`,
              }}>
                {row.label}
              </td>
              <td style={{ padding: `${cp(5)}px ${cp(10)}px`, textAlign: "right" }}>
                {row.state && (
                  <span style={{
                    fontFamily: FM, fontSize: cp(7.5),
                    color: row.stateColor ?? "#6b7280",
                    background: `${row.stateColor ?? "#6b7280"}18`,
                    padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
                    whiteSpace: "nowrap",
                  }}>
                    {row.state}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── RightPanel extraContent (4.3.1 선택 시) ─────────────────────────────────

const BASE_HISTORY_ITEMS: { label: string; state?: string; stateColor?: string }[] = [
  { label: "등록 일시",               state: "신규 접수", stateColor: "#6b7280" },
  { label: "담당자 지정 일시",         state: "작업중",   stateColor: "#226bef" },
  { label: "담당자 이관 사유" },
  { label: "요청 유형 재할당" },
  { label: "요청 반려 일시 및 사유",   state: "반려",     stateColor: "#dc2626" },
  { label: "계획 작성 일시",           state: "검토중",   stateColor: "#9ca3af" },
  { label: "승인 일시",               state: "처리중",   stateColor: "#10b981" },
];

function HistoryExtraContent(): React.ReactNode {
  return (
    <div style={{
      background: "rgba(245,158,11,0.03)",
      border: `${cp(0.8)}px solid rgba(245,158,11,0.25)`,
      borderRadius: cp(8),
      overflow: "hidden",
    }}>
      {/* 카드 헤더 */}
      <div style={{
        background: "rgba(245,158,11,0.08)",
        borderBottom: `${cp(0.8)}px solid rgba(245,158,11,0.2)`,
        padding: `${cp(6)}px ${cp(10)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        {/* 시계 아이콘 */}
        <svg width={cp(12)} height={cp(12)} viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6.5" stroke="#f59e0b" strokeWidth="1.5" />
          <path d="M8 4.5V8.5L10.5 10" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), fontWeight: 700, color: "#b45309" }}>
          기본 기록 이력
        </span>
        <span style={{
          fontFamily: FN, fontSize: cp(7.5), color: "#92400e",
          background: "rgba(245,158,11,0.15)", borderRadius: cp(20),
          padding: `${cp(1)}px ${cp(6)}px`, marginLeft: "auto", whiteSpace: "nowrap",
        }}>
          조건에 따라 달라지며 자동 기록
        </span>
      </div>
      {/* 항목 목록 */}
      <div style={{ padding: `${cp(8)}px ${cp(10)}px`, display: "flex", flexDirection: "column", gap: cp(5) }}>
        {BASE_HISTORY_ITEMS.map((item, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: cp(7),
            padding: `${cp(4)}px ${cp(8)}px`,
            background: "#fff",
            border: `${cp(0.6)}px solid #f0f0f0`,
            borderLeft: `${cp(2.5)}px solid ${item.stateColor ?? "#e5e7eb"}`,
            borderRadius: `0 ${cp(5)}px ${cp(5)}px 0`,
          }}>
            {/* 불릿 */}
            <div style={{
              width: cp(4), height: cp(4), borderRadius: "50%",
              background: item.stateColor ?? "#d1d5db", flexShrink: 0,
            }} />
            <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#374151", flex: 1 }}>
              {item.label}
            </span>
            {item.state && (
              <span style={{
                fontFamily: FM, fontSize: cp(7.5),
                color: item.stateColor,
                background: `${item.stateColor}18`,
                padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
                whiteSpace: "nowrap", flexShrink: 0,
              }}>
                {item.state}
              </span>
            )}
          </div>
        ))}
        {/* 하단 안내 */}
        <p style={{
          fontFamily: FN, fontSize: cp(8.5), color: "#9ca3af",
          marginTop: cp(3), lineHeight: 1.55,
          borderTop: `${cp(0.6)}px dashed #e5e7eb`, paddingTop: cp(6),
        }}>
          위 항목들은 티켓의 상태 변화 시 시스템이 자동으로 DB에 스냅샷 저장합니다. 수동 편집 불가.
        </p>
      </div>
    </div>
  );
}

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="업무 담당자 (운영/개발 실무자) 및 시스템"
      version="v1.0 - 2026.03.04"
      screen="티켓 상세 화면 (처리 내역 및 이력 탭)"
      description="본격적인 변경 작업이 진행되는 메인 작업장입니다. 담당자가 남기는 조치 내용(단방향 메모)뿐만 아니라, 티켓의 상태 변화(승인, 담당자 변경 등)에 따른 '기본 이력'이 시스템에 의해 자동으로 박제됩니다. 이후 검증 단계에서 결함이 발견될 경우, 이 단계로 루프백되어 추가 기록을 남기며 작업을 반복합니다."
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
        maxWidth: cp(420),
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

function FlowNode({ item, active, onClick }: {
  item: RpItem; active: boolean; onClick: () => void;
}) {
  const isLifecycle = item.tag?.startsWith("루프백") || item.tag?.startsWith("Lifecycle");
  const isMixed     = item.typeLabel?.includes("+");

  const inactiveBg  = isLifecycle ? "#f0f0f0" : "#fff";
  const borderStyle = isLifecycle ? "dashed"  : "solid";
  const activeBorder = isLifecycle ? C_LIFECYCLE : isMixed ? ACCENT : C_START;
  const activeBg    = isLifecycle
    ? "rgba(217,119,6,0.08)"
    : isMixed
      ? "rgba(245,158,11,0.07)"
      : "rgba(34,107,239,0.07)";
  const activeGlow  = isLifecycle
    ? "rgba(217,119,6,0.12)"
    : isMixed
      ? "rgba(245,158,11,0.12)"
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
        {item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7),
            color: item.tagColor ?? C_LIFECYCLE,
            background: item.tagBg ?? "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
            whiteSpace: "nowrap",
          }}>
            {item.tag}
          </span>
        )}
        {isMixed && !item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7.5), color: ACCENT,
            background: "rgba(245,158,11,0.1)",
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            화면+백엔드
          </span>
        )}
      </div>
    </div>
  );
}

// ─── 4.4→4.3.3 루프백 수용 화살표 (노드 오른쪽에서 진입) ──────────────────
//
//  SVG 좌표계:
//    컨테이너: width=NODE_W, height=LH, position:relative
//    SVG: width=RW (오른쪽 확장), position absolute left=NODE_W top=0
//    오른쪽 끝(x=RW)에서 수평으로 노드 오른쪽 끝(x=0)까지
//    → 화살촉은 x=0 방향(노드를 향함)
//
function LoopbackIncoming({ nodeW }: { nodeW: number }) {
  const RW  = Math.round(nodeW * 0.60); // 오른쪽 바깥으로 뻗는 거리
  const H   = cp(44);
  const MID = Math.round(H / 2);

  return (
    <div style={{ position: "relative", width: nodeW, height: H, flexShrink: 0 }}>
      {/* SVG: 노드 오른쪽 바깥 */}
      <svg
        width={RW} height={H}
        viewBox={`0 0 ${RW} ${H}`}
        fill="none"
        overflow="visible"
        style={{ position: "absolute", left: nodeW, top: 0 }}
      >
        {/* 수직: 위(y=0)에서 MID로 내려옴 */}
        <line x1={RW - 8} y1={0} x2={RW - 8} y2={MID}
          stroke={C_DATA} strokeWidth="1.6" strokeDasharray="4 3" />
        {/* 수평: 오른쪽 수직선(x=RW-8) → 노드 오른쪽 끝(x=0) */}
        <line x1={RW - 8} y1={MID} x2={0} y2={MID}
          stroke={C_DATA} strokeWidth="1.6" strokeDasharray="4 3" />
        {/* 화살촉: x=0 방향(노드 향함) */}
        <path d={`M10 ${MID - 4} L0 ${MID} L10 ${MID + 4}`} fill={C_DATA} />
      </svg>

      {/* 루프백 레이블: 오른쪽 수직선 옆 */}
      <div style={{
        position: "absolute",
        left: nodeW + cp(4),
        top: Math.round(H * 0.04),
        background: "rgba(156,163,175,0.08)",
        border: `${cp(0.8)}px dashed ${C_DATA}`,
        borderRadius: cp(12),
        padding: `${cp(2)}px ${cp(6)}px`,
        whiteSpace: "nowrap",
      }}>
        <span style={{ fontFamily: FN, fontSize: cp(7), color: "#9ca3af" }}>
          4.4 검증 실패 시 루프백
        </span>
      </div>
    </div>
  );
}

// ─── CenterPanel ─────────────────────────────────────────────────────────────

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const NODE_W = cp(200);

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
          background: "rgba(245,158,11,0.1)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>4.3 변경 작업 수행</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="4.2에서 유입 (변경 작업 계획 승인)" sub="4.3 변경 작업 수행" />
        <ArrowDown />

        {/* ② 4.3.1 이력 활성화 (backend) */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        {/* ③ 4.3.2 작업 수행 및 단방향 메모 (mixed) */}
        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        {/*
          ④ 4.3.3 루프백 수용 노드 + 오른쪽에서 진입하는 루프백 화살표
          - 외부 래퍼: position:relative, overflow:visible
          - 루프백 SVG는 노드 오른쪽에 absolute로 붙어 있음
        */}
        <div style={{ position: "relative", display: "inline-flex", flexDirection: "column", alignItems: "center" }}>
          {/* 루프백 진입 화살표 (노드 오른쪽 바깥) */}
          <LoopbackIncoming nodeW={NODE_W} />
          <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        </div>
        <ArrowDown />

        {/* ⑤ 4.3.4 완료 선언 (screen) */}
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />

        {/* ⑥ 종료 */}
        <FlowEnd label="작업 완료 선언 및 전이" />
        <FlowAutoTransition label="작업 완료 선언 시, 독립적인 QA 확인을 위해 '4.4 테스트 및 검증' 프로세스로 자동 전이" />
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

export default function Process_4_3_Slide() {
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
          4. 변경 관리
        </span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>
          4.3 변경 작업 수행 및 이력 관리
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 작업 실행 및 상세 이력 기록
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          승인된 계획에 따라 실제 작업을 수행하며, 시스템 자동 기록과 단방향 메모를 통해 모든 상태 변화와 특이사항을 투명하게 누적하는 프로세스입니다.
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
          extraContent={(_item, idx) => {
            if (idx === 0) return <HistoryExtraContent />;
            if (idx === 1) return (
              <SimpleHistoryCard
                title="진행 사항 이력"
                subtitle="담당자가 조치 중 직접 기록"
                items={PROGRESS_HISTORY_ITEMS}
                accentColor="#226bef"
              />
            );
            if (idx === 2) return (
              <SimpleHistoryCard
                title="테스트 이력"
                subtitle="조치 완료 후 테스트 및 변경 결과 작성"
                items={TEST_HISTORY_ITEMS}
                accentColor="#10b981"
              />
            );
            if (idx === 3) return (
              <SimpleHistoryCard
                title="배포 이력"
                subtitle="테스트 완료 후 배포 시점이 정해졌을 때"
                items={DEPLOY_HISTORY_ITEMS}
                accentColor="#6b7280"
              />
            );
            return null;
          }}
        />
      </div>
    </div>
  );
}

function Divider() {
  return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />;
}