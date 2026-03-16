// Process_4_4_Slide.tsx
// "4.4. 테스트 및 검증" — 그룹 4 · C타입 혼합
// 흐름: 시작 → 4.4.1(결과입력·screen) → 4.4.2(증빙첨부·screen)
//        → 4.4.3(저장/반려 분기·lifecycle)
//          ├─ [저장] → FlowEnd → 4.5 자동 전이
//          └─ [반려] → 4.3 루프백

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
    num: "4.4.1",
    title: "테스트 항목 결과 입력",
    description:
      "시스템에 사전 정의된 필수 테스트 항목(기능, 성능, 보안, 회귀 등)에 대한 실제 수행 결과를 개별적으로 기록하는 단계입니다.",
    actions: [
      "각 테스트 항목의 결과를 직관적인 드롭다운(예: 성공 / 실패 / 해당 없음)으로 선택하고, 필요시 비고(코멘트) 작성.",
      "[유연한 진행 보장] 테스트 결과가 '실패'이더라도 진행을 막지 않으며, 모든 항목의 결과(상태값)가 빠짐없이 입력되기만 하면 진행 요건을 충족함.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
  },
  {
    num: "4.4.2",
    title: "증빙 산출물 첨부 및 종합 의견 작성",
    description:
      "입력된 결과값의 객관성을 뒷받침하기 위한 증빙 자료를 업로드하고, 전반적인 테스트 소견을 텍스트로 요약합니다.",
    actions: [
      "테스트 결과서, 화면 캡처, 로그 파일 등 관련 산출물 업로드.",
      "다음 단계의 '배포 승인권자'가 참고할 수 있도록 테스트 종합 의견(비고) 작성.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
  },
  {
    num: "4.4.3",
    title: "결과 저장 및 라우팅 (저장 / 반려)",
    description:
      "담당자가 작성한 결과를 시스템에 확정하고, 입력된 결정([저장] 또는 [반려])에 따라 티켓의 다음 생애 주기를 결정합니다. 일부 실패 건이 포함된 채로 [저장]되더라도, 배포 강행 또는 최종 보류 여부는 4.5 단계의 승인권자가 판단합니다.",
    actions: [
      "[저장] 클릭: 데이터 불변 이력으로 DB에 기록 후, 티켓 상태를 '4.5 배포 대기'로 전이시킴.",
      "[반려] 클릭: 치명적인 오류로 테스트 담당자 스스로 판단한 경우, 사유와 함께 '4.3 변경 작업 수행'으로 즉시 루프백(Loop-back) 처리.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Lifecycle / 분기",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.1)",
    stateManagement: true,
    stateLabel: "테스트 완료 (Tested / Ready for Deployment)",
    stateText:
      "저장 완료 시 티켓은 '배포 대기' 상태로 전이됩니다. 반려 시 '4.3 작업 수행'으로 즉시 루프백되며, 반려 사유와 타임스탬프가 이력에 자동 기록됩니다.",
  },
];

// ─── 정책 안내 카드 (4.4.1 extraContent) ────────────────────────────────────

