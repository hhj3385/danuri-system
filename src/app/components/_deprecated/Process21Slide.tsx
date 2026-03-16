// Process21Slide.tsx
// "2.1 SR 등록" — Level 2 슬라이드 (L3 세부 프로세스 우측 패널 + 클릭/버튼 네비게이션)

import { useState } from "react";
import React from "react";
import svgPaths2 from "../../imports/svg-ys9bvnmsfm";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const S  = 2.65;
const LP = S * 0.78;
const RP = S * 0.612; // 오른쪽 디테일 패널 스케일 (절반으로 축소)

function px(n: number) { return Math.round(n * S); }
function lp(n: number) { return Math.round(n * LP); }
function rp(n: number) { return Math.round(n * RP); }
function cp(n: number) { return Math.round(n * S * 0.60); }

// ─── L3 세부 프로세스 데이터 ──────────────────────────────────────────────────

type L3Type = "screen" | "backend" | "lifecycle";

interface L3Item {
  num: string;
  title: string;
  type: L3Type;
  description: string;
  actions: string[];
  tag?: string;
  stateManagement?: boolean;
  note?: string; // 플로우 하단 추가 안내
}

const L3_ITEMS: L3Item[] = [
  {
    num: "2.1.1",
    title: "요청 정보 및 파일 입력",
    type: "screen",
    description:
      "사용자가 ITSM 위젯이나 포털을 통해 서비스 요청의 제목과 내용을 작성하는 화면 기능입니다. 복잡한 '요청 유형' 선택란을 제거하여 사용자 경험(UX)을 극대화했습니다.",
    actions: [
      "요청 제목 및 상세 내용 텍스트 작성.",
      "오류 상황 파악을 위한 화면 캡처 또는 산출물(첨부파일) 업로드.",
    ],
  },
  {
    num: "2.1.2",
    title: "시스템 정보 자동 수집",
    type: "backend",
    description:
      "사용자 편의성을 높이고 추후 장애 분석에 활용하기 위해, 요청자의 기본 정보와 환경 데이터를 백그라운드에서 자동으로 추출하는 기능입니다.",
    actions: [
      "로그인 세션을 기반으로 요청자의 계정 정보(요청자명, 메일 등) 자동 매핑.",
      "User-Agent를 활용하여 접속 기기의 OS 및 브라우저 버전 정보 자동 수집.",
    ],
  },
  {
    num: "2.1.3",
    title: "데이터 불변성 기반 저장",
    type: "lifecycle",
    tag: "Lifecycle",
    stateManagement: true,
    description:
      "작성된 요청을 '원본 기록(Source of Truth)'으로 DB에 저장하고, 단방향 생애 주기를 시작하여 티켓 상태를 활성화하는 기능입니다.",
    actions: [
      "입력된 정보와 자동 수집된 정보를 병합하여 서비스 요청 DB에 저장하고 고유 요구 ID 생성.",
      "등록 완료 후 본문 내용의 임의 수정을 시스템적으로 차단(수정 프로세스 배제)하여 감사 추적성 보장.",
    ],
    note: "이후 백그라운드에서 2.2 티켓 접수 및 AI 분류로 자동 전이",
  },
];

// ─── 타입 헬퍼 ────────────────────────────────────────────────────────────────

