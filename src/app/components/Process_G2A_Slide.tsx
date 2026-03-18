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
  toRpItem("2.1.1", "신규 프로젝트 생성", "신규 프로젝트(워크스페이스) 생성 및 프로젝트 오너 지정", "screen", "최고 관리자/사내 임직원"),
  toRpItem("2.1.2", "프로젝트 기본 설정", "프로젝트명·설명·기간·고객사 매핑 등 기본 메타데이터 설정", "screen", "프로젝트 오너"),
  toRpItem("2.1.3", "프로젝트 등록", "프로젝트 생성 완료 후 시스템 DB 등록 및 프로젝트 고유 ID 자동 발번", "backend", "시스템 자동"),
  toRpItem("2.2.1", "알림 및 SLA 설정", "프로젝트별 SLA 임계치·알림 규칙·에스컬레이션 정책 설정", "screen", "프로젝트 오너"),
  toRpItem("2.2.2", "카테고리 및 유형 설정", "SR/인시던트 카테고리 트리 구성 및 유형(질문/장애/개선 등) 코드 관리", "screen", "프로젝트 오너"),
  toRpItem("2.2.3", "연동 시스템 설정", "외부 시스템(Jira·Slack·이메일 등) API 연동 설정 및 웹훅 구성", "screen", "프로젝트 오너"),
  toRpItem("2.2.4", "변경 환경 설정", "변경 관리 3-트랙(표준/일반/긴급) 분기 기준, CAB/ECAB 승인자 풀, 표준 변경 유형 사전 정의", "screen", "프로젝트 오너"),
  toRpItem("2.2.5", "프로젝트 키 설정", "프로젝트 고유 접두어 키(예: PROJ-001) 설정 및 티켓 번호 체계 구성", "screen", "프로젝트 오너"),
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
          L2: 2.1~2.2
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <FlowStart label="프로젝트 생성 시작" sub="2A. 초기·환경 설정" />
      <ArrowDown />
      <FlowL2Node num="2.1" title="프로젝트 초기 설정" l3Count={3} active={isL2Active(0, 3)} onClick={() => onSelect(0)} />
      <ArrowDown />
      <FlowL2Node num="2.2" title="프로젝트 환경 설정" l3Count={5} active={isL2Active(3, 5)} onClick={() => onSelect(3)} />
      <ArrowDown />
      <FlowEnd label="프로젝트 운영 준비 완료" />
    </div>
  );
}

/* ─── Main ─── */
export default function Process_G2A_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>2A. 프로젝트 초기 설정 · 환경 설정</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— L2: 2.1~2.2</span>
      </div>

      {/* 서브 캡션 바 */}
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          프로젝트 생성 및 시스템 등록(2.1)부터 SLA·카테고리·연동·변경환경·프로젝트 키 등 상세 환경 설정(2.2)까지 프로젝트 초기 구성 전과정을 다룹니다
        </p>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel
          subject="최고 관리자/사내 임직원 (프로젝트 오너) / 시스템"
          screen="프로젝트 생성 마법사 / 프로젝트 관리 화면 / 환경 설정 탭"
          description="신규 프로젝트 생성(2.1)이 완료되면 시스템이 고유 ID를 발번합니다. 이후 프로젝트 오너는 SLA 임계치, 카테고리 트리, 외부 시스템 연동, 변경 관리 트랙 기준, 프로젝트 키 등 운영에 필요한 전체 환경을 설정합니다(2.2)."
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
