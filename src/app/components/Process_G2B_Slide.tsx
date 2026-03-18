import { useState } from "react";
import React from "react";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";
import { ProcessRightPanel, rpTypeMeta, RpItem } from "./ProcessRightPanel";

const S  = 2.65;
const LP = S * 0.78;
const RP = S * 0.612;
const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";
function px(n: number) { return Math.round(n * S); }
function lp(n: number) { return Math.round(n * LP); }
function rp(n: number) { return Math.round(n * RP); }
function cp(n: number) { return Math.round(n * S * 0.60); }

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

const ACCENT = "#1d4ed8";

function toRpItem(
  num: string, title: string, description: string,
  type: "screen" | "backend" | "lifecycle" | "mixed",
  tag?: string,
  extra?: { extraBadge?: { label: string; color: string; bg: string } }
): RpItem {
  const m = rpTypeMeta(type);
  return {
    num, title, description,
    actions: [description],
    typeLabel: m.label, typeColor: m.color, typeBg: m.bg, accentColor: m.accent,
    ...(tag ? { tag } : {}),
    ...(extra?.extraBadge ? { extraBadge: extra.extraBadge } : {}),
  };
}

const ITEMS: RpItem[] = [
  toRpItem("2.3.1", "프로젝트 멤버 관리", "프로젝트에 멤버 초대·제거, 고객사 담당자 연결 및 멤버 목록 관리", "screen", "프로젝트 오너"),
  toRpItem("2.3.2", "역할 및 권한 설정", "프로젝트 내 역할(프로젝트 오너/승인권자/처리 담당자/요청자) 정의 및 멤버별 역할 부여", "screen", "프로젝트 오너"),
  toRpItem("2.3.3", "고객사 프로젝트 내 권한 관리", "고객사 관리자가 소속 프로젝트 내에서 자기 회사 직원의 역할·권한을 관리 (프로젝트 테넌트 내 격리, 전사 설정 접근 불가)", "screen", "고객사 계정"),
];

/* ─── Divider ─── */
function Divider() {
  return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />;
}

/* ─── ArrowDown ─── */
function ArrowDown() {
  return (
    <div style={{ height: cp(22), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={cp(12)} height={cp(22)} viewBox="0 0 12 22" fill="none">
        <line x1="6" y1="0" x2="6" y2="14" stroke="#374151" strokeWidth="2.5" />
        <path d="M2 10L6 21L10 10" fill="#374151" />
      </svg>
    </div>
  );
}

/* ─── FlowStart / FlowEnd ─── */
function FlowStart({ label, sub }: { label: string; sub: string }) {
  return (
    <div style={{ background: ACCENT, borderRadius: cp(8), padding: `${cp(10)}px ${cp(24)}px`, textAlign: "center" }}>
      <div style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 700, color: "#fff" }}>{label}</div>
      <div style={{ fontFamily: FM, fontSize: cp(8), color: "rgba(255,255,255,0.7)", marginTop: cp(2) }}>{sub}</div>
    </div>
  );
}

function FlowEnd({ label }: { label: string }) {
  return (
    <div style={{ background: "#111", borderRadius: cp(8), padding: `${cp(10)}px ${cp(24)}px`, textAlign: "center" }}>
      <div style={{ fontFamily: FN, fontSize: cp(10), fontWeight: 700, color: "#fff" }}>{label}</div>
    </div>
  );
}

/* ─── FlowL2Node ─── */
function FlowL2Node({ num, title, l3Count, active, onClick }: { num: string; title: string; l3Count: number; active: boolean; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: active ? hexToRgba(ACCENT, 0.12) : hexToRgba(ACCENT, 0.06),
        border: active ? `2px solid ${ACCENT}` : `1.5px solid ${hexToRgba(ACCENT, 0.3)}`,
        borderRadius: 9999,
        padding: `${cp(12)}px ${cp(28)}px`,
        cursor: "pointer",
        textAlign: "center",
        transition: "all 0.15s ease",
      }}
    >
      <div style={{ fontFamily: FM, fontSize: cp(9), color: ACCENT, fontWeight: 600 }}>{num}</div>
      <div style={{ fontFamily: FN, fontSize: cp(10.5), fontWeight: 700, color: "#111", marginTop: cp(2) }}>{title}</div>
      <div style={{ fontFamily: FN, fontSize: cp(8), color: "#9ca3af", marginTop: cp(2) }}>{l3Count}개 세부 단계</div>
    </div>
  );
}

/* ─── CenterPanel ─── */
function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const isL2Active = (startIdx: number, count: number) => selected >= startIdx && selected < startIdx + count;

  return (
    <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: cp(24), overflowY: "auto" }}>
      <div style={{ marginBottom: cp(18), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: ACCENT, background: hexToRgba(ACCENT, 0.1), padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>
          L2: 2.3
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <FlowStart label="멤버 관리 시작" sub="2B. 권한 및 멤버 관리" />
      <ArrowDown />
      <FlowL2Node num="2.3" title="권한 및 멤버 관리" l3Count={3} active={isL2Active(0, 3)} onClick={() => onSelect(0)} />
      <ArrowDown />
      <FlowEnd label="역할 및 권한 설정 완료" />
    </div>
  );
}

/* ─── Main ─── */
export default function Process_G2B_Slide() {
  const [selected, setSelected] = useState(0);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        e.stopImmediatePropagation();
        setSelected((p) => Math.min(p + 1, ITEMS.length - 1));
      } else if (e.key === "ArrowLeft") {
        e.stopImmediatePropagation();
        setSelected((p) => Math.max(p - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: FP }}>
      {/* 헤더 */}
      <div style={{ height: px(34), flexShrink: 0, background: "#fff", borderBottom: `${px(0.667)}px solid #e5e7eb`, display: "flex", alignItems: "center", gap: px(8), paddingLeft: px(14) }}>
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>2. 프로젝트 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>2B. 권한 및 멤버 관리</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— L2: 2.3</span>
      </div>

      {/* 서브 캡션 바 */}
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          프로젝트 멤버 초대·제거, 역할(프로젝트 오너/승인권자/처리 담당자/요청자) 정의, 고객사 계정의 프로젝트 내 격리 권한 관리까지 프로젝트 접근 제어 전반을 다룹니다
        </p>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel
          subject="최고 관리자/사내 임직원 (프로젝트 오너) / 고객사 계정"
          screen="프로젝트 멤버 관리 화면 / 역할 설정 탭 / 고객사 권한 설정 뷰"
          description="프로젝트 오너가 멤버를 초대하고(2.3.1) 역할을 부여한 후(2.3.2), 고객사 계정은 소속 테넌트 내에서 자사 직원의 권한을 독립 관리합니다(2.3.3). 전사 설정 접근은 불가하며 프로젝트 테넌트 내 격리가 보장됩니다."
          version="v2.0 - 2026.03.18"
        >
          <LpStandardLegend />
        </ProcessLeftPanel>

        <CenterPanel selected={selected} onSelect={setSelected} />

        <ProcessRightPanel
          items={ITEMS}
          selected={selected}
          onSelect={setSelected}
          tabAccentColor={ACCENT}
        />
      </div>
    </div>
  );
}
