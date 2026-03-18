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

const ACCENT = "#0f766e";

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
  toRpItem("3.1.1a", "[총괄 관리자] 통합 대시보드 조회", "전체 프로젝트 티켓 현황·SLA 달성률·처리 지연 건 모니터링", "screen", "총괄 관리자"),
  toRpItem("3.1.1b", "[처리 담당자] 담당 티켓 워크스페이스 조회", "본인 배정 티켓 목록·우선순위별 정렬·처리 기한 확인", "screen", "처리 담당자"),
  toRpItem("3.1.1c", "[프로젝트 오너] KPI 대시보드 조회", "해당 프로젝트의 처리율·평균 해결 시간·카테고리별 분포 조회", "screen", "프로젝트 오너"),
  toRpItem("3.1.1d", "고객사 전용 대시보드 조회", "소속 고객사 프로젝트의 티켓 현황 및 SLA 모니터링 (타사 데이터 격리)", "screen", "고객사 계정"),
  toRpItem("3.1.2", "내 요청 내역(SR) 추적", "본인이 등록한 SR의 처리 상태·담당자·진행률 실시간 조회", "screen", "요청자/조회자"),
  toRpItem("3.1.3", "실시간 SLA 현황 집계", "프로젝트별 SLA 임계치 자동 산출 및 위반 임박 건 플래그 처리", "backend", "시스템 자동"),
  toRpItem("3.2.1a", "포털 간편 SR 등록", "카테고리 선택 → 제목/상세 입력 → 첨부파일 업로드 → 접수", "screen", "요청자"),
  toRpItem("3.2.1b", "위젯 SR 등록", "외부 웹사이트 내 임베디드 위젯을 통한 간소화 SR 접수", "screen", "요청자"),
  toRpItem("3.2.2", "[처리 담당자] 내부 임직원 대리 접수", "전화/이메일 등 비대면 채널로 접수된 건을 대리 등록", "screen", "처리 담당자"),
  toRpItem("3.2.3", "접수 완료 및 접수 번호 체번", "SR 고유 ID 자동 발번 및 초기 상태값 'Open' 설정", "backend", "시스템 자동"),
  toRpItem("3.2.4", "접수 확인 알림 자동 발송", "요청자에게 접수 완료 이메일/알림 자동 발송", "backend", "시스템 자동"),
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
          L2: 3.1~3.2
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <FlowStart label="시스템 접속" sub="3A. 대시보드 조회 · SR 등록" />
      <ArrowDown />
      <FlowL2Node num="3.1" title="대시보드 및 요청 조회" l3Count={6} active={isL2Active(0, 6)} onClick={() => onSelect(0)} />
      <ArrowDown />
      <FlowL2Node num="3.2" title="서비스 요청(SR) 등록" l3Count={5} active={isL2Active(6, 5)} onClick={() => onSelect(6)} />
      <ArrowDown />
      <FlowEnd label="SR 접수 완료 및 알림 발송" />
    </div>
  );
}

/* ─── Main ─── */
export default function Process_G3A_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>3. 인시던트/요청(SR) 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>3A. 대시보드 조회 · SR 등록</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— L2: 3.1~3.2</span>
      </div>

      {/* 서브 캡션 바 */}
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          역할별 맞춤 대시보드 렌더링(3.1)부터 포털·위젯·대리접수 3채널 SR 등록 및 자동 체번·알림 발송(3.2)까지의 요청 접수 초입 흐름을 다룹니다
        </p>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel
          subject="역할별 분기 (총괄 관리자 / 처리 담당자 / 프로젝트 오너 / 고객사 / 일반 계정 / 시스템)"
          screen="관리자 통합 대시보드 / 고객사 격리 대시보드 / 내 요청 목록 뷰 / SR 등록 폼 (포털/대리접수) / 접수 완료 스냅바"
          description="접속한 계정 역할에 따라 서로 다른 대시보드가 렌더링됩니다(3.1). 이후 사용자는 포털 간편 접수, 위젯, 대리접수 중 하나의 채널로 SR을 등록하며, 시스템이 자동으로 고유 번호를 부여하고 접수 확인 알림을 발송합니다(3.2)."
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
