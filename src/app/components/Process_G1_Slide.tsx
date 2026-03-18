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

const ACCENT = "#7c3aed";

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
  toRpItem("1.1.1", "관리자 회원 가입 및 로그인", "데이터누리 IT 관리자 계정 생성 및 시스템 로그인 (전사 설정 권한 보유)", "mixed", "최고 관리자/사내 임직원"),
  toRpItem("1.1.2", "고객사 관리자 회원 가입 및 로그인", "B2B 계약 고객사 관리자 계정 생성 및 로그인 (소속 회사 데이터에만 격리 접근)", "mixed", "고객사 계정"),
  toRpItem("1.1.3", "일반 사용자 회원 가입 및 로그인", "B2C 서비스 이용자 계정 생성 및 로그인 (포털·위젯 접근 권한만 보유)", "screen", "일반 계정"),
  toRpItem("1.2.1", "관리자 계정 일괄 등록", "CSV/엑셀 업로드를 통한 사내 임직원 계정 대량 일괄 생성 및 초기 권한 부여", "screen", "최고 관리자/사내 임직원"),
  toRpItem("1.2.2", "고객사 등록", "신규 B2B 고객사 조직 등록 및 데이터 격리 테넌트 생성", "screen", "최고 관리자/사내 임직원"),
  toRpItem("1.2.3", "사용자 통계", "전체 사용자 현황 통계 조회 (등급별·고객사별·활성/비활성 분포 대시보드)", "screen", "최고 관리자/사내 임직원"),
  toRpItem("1.2.4", "시스템 권한 설정", "글로벌 계정 등급(최고 관리자/사내 임직원/고객사/일반)별 시스템 접근 권한 설정 및 관리", "screen", "최고 관리자/사내 임직원"),
];

/* L2-L3 매핑 */
const L2_RANGES = [
  { num: "1.1", title: "개별 사용자 회원가입 및 로그인", l3Count: 3, startIdx: 0 },
  { num: "1.2", title: "사용자 관리 기본 설정", l3Count: 4, startIdx: 3 },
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
  const isL2Active = (startIdx: number, l3Count: number) => selected >= startIdx && selected < startIdx + l3Count;

  return (
    <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: cp(24), overflowY: "auto" }}>
      <div style={{ marginBottom: cp(18), display: "flex", alignItems: "center", gap: cp(8) }}>
        <span style={{ fontFamily: FM, fontSize: cp(9.5), color: ACCENT, background: hexToRgba(ACCENT, 0.1), padding: `${cp(2)}px ${cp(10)}px`, borderRadius: cp(20) }}>
          1.1~1.2 · 사용자 관리
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <FlowStart label="프로세스 시작" sub="1. 사용자 관리" />
      <ArrowDown />
      <FlowL2Node num="1.1" title="개별 사용자 회원가입 및 로그인" l3Count={3} active={isL2Active(0, 3)} onClick={() => onSelect(0)} />
      <ArrowDown />
      <FlowL2Node num="1.2" title="사용자 관리 기본 설정" l3Count={4} active={isL2Active(3, 4)} onClick={() => onSelect(3)} />
      <ArrowDown />
      <FlowEnd label="계정 활성화 및 설정 완료" />
    </div>
  );
}

/* ─── Main ─── */
export default function Process_G1_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>1. 사용자 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>1. 사용자 관리 프로세스</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 1.1~1.2 · 사용자 관리</span>
      </div>

      {/* 서브 캡션 바 */}
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          계정 등급(관리자/고객사/일반)에 따른 회원가입·로그인 분기부터 사용자 계정 일괄 등록, 고객사 등록, 시스템 권한 설정까지 전체 사용자 관리 흐름을 다룹니다
        </p>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel
          subject="최고 관리자 / 고객사 계정 / 일반 계정"
          screen="관리자 대시보드 / 고객사 대시보드 / 사용자 대시보드 / 사용자 관리 설정 화면"
          description="계정 등급에 따라 3가지 경로로 회원가입·로그인이 분기됩니다. 이후 관리자는 임직원 계정 일괄 등록, 고객사 테넌트 생성, 사용자 통계 조회, 글로벌 권한 설정 등 사용자 생애주기 전반을 관리합니다."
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
