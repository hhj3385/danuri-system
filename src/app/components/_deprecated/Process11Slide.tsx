// Process11Slide.tsx
// "1.1 프로젝트 생성" — Level 2 슬라이드 (L3 세부 프로세스 우측 패널 + 클릭/버튼 네비게이션)

import { useState } from "react";
import React from "react";
import svgPaths2 from "../../imports/svg-ys9bvnmsfm";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const S  = 2.65;   // 전체 캔버스 스케일
const LP = S * 0.78; // 왼쪽 패널 스케일
const RP = S * 0.612; // 오른쪽 디테일 패널 스케일 (절반으로 축소)

function px(n: number)  { return Math.round(n * S); }
function lp(n: number)  { return Math.round(n * LP); }
function rp(n: number)  { return Math.round(n * RP); }
function cp(n: number)  { return Math.round(n * S * 0.60); }  // center-panel node scale

// ─── L3 세부 프로세스 데이터 ──────────────────────────────────────────────────

type L3Type = "screen" | "backend";

interface L3Item {
  num: string;
  title: string;
  type: L3Type;
  description: string;
  actions: string[];
  tag?: string;
  stateManagement?: boolean; // 정규 흐름이 아닌 상태 관리 영역 표시
}

const L3_ITEMS: L3Item[] = [
  {
    num: "1.1.1",
    title: "프로젝트 등록",
    type: "screen",
    description:
      "DANURI 시스템에 신규 고객사(프로젝트)를 등록하고 독립된 워크스페이스를 할당하는 초기화 단계. 위젯 연동 키(Key) 발급을 통해 독립적인 SR 관리 기반을 제공합니다.",
    actions: [
      "고객사명, 도메인 주소, 담당자 연락처 등 메타데이터 입력 및 저장",
      "고객사별 고유 식별자(Tenant ID) 및 위젯 연동을 위한 스크립트/API 키 자동 발급 (백엔드)",
    ],
  },
  {
    num: "1.1.2",
    title: "프로젝트 환경 설정",
    type: "screen",
    description:
      "등록된 프로젝트의 운영 정책과 위젯 UI를 구성하는 기능. 시스템 관리자가 프로젝트별 SLA 기준과 위젯 노출 방식을 개별 설정합니다.",
    actions: [
      "운영 정책: SLA 목표 시간, 영업 시간(비즈니스 아워), 공휴일 지정",
      "위젯 설정: 사용자 화면에 삽입될 DANURI 위젯의 테마, 기본 노출 문구, 첨부파일 용량 제한",
    ],
  },
  {
    num: "1.1.3",
    title: "프로젝트 비활성화 및 삭제",
    type: "backend",
    tag: "Lifecycle",
    stateManagement: true,
    description:
      "정규 프로세스 흐름이 아닌 상태 관리(State Management) 영역. 프로젝트 종료 또는 계약 만료 시 시스템 관리자가 해당 프로젝트의 생애 주기(Lifecycle)를 종료합니다.",
    actions: [
      "비활성화(Deactivation): 데이터 보존 상태로 신규 SR 접수 및 위젯 노출 차단 — Soft Delete",
      "삭제(Deletion): 보존 기간 만료 후 프로젝트 데이터 영구 삭제 — 보안·감사 로그에 이력 기록",
    ],
  },
];

// ─── LeftPanel: 프로세스 개요 + 범례 ─────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="시스템 관리자"
      screen="프로젝트 관리 화면"
      description="System Admin이 신규 고객사를 DANURI에 등록하고 독립 워크스페이스(Tenant) 및 위젯 연동 키를 발급하는 초기화 단계"
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

function Row({ label, value, bold, mono }: { label: string; value: string; bold?: boolean; mono?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: lp(2) }}>
      <p style={{ fontFamily: FN, fontSize: lp(10.5), color: "#9ca3af" }}>{label}</p>
      <p style={{
        fontFamily: mono ? FM : FN,
        fontSize: mono ? lp(10) : lp(11),
        fontWeight: bold ? 700 : 400,
        color: bold ? "#6b7280" : "#9ca3af",
      }}>{value}</p>
    </div>
  );
}