function PolicyCard() {
  return (
    <div style={{
      background: "rgba(34,107,239,0.03)",
      border: `${cp(0.8)}px solid rgba(34,107,239,0.2)`,
      borderRadius: cp(8), overflow: "hidden",
    }}>
      <div style={{
        background: "rgba(34,107,239,0.07)",
        borderBottom: `${cp(0.8)}px solid rgba(34,107,239,0.15)`,
        padding: `${cp(5)}px ${cp(10)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        <svg width={cp(11)} height={cp(11)} viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" stroke="#226bef" strokeWidth="1.5" />
          <path d="M8 5v4M8 11v1" stroke="#226bef" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), fontWeight: 700, color: "#1d4ed8" }}>
          정책 안내
        </span>
        <span style={{
          fontFamily: FN, fontSize: cp(7.5), color: "#1d4ed8",
          background: "rgba(34,107,239,0.12)", borderRadius: cp(20),
          padding: `${cp(1)}px ${cp(6)}px`, marginLeft: "auto", whiteSpace: "nowrap",
        }}>
          MVP 기준 수동 입력
        </span>
      </div>
      <div style={{ padding: `${cp(8)}px ${cp(10)}px`, display: "flex", flexDirection: "column", gap: cp(5) }}>
        <p style={{ fontFamily: FN, fontSize: cp(9.5), color: "#374151", lineHeight: 1.65 }}>
          본 단계(4.4)는 <strong>배포 여부를 결정</strong>하는 곳이 아니라, <strong>테스트 사실을 기록</strong>하는 곳입니다. 실패 항목이 있더라도 다음 단계(4.5)로 넘겨 결재권자가 리스크를 감수하고 배포할지 결정합니다.
        </p>
        <div style={{
          background: "rgba(34,107,239,0.04)",
          border: `${cp(0.6)}px dashed rgba(34,107,239,0.25)`,
          borderRadius: cp(6),
          padding: `${cp(6)}px ${cp(9)}px`,
          display: "flex", flexDirection: "column", gap: cp(4),
        }}>
          <span style={{ fontFamily: FM, fontSize: cp(8), color: "#6b7280" }}>고도화 계획</span>
          <p style={{ fontFamily: FN, fontSize: cp(9), color: "#6b7280", lineHeight: 1.6 }}>
            MVP에서는 담당자가 직접 드롭다운으로 수동 입력하나, 향후 CI/CD(Jenkins, GitLab CI 등) 및 자동화 테스트 도구 API 연동을 통해 시스템이 자동으로 수집·Pass 처리하도록 발전 예정.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="업무 담당자 또는 QA 담당자"
      version="v1.0 - 2026.03.04"
      screen="티켓 상세 화면 / 테스트 결과 입력 모달(탭)"
      description="작업이 완료된 내역에 대해 기능, 성능, 보안 등의 테스트 결과를 체크리스트 형태로 입력합니다. 테스트 중 일부 '실패'가 있더라도 결과를 모두 기입하면 배포 단계로 넘길 수 있으며, 치명적인 결함으로 판단될 경우 스스로 반려(루프백)할 수 있습니다."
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
  const isLifecycle = item.typeLabel === "Lifecycle";
  const borderStyle = isLifecycle ? "dashed" : "solid";
  const activeBorder = isLifecycle ? C_LIFECYCLE : C_START;
  const activeBg    = isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(34,107,239,0.07)";
  const activeGlow  = isLifecycle ? "rgba(217,119,6,0.12)" : "rgba(34,107,239,0.12)";

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? activeBg : "#fff",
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
      </div>
    </div>
  );
}

// ─── 4.4.3 분기 다이어그램 ────────────────────────────────────────────────────
// 4.4.3 노드 아래에서 두 갈래로 분기:
//  ↓ 왼쪽(저장) → FlowEnd
//  → 오른쪽(반려) → 4.3 루프백 레이블

function BranchBlock({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const NODE_W   = cp(200);
  const BRANCH_H = cp(36);   // 분기 수직 구간 높이
  const ARM_W    = cp(90);   // 오른쪽 팔 수평 거리
  const MID_X    = Math.round(NODE_W / 2);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

      {/* 4.4.3 분기 노드 */}
      <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />

      {/* 분기 SVG 영역 */}
      <div style={{
        position: "relative",
        width: NODE_W + ARM_W + cp(12),
        height: BRANCH_H,
        flexShrink: 0,
      }}>
        <svg
          width={NODE_W + ARM_W + cp(12)}
          height={BRANCH_H}
          viewBox={`0 0 ${NODE_W + ARM_W + cp(12)} ${BRANCH_H}`}
          fill="none"
          overflow="visible"
        >
          {/* ① 수직 줄기 (중앙 → 분기점) */}
          <line
            x1={MID_X} y1={0}
            x2={MID_X} y2={Math.round(BRANCH_H * 0.55)}
            stroke={C_ARROW} strokeWidth="2.5"
          />
          {/* ② 왼쪽(저장) 수직 줄기 계속 → FlowEnd 방향 */}
          <line
            x1={MID_X} y1={Math.round(BRANCH_H * 0.55)}
            x2={MID_X} y2={BRANCH_H}
            stroke={C_ARROW} strokeWidth="2.5"
          />
          {/* ③ 수평 팔: 분기점 → 오른쪽 끝 (반려 경로) */}
          <line
            x1={MID_X} y1={Math.round(BRANCH_H * 0.55)}
            x2={NODE_W + ARM_W} y2={Math.round(BRANCH_H * 0.55)}
            stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3"
          />
          {/* ④ 오른쪽 끝 수직 화살표 (아래로 → 루프백 레이블) */}
          <line
            x1={NODE_W + ARM_W} y1={Math.round(BRANCH_H * 0.55)}
            x2={NODE_W + ARM_W} y2={BRANCH_H - cp(6)}
            stroke={C_DATA} strokeWidth="1.8" strokeDasharray="4 3"
          />
          <path
            d={`M${NODE_W + ARM_W - cp(4)} ${BRANCH_H - cp(9)} L${NODE_W + ARM_W} ${BRANCH_H - cp(3)} L${NODE_W + ARM_W + cp(4)} ${BRANCH_H - cp(9)}`}
            fill={C_DATA}
          />
          {/* ⑤ [저장] 레이블 — 왼쪽 줄기 위 */}
          <rect
            x={MID_X - cp(22)} y={Math.round(BRANCH_H * 0.1)}
            width={cp(44)} height={cp(13)}
            rx={cp(6)} fill="rgba(34,107,239,0.07)"
          />
          <text
            x={MID_X} y={Math.round(BRANCH_H * 0.1) + cp(9)}
            textAnchor="middle"
            fontFamily={FN} fontSize={cp(8)} fill="#226bef"
          >
            저장
          </text>
          {/* ⑥ [반려] 레이블 — 수평 팔 중간 위 */}
          <rect
            x={Math.round((MID_X + NODE_W + ARM_W) / 2) - cp(22)}
            y={Math.round(BRANCH_H * 0.55) - cp(14)}
            width={cp(44)} height={cp(13)}
            rx={cp(6)} fill="rgba(220,38,38,0.07)"
          />
          <text
            x={Math.round((MID_X + NODE_W + ARM_W) / 2)}
            y={Math.round(BRANCH_H * 0.55) - cp(5)}
            textAnchor="middle"
            fontFamily={FN} fontSize={cp(8)} fill="#dc2626"
          >
            반려
          </text>
        </svg>

        {/* 반려 경로 레이블 (절대 위치) */}
        <div style={{
          position: "absolute",
          left: NODE_W + ARM_W - cp(36),
          top: BRANCH_H - cp(2),
          background: "rgba(220,38,38,0.05)",
          border: `${cp(0.8)}px dashed rgba(220,38,38,0.3)`,
          borderRadius: cp(12),
          padding: `${cp(2)}px ${cp(7)}px`,
          whiteSpace: "nowrap",
          transform: "translateX(-50%)",
        }}>
          <span style={{ fontFamily: FN, fontSize: cp(7.5), color: "#dc2626" }}>
            4.3 루프백 (반려 사유 기록)
          </span>
        </div>
      </div>

      {/* 저장 경로: FlowEnd */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: cp(14) }}>
        <FlowEnd label="테스트 완료 및 상태 전이" />
        <FlowAutoTransition label="저장 완료 시, 최종 배포 여부를 결정하는 '4.5 배포 및 변경 종료' 단계로 자동 전이" />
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
      padding: `${cp(16)}px ${cp(20)}px`,
      overflow: "hidden",
    }}>

      {/* 상단 레이블 */}
      <div style={{ marginBottom: cp(14), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{
          fontFamily: FM, fontSize: cp(9.5), color: ACCENT,
          background: "rgba(245,158,11,0.1)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>4.4 테스트 및 검증</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="4.3에서 유입 (작업 완료 선언)" sub="4.4 테스트 및 검증" />
        <ArrowDown />

        {/* ② 4.4.1 테스트 항목 결과 입력 */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        {/* ③ 4.4.2 증빙 산출물 첨부 */}
        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        {/* ④ 4.4.3 분기 + FlowEnd */}
        <BranchBlock selected={selected} onSelect={onSelect} />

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

export default function Process_4_4_Slide() {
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
          4.4 테스트 및 검증
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 변경 작업 테스트 및 결과 기록
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          수행된 변경 작업에 대해 다각적인 테스트 결과를 기록하고 증빙 산출물을 첨부하여 배포 전 상태를 점검하는 프로세스입니다.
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
          extraContent={(_item, idx) =>
            idx === 0 ? <PolicyCard /> : null
          }
        />
      </div>
    </div>
  );
}

function Divider() {
  return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />;
}
