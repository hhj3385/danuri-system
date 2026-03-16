// Process_2_3_Slide.tsx
// "2.3. 권한 및 멤버 관리" — 그룹 2 · A타입 직렬
// 흐름: 시작 → 2.3.1 → 2.3.2 → 2.3.3 → 2.3.4(Lifecycle) → 종료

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

const ACCENT      = "#1d4ed8";
const C_START     = "#226bef";
const C_END       = "#111";
const C_ARROW     = "#374151";
const C_DATA      = "#9ca3af";
const C_BORDER    = "#555";
const C_LIFECYCLE = "#d97706";

// ─── L3 세부 데이터 ──────────────────────────────────────────────────────────

const L3_ITEMS: RpItem[] = [
  {
    num: "2.3.1",
    title: "그룹 및 권한 설정",
    description:
      "ITSM 내에서 사용할 역할(일반 사용자, 플랫폼 관리자, 승인권자 등)을 사전에 정의하고, 해당 그룹이 접근할 수 있는 메뉴와 기능의 범위를 설정합니다.",
    actions: [
      "그룹명, 그룹 수준 지정 및 신규 권한 그룹 생성.",
      "해당 그룹이 접근할 수 있는 메뉴(화면) 및 제어 권한(읽기/쓰기/삭제) 상세 설정.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
  },
  {
    num: "2.3.2",
    title: "멤버 계정 등록 및 초대",
    description:
      "프로젝트 워크스페이스에 실질적으로 참여할 새로운 사용자를 시스템 관리자가 직접 등록하거나 이메일을 통해 초대하는 기능입니다.",
    actions: [
      "사용자의 기본 정보(사용자명, ID 등) 수동 입력 및 프로젝트 멤버 풀(Pool)에 추가.",
      "필요 시 대상자 이메일로 시스템 접근(초대) 링크 자동 발송 (백엔드 로직).",
    ],
    typeLabel: "화면 + 백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
  },
  {
    num: "2.3.3",
    title: "사용자 권한(그룹) 할당 및 승인",
    description:
      "등록(또는 초대 수락)된 사용자 계정에 2.3.1에서 정의된 그룹을 매핑하여 실제 시스템 이용 권한을 활성화합니다.",
    actions: [
      "특정 사용자에게 소속 조직 및 권한 그룹(운영 실무자, 총괄 관리자 등) 매핑.",
      "사용자 계정의 상태를 '승인 대기'에서 '승인'으로 변경하여 본격적인 시스템 접속 및 활동 허용.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
  },
  {
    num: "2.3.4",
    title: "멤버 비활성화 및 업무 이관",
    description:
      "퇴사, 부서 이동, 프로젝트 철수 시 해당 사용자의 시스템 접근을 차단하고, 기존에 담당하던 업무를 안전하게 이관하여 시스템의 무결성을 유지합니다.",
    actions: [
      "계정 상태를 '미사용' 또는 '비활성'으로 변경하여 즉시 로그인 차단 (Soft Delete).",
      "해당 멤버가 담당자로 지정된 '처리 중' 티켓이 있을 경우, 다른 관리자(또는 미배정 풀)로 일괄 이관(Transfer) 강제 유도 및 처리.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Lifecycle",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.08)",
    stateManagement: true,
    stateLabel: "계정 생애 주기 종료 및 이관 완료",
    stateText:
      "이 노드는 정규 흐름 밖에 위치하는 예외 상태 전환 영역입니다. 인사 이벤트(퇴사/이동)에 의해 트리거되며, 미처리 티켓의 방치를 막는 중요한 보안 및 운영 로직입니다.",
  },
];

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="시스템 관리자 또는 총괄 관리자"
      version="v1.0 - 2026.03.04"
      screen="그룹 관리 화면, 사용자/멤버 관리 화면"
      description="프로젝트(워크스페이스)에 참여할 멤버를 구성하는 단계입니다. 역할 그룹을 정의하고 멤버를 초대한 뒤 적절한 권한을 매핑하며, 멤버 이탈(퇴사 등) 시 안전하게 업무를 이관하는 생애주기 관리까지 포함합니다."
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
        <line x1="6" y1="0" x2="6" y2={h - 8} stroke={color} strokeWidth="2.5"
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
        maxWidth: cp(340),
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
  const isLifecycle = item.tag === "Lifecycle";
  const isMixed     = item.typeLabel?.includes("+");

  const inactiveBg   = isLifecycle ? "#f0f0f0" : "#fff";
  const borderStyle  = isLifecycle ? "dashed" : "solid";
  const activeBorder = isLifecycle ? C_LIFECYCLE : ACCENT;
  const activeBg     = isLifecycle ? "rgba(217,119,6,0.08)" : "rgba(29,78,216,0.07)";
  const activeGlow   = isLifecycle ? "rgba(217,119,6,0.12)" : "rgba(29,78,216,0.12)";

  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 9999,
        background: active ? activeBg : inactiveBg,
        border: `${cp(1.5)}px ${borderStyle} ${active ? activeBorder : C_BORDER}`,
        padding: `${cp(9)}px ${cp(18)}px`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: cp(3),
        cursor: "pointer", width: cp(180), boxSizing: "border-box",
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
        {isMixed && !item.tag && (
          <span style={{
            fontFamily: FN, fontSize: cp(7.5), color: ACCENT,
            background: "rgba(29,78,216,0.08)",
            padding: `${cp(1)}px ${cp(4)}px`, borderRadius: cp(20),
          }}>
            화면+백엔드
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
          background: "rgba(29,78,216,0.09)",
          padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20),
        }}>2.3 권한 및 멤버 관리</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        <FlowStart label="프로세스 시작" sub="2.3 권한 및 멤버 관리" />
        <ArrowDown />

        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown dashed />

        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />

        <FlowEnd label="계정 상태 관리 및 종료" />
        <FlowAutoTransition label="초기 셋업 완료 후, 3.1 SR 등록 (실제 시스템 운영) 프로세스로 이동" />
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

export default function Process_2_3_Slide() {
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
          2. 프로젝트 관리
        </span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>
          2.3 권한 및 멤버 관리
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 프로젝트 참여자 초대 및 권한 할당
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          멤버를 시스템에 등록/초대하고, 역할 기반 접근 제어(RBAC)를 통해 체계적인 업무 권한을 설정하는 프로세스입니다.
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