// ─── CenterPanel: 1.1 플로우차트 ─────────────────────────────────────────────

function ArrowDown() {
  return (
    <div style={{ height: cp(30), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={cp(30)} viewBox="0 0 12 30" fill="none">
        <line x1="6" y1="0" x2="6" y2="22" stroke="#9ca3af" strokeWidth="2.5" />
        <path d="M2 18L6 27L10 18" fill="#9ca3af" />
      </svg>
    </div>
  );
}

function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: "#226bef",
      padding: `${cp(11)}px ${cp(28)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      minWidth: cp(170), boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.25)`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(13), fontWeight: 700, color: "white", whiteSpace: "nowrap" }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9.5), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>{sub}</p>}
    </div>
  );
}

function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{
      borderRadius: 9999, background: "#111",
      padding: `${cp(11)}px ${cp(28)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
      minWidth: cp(170),
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(13), fontWeight: 700, color: "white", whiteSpace: "nowrap" }}>{label}</p>
    </div>
  );
}

function FlowNode({
  item, active, onClick,
}: {
  item: L3Item; active: boolean; onClick: () => void;
}) {
  const isLifecycle = item.tag === "Lifecycle";
  const borderColor = active
    ? (isLifecycle ? "#d97706" : "#226bef")
    : (isLifecycle ? "#888" : "#555");
  const bg = active
    ? (isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(34,107,239,0.07)")
    : (isLifecycle ? "#f7f5f2" : "#fff");

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: bg,
        border: `${cp(1.5)}px ${isLifecycle ? "dashed" : "solid"} ${borderColor}`,
        padding: `${cp(11)}px ${cp(24)}px`,
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: cp(3),
        cursor: "pointer",
        minWidth: cp(190),
        boxShadow: active
          ? `0 0 0 ${cp(3)}px ${isLifecycle ? "rgba(217,119,6,0.12)" : "rgba(34,107,239,0.12)"}`
          : `0 ${cp(2)}px ${cp(8)}px rgba(0,0,0,0.05)`,
        transition: "all 0.18s ease",
      }}
    >
      <p style={{
        fontFamily: FN, fontSize: cp(13), fontWeight: 700,
        color: active ? (isLifecycle ? "#d97706" : "#226bef") : "#111",
        textAlign: "center", whiteSpace: "nowrap",
        transition: "color 0.18s",
      }}>
        {item.title}
      </p>
      <div style={{ display: "flex", gap: cp(6), alignItems: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(10), color: "#9ca3af" }}>{item.num}</span>
        {item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(9),
            color: "#d97706", background: "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
          }}>
            {item.tag}
          </span>
        )}
      </div>
    </div>
  );
}

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${cp(24)}px ${cp(20)}px`,
    }}>
      {/* 상단 레이블 */}
      <div style={{ marginBottom: cp(18), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{
          fontFamily: FM, fontSize: cp(9.5), color: "#226bef",
          background: "rgba(34,107,239,0.1)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>1.1 프로젝트 생성</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      {/* 플로우 */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <FlowStart label="프로세스 시작" sub="1.1 프로젝트 생성" />
        <ArrowDown />
        {L3_ITEMS.map((item, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <FlowNode item={item} active={selected === i} onClick={() => onSelect(i)} />
            {i < L3_ITEMS.length - 1 ? (
              <ArrowDown />
            ) : (
              <>
                <ArrowDown />
                <FlowEnd label="프로세스 종료" />
              </>
            )}
          </div>
        ))}
      </div>

      {/* 하단 힌트 */}
      <p style={{ fontFamily: FN, fontSize: cp(10), color: "#d1d5db", marginTop: cp(20), letterSpacing: "0.3px" }}>
        세부 프로세스 정의 →
      </p>
    </div>
  );
}

// ─── RightDetailPanel: L3 세부 정의 + 탭 + 넘기기 ────────────────────────────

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

      {/* ── 탭 네비게이션 ── */}
      <div style={{
        flexShrink: 0,
        background: "#f8f9fa",
        borderBottom: `${px(0.667)}px solid #e8e8e8`,
        display: "flex", gap: 0,
        paddingTop: rp(8), paddingLeft: rp(8), paddingRight: rp(8),
        overflowX: "auto",
        scrollBehavior: "smooth",
      }}>
        {L3_ITEMS.map((it, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            ref={(el) => {
              if (el && i === selected) {
                el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
              }
            }}
            style={{
              flex: "0 0 auto",
              minWidth: rp(72),
              padding: `${rp(7)}px ${rp(10)}px`,
              background: i === selected ? "#fff" : "#f8f9fa",
              border: `${px(1)}px solid ${i === selected ? "#e8e8e8" : "#f8f9fa"}`,
              borderBottom: i === selected ? `${px(1)}px solid #fff` : `${px(1)}px solid #e8e8e8`,
              borderRadius: `${rp(6)}px ${rp(6)}px 0 0`,
              cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: rp(2),
              transition: "all 0.15s",
              boxShadow: "none",
              outline: "none",
            }}
          >
            <span style={{
              fontFamily: FM, fontSize: rp(9.5),
              color: i === selected ? "#226bef" : "#9ca3af",
              fontWeight: i === selected ? 700 : 400,
            }}>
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

      {/* ── 본문 ── */}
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
          }}>
            {item.num}
          </span>
          <span style={{
            fontFamily: FN, fontSize: rp(9),
            color: item.type === "screen" ? "#6b7280" : "#d97706",
            background: item.type === "screen" ? "rgba(107,114,128,0.08)" : "rgba(217,119,6,0.1)",
            padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20),
          }}>
            {item.type === "screen" ? "화면 (프론트)" : "백엔드"}
          </span>
          {item.tag && (
            <span style={{
              fontFamily: FN, fontSize: rp(9),
              color: "#d97706", background: "rgba(217,119,6,0.08)",
              padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20),
              border: `${px(0.5)}px dashed #d97706`,
            }}>
              {item.tag}
            </span>
          )}
        </div>

        {/* 제목 */}
        <div style={{ borderBottom: "2px solid #111", paddingBottom: rp(7) }}>
          <p style={{ fontFamily: FN, fontSize: rp(13), fontWeight: 700, color: "#0a0a0a", lineHeight: 1.35 }}>
            {item.title}
          </p>
        </div>

        {/* Description */}
        <div style={{ display: "flex", flexDirection: "column", gap: rp(5) }}>
          <p style={{
            fontFamily: FN, fontSize: rp(9), fontWeight: 700,
            color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase",
          }}>
            Description
          </p>
          <div style={{
            background: "#f8f9fa", borderRadius: rp(8),
            border: `${px(0.667)}px solid #e5e7eb`,
            padding: `${rp(10)}px ${rp(12)}px`,
          }}>
            <p style={{ fontFamily: FN, fontSize: rp(10.5), color: "#374151", lineHeight: 1.75 }}>
              {item.description}
            </p>
          </div>
        </div>

        {/* 주요 액션 및 로직 */}
        <div style={{ display: "flex", flexDirection: "column", gap: rp(8) }}>
          <p style={{
            fontFamily: FN, fontSize: rp(9), fontWeight: 700,
            color: "#9ca3af", letterSpacing: "1px", textTransform: "uppercase",
          }}>
            주요 액션 및 로직
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: rp(7) }}>
            {item.actions.map((action, i) => (
              <div key={i} style={{
                background: "#fff",
                border: `${px(0.667)}px solid #e8e8e8`,
                borderLeft: `${rp(3)}px solid ${item.type === "screen" ? "#226bef" : "#f59e0b"}`,
                borderRadius: `0 ${rp(6)}px ${rp(6)}px 0`,
                padding: `${rp(9)}px ${rp(11)}px`,
                display: "flex", gap: rp(9), alignItems: "flex-start",
              }}>
                <span style={{
                  fontFamily: FM, fontSize: rp(9.5),
                  color: item.type === "screen" ? "#226bef" : "#d97706",
                  flexShrink: 0, marginTop: rp(1), fontWeight: 700,
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p style={{ fontFamily: FN, fontSize: rp(10.5), color: "#374151", lineHeight: 1.7 }}>
                  {action}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 상태 관리 영역 구분 배너 (Lifecycle 노드일 때만 표시) */}
        {item.stateManagement && (
          <div style={{
            background: "rgba(217,119,6,0.05)",
            border: `${px(0.667)}px dashed rgba(217,119,6,0.35)`,
            borderRadius: rp(8),
            padding: `${rp(10)}px ${rp(12)}px`,
            display: "flex", flexDirection: "column", gap: rp(5),
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: rp(6) }}>
              <div style={{
                width: rp(4), height: rp(4), borderRadius: "50%",
                background: "#d97706", flexShrink: 0,
              }} />
              <p style={{
                fontFamily: FN, fontSize: rp(9), fontWeight: 700,
                color: "#d97706", letterSpacing: "0.8px", textTransform: "uppercase",
              }}>
                상태 관리 (State Management)
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#92400e", lineHeight: 1.65 }}>
              이 노드는 정규 프로세스 흐름 밖에 위치하는 <strong>예외 처리 / 상태 전환</strong> 영역입니다.
              운영 중 발생하는 프로젝트 종료·계약 만료 이벤트에 의해 트리거되며, 시스템 관리자 권한에서만 실행 가능합니다.
            </p>
          </div>
        )}
      </div>

      {/* ── 넘기기 네비게이션 ── */}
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
            opacity: canPrev ? 1 : 0.35,
            fontFamily: FN, fontSize: rp(10.5),
            color: canPrev ? "#226bef" : "#9ca3af",
            transition: "all 0.15s",
          }}
        >
          ← 이전
        </button>

        <div style={{ display: "flex", gap: rp(5) }}>
          {L3_ITEMS.map((_, i) => (
            <div
              key={i}
              onClick={() => onSelect(i)}
              style={{
                width: rp(6), height: rp(6), borderRadius: "50%",
                background: i === selected ? "#226bef" : "#d1d5db",
                cursor: "pointer", transition: "background 0.15s",
              }}
            />
          ))}
        </div>

        <button
          onClick={() => canNext && onSelect(selected + 1)}
          style={{
            padding: `${rp(6)}px ${rp(14)}px`,
            background: canNext ? "rgba(34,107,239,0.07)" : "transparent",
            border: `${px(0.667)}px solid ${canNext ? "rgba(34,107,239,0.2)" : "#e5e7eb"}`,
            borderRadius: rp(20), cursor: canNext ? "pointer" : "default",
            opacity: canNext ? 1 : 0.35,
            fontFamily: FN, fontSize: rp(10.5),
            color: canNext ? "#226bef" : "#9ca3af",
            transition: "all 0.15s",
          }}
        >
          다음 →
        </button>
      </div>
    </div>
  );
}

// ─── MAIN SLIDE ───────────────────────────────────────────────────────────────

export default function Process11Slide() {
  const [selected, setSelected] = useState(0);

  // 좌우 화살표 키 → L3 세부 탭 이동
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
    window.addEventListener("keydown", onKey, true); // capture phase → 상위 핸들러보다 먼저 실행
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>1. 프로젝트 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>1.1 프로젝트 생성</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 신규 고객사 등록 및 워크스페이스 할당</span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          System Admin이 신규 고객사를 등록하고 독립 워크스페이스와 위젯 연동 키를 발급하는 초기화 프로세스입니다
        </p>
      </div>

      {/* ── 3-column body ── */}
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