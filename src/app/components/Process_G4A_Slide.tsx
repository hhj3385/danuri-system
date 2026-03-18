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
  toRpItem("4.1.1", "[처리 담당자] 변경 대상 자원 지정 및 시나리오 등록", "변경 대상 CI/시스템 선택, 작업 계획서, 일정 등록", "screen", "처리 담당자"),
  toRpItem("4.1.2", "[처리 담당자] 영향도/긴급도 평가 및 롤백 계획 작성", "영향도·긴급도 독립 평가 + 실패 시 롤백 체크리스트 작성", "screen", "처리 담당자"),
  toRpItem("4.1.3", "위험도 기반 3-트랙 승인 라우팅 판정", "영향도×긴급도 조합으로 표준/일반/긴급 트랙 자동 분기 판정 후 해당 승인 대기함으로 라우팅", "backend", "시스템 자동"),
  toRpItem("4.2.1a", "표준 변경 자동 승인", "사전 정의된 표준 변경 유형은 CAB 없이 시스템 자동 승인 처리", "backend", "시스템 자동"),
  toRpItem("4.2.1b", "[승인권자] 일반 변경 CAB 승인", "변경자문위원회(CAB) 심의 후 승인/조건부 승인/반려 결정", "screen", "승인권자"),
  toRpItem("4.2.1c", "[승인권자] 긴급 변경 ECAB 우회 승인", "장애/긴급 복구 등 ECAB 긴급 승인 프로세스 (1인 이상 승인권자 필수)", "screen", "승인권자"),
  toRpItem("4.2.2", "승인/반려 결정 및 이력 저장", "승인/반려 결과 Append-only DB 저장 + 결정 알림 자동 발송", "backend", "시스템 자동"),
  toRpItem("LB", "반려 시 4.1 변경 계획 수립 롤백", "상태값 'Rejected' 전환 + 롤백 트리거 실행 + 반려 이력 DB 저장 + 보정 요청 알림 발송", "backend", "Loop-back", {
    extraBadge: { label: "\u27F2 Rollback", color: "#d97706", bg: "rgba(217,119,6,0.1)" },
  }),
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
          L2: 4.1~4.2
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <FlowStart label="변경 관리 시작" sub="4A. 변경 계획 수립 · 승인" />
      <ArrowDown />
      <FlowL2Node num="4.1" title="변경 계획 수립" l3Count={3} active={isL2Active(0, 3)} onClick={() => onSelect(0)} />
      <ArrowDown />
      <FlowL2Node num="4.2" title="변경 승인 (CAB/ECAB)" l3Count={5} active={isL2Active(3, 5)} onClick={() => onSelect(3)} loopbackLabel="반려 시 4.1로" />
      <ArrowDown />
      <FlowEnd label="승인 완료 (변경 작업 진행)" />
    </div>
  );
}

/* ─── Main ─── */
export default function Process_G4A_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>4A. 변경 계획 수립 · 승인</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— L2: 4.1~4.2</span>
      </div>

      {/* 서브 캡션 바 */}
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          변경 대상 지정·리스크 평가·롤백 계획(4.1) 후 위험도 기반 3-트랙 분기로 표준 자동승인·CAB·ECAB 우회 승인 중 하나를 거치며, 반려 시 4.1로 Loop-back됩니다(4.2)
        </p>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel
          subject="처리 담당자 / 승인권자 / 시스템"
          screen="변경 계획서 등록 화면 / 트랙별 승인 대기함 / CAB 심의 화면 / ECAB 긴급 승인 뷰"
          description="처리 담당자가 변경 대상·시나리오·영향도를 등록하면(4.1.1~4.1.2), 시스템이 위험도 조합으로 3개 트랙 중 하나로 자동 라우팅합니다(4.1.3). 표준 변경은 시스템 자동 승인, 일반은 CAB 심의, 긴급은 ECAB 우회 승인을 거칩니다(4.2). 반려 시 상태값 Rejected + Loop-back으로 4.1 수정 요청이 발행됩니다."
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
