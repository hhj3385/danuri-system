// Process_1_2_Slide.tsx
// "1.2. 로그인" — 그룹 1 · A타입 단순 직렬 슬라이드
// 흐름: 시작 → 1.2.1(로그인 정보 입력) → 1.2.2(세션 발급) → 1.2.3(메인화면 진입) → 종료
// 특이사항: 1.2.2 인증 실패 시 1.2.1로 반려 피드백 루프 포함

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

// ★ 그룹 1 ACCENT — 활성 노드 border·텍스트·ring에만 허용
const ACCENT = "#7c3aed";

// ★ 범례 정의 색상 상수
const C_START     = "#226bef";   // 범례: 시작 노드 배경
const C_END       = "#111";      // 범례: 종료 노드 배경
const C_ARROW     = "#374151";   // 범례: 액션 흐름 (실선)
const C_DATA      = "#9ca3af";   // 범례: 데이터 흐름 (점선)
const C_BORDER    = "#555";      // 범례: 노드 테두리 (비활성)
const C_LIFECYCLE = "#d97706";   // 범례: Lifecycle 주황

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    num: "1.2.1",
    title: "로그인 정보 입력",
    description:
      "사용자가 DANURI 시스템에 접속하기 위해 사전에 가입하거나 부여받은 계정 정보를 입력하여 인증을 시도하는 화면입니다.",
    actions: [
      "이메일(또는 사번) 및 비밀번호 입력 후 로그인 요청.",
      "소셜 연동 로그인 버튼 클릭을 통한 서드파티 인증 연동 요청.",
      "아이디 저장 및 계정 정보 찾기(비밀번호 초기화) 기능 제공.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,         // screen → #226bef
  },
  {
    num: "1.2.2",
    title: "세션 발급 및 권한 확인",
    description:
      "입력된 정보의 유효성을 서버에서 검증하고, 성공 시 로그인 세션을 발급함과 동시에 시스템 권한(Role)을 확인하는 핵심 로직입니다.",
    actions: [
      "DB의 계정 정보와 입력 데이터 일치 여부 대조 및 인증 토큰(Session/JWT) 발급.",
      "해당 사용자의 권한 등급(요청자, 처리 담당자, 관리자 등) 및 소속 프로젝트/워크스페이스 정보 즉시 조회.",
      "인증 실패 시 보안을 위해 상세 사유를 숨긴 일반적인 에러 메시지 반환.",
    ],
    typeLabel: "백엔드",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,     // backend → #d97706
    tag: "Backend",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.1)",
    note: "인증 실패 시 에러 메시지와 함께 1.2.1(로그인 정보 입력)로 반려됩니다.",
  },
  {
    num: "1.2.3",
    title: "메인화면 진입",
    description:
      "인증 및 권한 확인이 완료된 사용자를 해당 사용자의 역할(Role)에 최적화된 초기 화면으로 분기하여 리다이렉트합니다.",
    actions: [
      "일반 사용자(요청자): 단순화된 '사용자 포털 및 SR 등록 위젯' 화면으로 이동.",
      "ITSM 담당자 및 관리자: 티켓 처리 및 통계 확인이 가능한 '통합 관리 대시보드'로 이동.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,         // screen → #226bef
    tag: "Redirect",
    tagColor: "#6b7280",          // ★ 범례 외 청록 금지 → 중립 회색
    tagBg: "rgba(107,114,128,0.09)",
    stateManagement: true,
    stateLabel: "세션 활성화 (Session Active)",
    stateText:
      "시스템 접속이 완료되어 사용자의 모든 후속 활동(티켓 생성, 담당자 배정 등)이 해당 계정의 권한 하에 기록됩니다.",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="전체 사용자 (일반 사용자, 시스템 관리자 등)"
      version="v1.0 - 2026.03.04"
      screen="로그인 화면"
      description="사용자가 이메일과 비밀번호를 통해 인증을 요청하면, 백엔드에서 유효성을 검사하여 세션을 발급하고 사용자의 권한 등급에 따라 적절한 워크스페이스(대시보드)로 안내합니다."
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CenterPanel 공용 요소 ────────────────────────────────────────────────────

/**
 * 수직 화살표
 * solid  → 액션 흐름 C_ARROW(#374151)
 * dashed → 데이터 흐름 C_DATA(#9ca3af)
 */
function ArrowDown({ dashed }: { dashed?: boolean }) {
  const color = dashed ? C_DATA : C_ARROW;
  return (
    <div style={{ height: cp(22), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={cp(22)} viewBox="0 0 12 22" fill="none">
        <line
          x1="6" y1="0" x2="6" y2="14"
          stroke={color} strokeWidth="2.5"
          strokeDasharray={dashed ? "4 3" : undefined}
        />
        <path d="M2 10L6 21L10 10" fill={color} />
      </svg>
    </div>
  );
}

/** ★ 시작 노드: bg #226bef (범례) */
function FlowStart({ label, sub }: { label: string; sub?: string }) {
  return (
    <div style={{
      borderRadius: 9999,
      background: C_START,
      padding: `${cp(10)}px ${cp(28)}px`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: cp(2),
      boxShadow: `0 ${cp(3)}px ${cp(12)}px rgba(34,107,239,0.28)`,
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
      {sub && <p style={{ fontFamily: FM, fontSize: cp(9), color: "rgba(255,255,255,0.65)", whiteSpace: "nowrap" }}>{sub}</p>}
    </div>
  );
}

/** ★ 종료 노드: bg #111 (범례) */
function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{
      borderRadius: 9999,
      background: C_END,
      padding: `${cp(10)}px ${cp(28)}px`,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <p style={{ fontFamily: FN, fontSize: cp(12), fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>{label}</p>
    </div>
  );
}

/**
 * 자동 전이 배너
 * ★ 규칙: "파란 점선 원형 배너" — #226bef 계열
 */
function FlowAutoTransition({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <ArrowDown dashed />
      <div style={{
        background: "rgba(34,107,239,0.04)",
        border: `${cp(1)}px dashed rgba(34,107,239,0.28)`,
        borderRadius: cp(20),
        padding: `${cp(5)}px ${cp(14)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
        maxWidth: cp(300),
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
 * A타입 직렬 플로우 노드
 *
 * 비활성 — 범례 기준:
 *   화면 (프론트): bg #fff,    border #555 solid
 *   백엔드:        bg #f0f0f0, border #555 dashed
 *
 * 활성 — 그룹 ACCENT (#7c3aed) 한정:
 *   border/text: ACCENT, bg: rgba(ACCENT,0.07), ring: rgba(ACCENT,0.12)
 *   Backend 활성: border/text: #d97706
 */
function SerialFlowNode({ item, active, onClick }: { item: RpItem; active: boolean; onClick: () => void }) {
  const isBackend = item.tag === "Backend";

  const inactiveBg     = isBackend ? "#f0f0f0" : "#fff"; // ★ 범례
  const borderStyle    = isBackend ? "dashed"   : "solid"; // ★ 범례
  const activeBorder   = isBackend ? C_LIFECYCLE : ACCENT;
  const activeBg       = isBackend ? "rgba(217,119,6,0.08)" : "rgba(124,58,237,0.07)";
  const activeGlow     = isBackend ? "rgba(217,119,6,0.12)" : "rgba(124,58,237,0.12)";

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? activeBg : inactiveBg,
        border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`, // ★ 비활성 #555
        padding: `${cp(9)}px ${cp(18)}px`,
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: cp(3),
        cursor: "pointer",
        width: cp(172),
        boxSizing: "border-box",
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
      <div style={{ display: "flex", gap: cp(5), alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: FM, fontSize: cp(9), color: C_DATA }}>{item.num}</span>
        {item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(8),
            color: item.tagColor ?? C_LIFECYCLE,
            background: item.tagBg ?? "rgba(217,119,6,0.1)",
            padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
          }}>
            {item.tag}
          </span>
        )}
      </div>
    </div>
  );
}

// ─── CenterPanel — A타입 단순 직렬 ───────────────────────────────────────────

function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  // 피드백 루프 치수 (§17 PROCESS_RULES.md 준수)
  const NW   = cp(172);  // 노드 너비
  const SIDE = cp(46);   // 오른쪽 돌출 거리
  const AH1  = cp(22);   // ArrowDown 높이
  const NH   = cp(52);   // 노드 높이 근사값

  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#fdfdfd",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${cp(20)}px ${cp(20)}px`,
      overflow: "hidden",
    }}>
      {/* 상단 레이블 */}
      <div style={{ marginBottom: cp(16), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{
          fontFamily: FM, fontSize: cp(9.5), color: ACCENT,
          background: "rgba(124,58,237,0.09)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>1.2 로그인</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="프로세스 시작" sub="1.2 로그인" />
        <ArrowDown />

        {/* ② 1.2.1 → 1.2.2 구간 (피드백 루프 포함) */}
        <div style={{ position: "relative" }}>
          <SerialFlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
          <ArrowDown />
          <SerialFlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />

          {/*
            ★ 피드백 루프 SVG (PROCESS_RULES.md §17 5가지 규칙 준수)
              1. left: NW — 노드 오른쪽 끝 바깥, 겹침 없음
              2. y 좌표: NH/AH1 직접 계산 (퍼센트 추정 금지)
              3. 색상: #9ca3af (범례: 데이터 흐름) 한정
              4. <text>: dominantBaseline="central"
              5. 레이블 rect 중심 = x=SIDE
          */}
          {(() => {
            const y1 = Math.round(NH / 2);              // 1.2.1 중심 y
            const y2 = NH + AH1 + Math.round(NH / 2);  // 1.2.2 중심 y
            const mY = Math.round((y1 + y2) / 2);       // 수직선 중앙
            const LW = cp(48);
            const LH = cp(18);
            return (
              <svg
                width={SIDE + cp(4)}
                height={y2 + Math.round(NH / 2)}
                viewBox={`0 0 ${SIDE + cp(4)} ${y2 + Math.round(NH / 2)}`}
                fill="none"
                style={{
                  position: "absolute",
                  left: NW,          // ★ 노드 오른쪽 끝 바깥
                  top: 0,
                  overflow: "visible",
                  pointerEvents: "none",
                }}
              >
                {/* 루프 경로 */}
                <path
                  d={`M 0 ${y2} H ${SIDE} V ${y1} H 0`}
                  stroke={C_DATA}    // ★ #9ca3af
                  strokeWidth={cp(1.5)}
                  strokeDasharray={`${cp(5)} ${cp(3)}`}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* 화살촉 */}
                <path
                  d={`M ${cp(7)} ${y1 - cp(4)} L 0 ${y1} L ${cp(7)} ${y1 + cp(4)}`}
                  stroke={C_DATA}    // ★ #9ca3af
                  strokeWidth={cp(1.5)}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* 레이블 배경 */}
                <rect
                  x={SIDE - Math.round(LW / 2)}
                  y={mY - Math.round(LH / 2)}
                  width={LW} height={LH} rx={cp(4)}
                  fill="rgba(156,163,175,0.10)"
                  stroke="rgba(156,163,175,0.30)"
                  strokeWidth={cp(0.7)}
                />
                {/* 레이블 텍스트 — dominantBaseline="central" ★ */}
                <text
                  x={SIDE} y={mY}
                  dominantBaseline="central"
                  textAnchor="middle"
                  fill={C_DATA}      // ★ #9ca3af
                  fontSize={cp(8.5)}
                  fontFamily="'Noto Sans KR', sans-serif"
                  fontWeight="700"
                >
                  인증 실패 ↩
                </text>
              </svg>
            );
          })()}
        </div>

        <ArrowDown />

        {/* ③ 1.2.3 */}
        <SerialFlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />

        {/* ④ 종료 */}
        <ArrowDown />
        <FlowEnd label="접속 완료 및 활동 시작" />
        <FlowAutoTransition label="인증 및 권한 확인 완료 후, 각 역할에 맞는 대시보드로 자동 리다이렉트" />
      </div>

      <p style={{
        fontFamily: FN, fontSize: cp(10), color: "#d1d5db",
        marginTop: cp(16), letterSpacing: "0.3px",
      }}>
        세부 프로세스 정의 →
      </p>
    </div>
  );
}

// ─── MAIN SLIDE ──────────────────────────────────────────────────────────────

export default function Process_1_2_Slide() {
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
      {/* 헤더 */}
      <div style={{
        height: px(34), flexShrink: 0,
        background: "#fff", borderBottom: `${px(0.667)}px solid #e5e7eb`,
        display: "flex", alignItems: "center", gap: px(8),
        paddingLeft: px(14),
      }}>
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>1. 회원가입/생성 및 로그인</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>1.2 로그인</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 시스템 로그인</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          등록된 계정 정보를 입력하여 접속 권한을 검증받고, 역할(Role)에 맞는 메인 화면으로 진입하는 프로세스입니다.
        </p>
      </div>

      {/* 3-column body */}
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
