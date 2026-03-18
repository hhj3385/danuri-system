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

const ACCENT = "#b45309";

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
  toRpItem("4.3.1", "[처리 담당자] 실제 변경 작업 실행 및 형상 이관", "승인된 계획대로 실제 시스템 변경 작업 수행 및 형상 배포", "screen", "처리 담당자"),
  toRpItem("4.3.2", "[처리 담당자] 작업 과정 Append-only 수동 기록", "작업 단계별 진행 상황·이슈·우회 사항 수동 기록 (수정/삭제 불가, 데이터 불변성)", "screen", "처리 담당자"),
  toRpItem("4.3.3", "상태값 전환 및 이력 시스템 스냅샷 저장", "상태값 'In Progress' \u2192 'Implemented' 전환 + 작업 이력 DB 스냅샷 저장", "backend", "시스템 자동"),
  toRpItem("4.4.1", "[처리 담당자] 테스트 체크리스트 결과 등록", "사전 정의된 테스트 항목별(기능/성능/보안) Pass/Fail 결과 입력", "screen", "처리 담당자"),
  toRpItem("4.4.2a", "[처리 담당자] 증빙 산출물 첨부 및 종합 의견 작성", "테스트 스크린샷·로그 첨부 + 종합 판단 의견 기록", "screen", "처리 담당자"),
  toRpItem("4.4.2b", "고객사 UAT 결과 확인 및 피드백", "고객사 관점 테스트 결과 확인 및 수용/반려 피드백 제출", "screen", "고객사 계정"),
  toRpItem("LB", "테스트 실패 시 4.3 작업 수행 롤백", "치명적 결함 발견 시: 상태값 'Failed' 전환 + 롤백 트리거 실행 + 실패 이력 DB 저장 + 재작업 요청 알림 발송", "backend", "Loop-back", {
    extraBadge: { label: "\u27F2 Rollback", color: "#d97706", bg: "rgba(217,119,6,0.1)" },
  }),
  toRpItem("4.5.1a", "[프로젝트 오너] 배포 결과 확정", "최종 배포 결과를 4단계(성공/부분 성공/실패/롤백) 중 선택 확정", "screen", "프로젝트 오너"),
  toRpItem("4.5.1b", "고객사 배포 결과 확인", "변경 배포 결과를 조회하고 최종 확인 피드백", "screen", "고객사 계정"),
  toRpItem("4.5.2", "[처리 담당자] 사후 조치 모니터링 체크", "배포 후 일정 기간 모니터링 수행 및 이상 여부 확인 기록", "screen", "처리 담당자"),
  toRpItem("4.5.3", "티켓 생애주기 최종 종료 및 DB Read-only 전환", "상태값 'Closed' 최종 전환 + 전체 이력 Read-only 잠금 + 통계 집계 반영", "backend", "시스템 자동"),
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
function FlowL2Node({ num, title, l3Count, active, onClick, loopbackLabel }: { num: string; title: string; l3Count: number; active: boolean; onClick: () => void; loopbackLabel?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: cp(10) }}>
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
      {loopbackLabel && (
        <div style={{
          border: "1.5px dashed #d97706",
          borderRadius: cp(16),
          padding: `${cp(4)}px ${cp(12)}px`,
          fontFamily: FN,
          fontSize: cp(8),
          color: "#d97706",
          background: "rgba(217,119,6,0.06)",
          whiteSpace: "nowrap",
        }}>
          {"\u21A9"} {loopbackLabel}
        </div>
      )}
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
          L2: 4.3~4.5
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <FlowStart label="변경 승인 완료" sub="4B. 변경 작업 · 테스트 · 배포 종료" />
      <ArrowDown />
      <FlowL2Node num="4.3" title="변경 작업 수행" l3Count={3} active={isL2Active(0, 3)} onClick={() => onSelect(0)} />
      <ArrowDown />
      <FlowL2Node num="4.4" title="테스트 및 검증" l3Count={4} active={isL2Active(3, 4)} onClick={() => onSelect(3)} loopbackLabel="테스트 실패 시 4.3으로" />
      <ArrowDown />
      <FlowL2Node num="4.5" title="배포 및 변경 종료" l3Count={4} active={isL2Active(7, 4)} onClick={() => onSelect(7)} />
      <ArrowDown />
      <FlowEnd label="변경 종료 (Closed, DB Read-only 전환)" />
    </div>
  );
}

/* ─── Main ─── */
export default function Process_G4B_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>4. 변경 관리</span>
        <Divider />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>4B. 변경 작업 · 테스트 · 배포 종료</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— L2: 4.3~4.5</span>
      </div>

      {/* 서브 캡션 바 */}
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          승인 후 실제 작업 실행 및 Append-only 이력 기록(4.3), 테스트 체크리스트·UAT·Loop-back(4.4), 4단계 배포 결과 확정·모니터링·티켓 최종 종료(4.5)까지 변경 완결 흐름을 다룹니다
        </p>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel
          subject="처리 담당자 / 프로젝트 오너 / 고객사 계정 / 시스템"
          screen="티켓 상세 처리 화면 / 테스트 결과 입력 폼 / UAT 확인 뷰 / 배포 결과 확정 화면 / 사후 모니터링 체크 화면"
          description="승인된 계획대로 변경 작업을 실행하며 단방향 메모로 이력을 기록합니다(4.3). 테스트 체크리스트와 고객사 UAT를 수행하고 치명적 결함 시 4.3으로 Loop-back합니다(4.4). 배포 결과를 4단계(성공/부분/실패/롤백) 중 확정하고 사후 모니터링 후 티켓을 최종 종료합니다(4.5)."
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