function typeBadgeProps(type: L3Type) {
  if (type === "screen")    return { label: "화면 (프론트)", color: "#6b7280", bg: "rgba(107,114,128,0.08)", accent: "#226bef" };
  if (type === "backend")   return { label: "백엔드",        color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
  /* lifecycle */           return { label: "Lifecycle",     color: "#d97706", bg: "rgba(217,119,6,0.1)",    accent: "#f59e0b" };
}

// ─── LeftPanel ────────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="일반 사용자"
      screen="SR 등록 위젯 / 사용자 포털 화면"
      description="일반 사용자가 복잡한 분류 선택 없이 직관적인 UI를 통해 요청을 작성하면, 시스템이 환경 정보를 자동 수집하여 원본 기록으로 접수합니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CenterPanel: 2.1 플로우차트 ─────────────────────────────────────────────

function ArrowDown({ dashed }: { dashed?: boolean }) {
  return (
    <div style={{ height: cp(22), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={cp(22)} viewBox="0 0 12 22" fill="none">
        {dashed ? (
          <line x1="6" y1="0" x2="6" y2="14" stroke="#9ca3af" strokeWidth="2.5" strokeDasharray="4 3" />
        ) : (
          <line x1="6" y1="0" x2="6" y2="14" stroke="#9ca3af" strokeWidth="2.5" />
        )}
        <path d="M2 10L6 21L10 10" fill="#9ca3af" />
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

function FlowAutoTransition({ label }: { label: string }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 0,
    }}>
      <ArrowDown dashed />
      <div style={{
        background: "rgba(34,107,239,0.05)",
        border: `${cp(1)}px dashed rgba(34,107,239,0.3)`,
        borderRadius: cp(20),
        padding: `${cp(6)}px ${cp(16)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        <div style={{
          width: cp(5), height: cp(5), borderRadius: "50%",
          background: "#226bef", flexShrink: 0,
          boxShadow: `0 0 0 ${cp(2)}px rgba(34,107,239,0.2)`,
        }} />
        <p style={{
          fontFamily: FN, fontSize: cp(9.5),
          color: "#226bef", whiteSpace: "nowrap",
        }}>
          {label}
        </p>
      </div>
    </div>
  );
}

function FlowNode({
  item, active, onClick,
}: {
  item: L3Item; active: boolean; onClick: () => void;
}) {
  const isLifecycle = item.tag === "Lifecycle";
  const isBackend   = item.type === "backend";
  const borderColor = active
    ? (isLifecycle ? "#d97706" : "#226bef")
    : (isLifecycle ? "#888" : isBackend ? "#888" : "#555");
  const bg = active
    ? (isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(34,107,239,0.07)")
    : (isLifecycle ? "#f7f5f2" : isBackend ? "#f0f0f0" : "#fff");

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
        minWidth: cp(210),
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
        }}>2.1 SR 등록</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      {/* 플로우 */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <FlowStart label="프로세스 시작" sub="2.1 SR 등록" />
        <ArrowDown />
        {L3_ITEMS.map((item, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <FlowNode item={item} active={selected === i} onClick={() => onSelect(i)} />
            {i < L3_ITEMS.length - 1 ? (
              <ArrowDown />
            ) : (
              <>
                <ArrowDown />
                <FlowEnd label="접수 완료" />
                {(item as any).note && (
                  <FlowAutoTransition label={(item as any).note} />
                )}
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

// ─── RightDetailPanel ─────────────────────────────────────────────────────────

function RightDetailPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const item = L3_ITEMS[selected];
  const canPrev = selected > 0;
  const canNext = selected < L3_ITEMS.length - 1;
  const { label: typeLabel, color: typeColor, bg: typeBg, accent } = typeBadgeProps(item.type);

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
            color: typeColor, background: typeBg,
            padding: `${rp(2)}px ${rp(7)}px`, borderRadius: rp(20),
          }}>
            {typeLabel}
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
                borderLeft: `${rp(3)}px solid ${accent}`,
                borderRadius: `0 ${rp(6)}px ${rp(6)}px 0`,
                padding: `${rp(9)}px ${rp(11)}px`,
                display: "flex", gap: rp(9), alignItems: "flex-start",
              }}>
                <span style={{
                  fontFamily: FM, fontSize: rp(9.5),
                  color: accent,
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

        {/* Lifecycle 배너 */}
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
                단방향 생애 주기 시작 (Immutable Record)
              </p>
            </div>
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#92400e", lineHeight: 1.65 }}>
              이 노드에서 생성된 SR은 <strong>원본 기록(Source of Truth)</strong>으로 확정됩니다.
              저장 이후 본문 수정이 시스템적으로 차단되며, 변경은 별도의 수정 프로세스를 통해서만 가능합니다.
            </p>
          </div>
        )}

        {/* 자동 전이 안내 */}
        {item.note && (
          <div style={{
            background: "rgba(34,107,239,0.04)",
            border: `${px(0.667)}px dashed rgba(34,107,239,0.25)`,
            borderRadius: rp(8),
            padding: `${rp(9)}px ${rp(12)}px`,
            display: "flex", alignItems: "center", gap: rp(8),
          }}>
            <div style={{
              width: rp(5), height: rp(5), borderRadius: "50%",
              background: "#226bef", flexShrink: 0,
              boxShadow: `0 0 0 ${rp(2)}px rgba(34,107,239,0.15)`,
            }} />
            <p style={{ fontFamily: FN, fontSize: rp(10), color: "#1d4ed8", lineHeight: 1.6 }}>
              {item.note}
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
            boxShadow: "none",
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
            boxShadow: "none",
          }}
        >
          다음 →
        </button>
      </div>
    </div>
  );
}

// ─── MAIN SLIDE ───────────────────────────────────────────────────────────────

export default function Process21Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>2. SR 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>2.1 SR 등록</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 사용자 중심의 직관적인 서비스 요청 접수 및 자동 수집</span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          직관적인 UI로 요청을 작성하면 시스템이 환경 정보를 자동 수집하여 원본 기록(Source of Truth)으로 접수하는 프로세스입니다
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