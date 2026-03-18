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
  toRpItem("3.3.1", "AI 2-Layer 자동 분류", "1차 키워드 매칭 + 2차 LLM 2-Layer: 접수된 SR의 카테고리·유형·우선순위 AI 자동 판정 (Bypass + LLM 추론)", "backend", "시스템 자동"),
  toRpItem("3.3.2a", "[처리 담당자] 자동 분류 결과 검토 및 보정", "AI 분류 결과 확인 후 카테고리·우선순위 수동 조정", "screen", "처리 담당자"),
  toRpItem("3.3.2b", "[프로젝트 오너] 우선순위 독립 평가 및 Override", "자동 판정이 부적절한 경우 영향도·긴급도(영향도×긴급도) 독립 평가 후 Override", "screen", "프로젝트 오너"),
  toRpItem("3.3.2c", "고객사 담당자 분류 결과 확인", "소속 프로젝트 내 티켓 분류 결과 조회 (수정 권한 없음, 읽기 전용)", "screen", "고객사 계정"),
  toRpItem("3.3.3", "접수 이력 Append-only 자동 저장", "분류/보정 이력 단방향 메모(DB) 자동 기록 (수정/삭제 불가, 데이터 불변성 원칙)", "backend", "시스템 자동"),
  toRpItem("3.4.1", "자동 배정 규칙 실행", "사전 설정된 프로젝트/카테고리 기반 라우팅 규칙에 따른 자동 담당자 매칭", "backend", "시스템 자동"),
  toRpItem("3.4.2", "[프로젝트 오너] 수동 담당자 배정 및 이관", "자동 배정 실패/재배정 필요 시 수동으로 담당자 지정 또는 타 프로젝트로 이관", "screen", "프로젝트 오너"),
  toRpItem("3.4.3", "담당자 할당 알림 자동 발송", "배정된 담당자에게 이메일/시스템 알림 자동 전송", "backend", "시스템 자동"),
  toRpItem("3.5.1", "[처리 담당자] 단순 요청 조치 및 답변 등록", "할당된 티켓에 대해 조치 사항 기록 및 요청자에게 답변 전달", "screen", "처리 담당자"),
  toRpItem("3.5.2a", "요청자 조치 결과 확인 (고객사)", "고객사 담당자가 처리 결과를 확인하고 수용/반려 피드백", "screen", "고객사 계정"),
  toRpItem("3.5.2b", "요청자 조치 결과 확인 및 만족도 평가 (일반)", "처리 결과 수용/반려 및 만족도 평가 제출", "screen", "요청자"),
  toRpItem("3.5.3", "티켓 종료 처리 및 상태값 변경", "종료 이력 Append-only 저장 + 상태값 'Closed' 전환 + 만족도 통계 집계", "backend", "시스템 자동"),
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
          L2: 3.3~3.5
        </span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#9ca3af" }}>노드를 클릭해 세부 내용을 확인하세요</span>
      </div>

      <FlowStart label="SR 접수 완료" sub="3B. 분류 · 배정 · 처리 종료" />
      <ArrowDown />
      <FlowL2Node num="3.3" title="티켓 접수 및 분류" l3Count={5} active={isL2Active(0, 5)} onClick={() => onSelect(0)} />
      <ArrowDown />
      <FlowL2Node num="3.4" title="담당자 배정" l3Count={3} active={isL2Active(5, 3)} onClick={() => onSelect(5)} />
      <ArrowDown />
      <FlowL2Node num="3.5" title="티켓 처리 및 종료" l3Count={4} active={isL2Active(8, 4)} onClick={() => onSelect(8)} />
      <ArrowDown />
      <FlowEnd label="티켓 종료 (Closed)" />
    </div>
  );
}

/* ─── Main ─── */
export default function Process_G3B_Slide() {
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
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: ACCENT }}>3B. 티켓 분류 · 배정 · 처리 종료</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— L2: 3.3~3.5</span>
      </div>

      {/* 서브 캡션 바 */}
      <div style={{ height: px(28), flexShrink: 0, background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`, display: "flex", alignItems: "center", paddingLeft: px(14) }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          AI 2-Layer 자동 분류 후 사람이 검토·보정(3.3), 자동/수동 담당자 배정(3.4), 조치 등록·결과 확인·티켓 종료(3.5)까지 SR 처리 완결 흐름을 다룹니다
        </p>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ProcessLeftPanel
          subject="시스템 / 처리 담당자 / 프로젝트 오너 / 고객사 계정 / 일반 계정"
          screen="AI 분류 결과 화면 / 티켓 분류 보정 UI / 담당자 배정 화면 / 티켓 처리 상세 화면 / 만족도 평가 모달"
          description="접수된 SR은 AI 2-Layer(키워드 → LLM)로 자동 분류되고, 처리 담당자·프로젝트 오너가 결과를 검토·보정합니다(3.3). 이후 라우팅 규칙에 따라 자동 배정되며 실패 시 수동 배정합니다(3.4). 담당자가 조치 후 요청자가 결과를 확인·평가하면 시스템이 티켓을 종료합니다(3.5)."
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
