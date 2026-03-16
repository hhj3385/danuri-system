// Process_4_5_Slide.tsx
// "4.5. 배포 및 변경 종료" — 그룹 4 · A타입 단순 직렬
// 흐름: 시작 → 4.5.1(배포 계획·screen) → 4.5.2(결과 기록·screen)
//        → 4.5.3(사후 조치·mixed) → 4.5.4(최종 종료·lifecycle) → 종료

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
    num: "4.5.1",
    title: "배포 계획 및 시나리오 확정",
    description:
      "테스트가 완료된 변경 사항을 실제 운영 환경에 반영하기 위한 구체적인 배포 예정일과 상세 절차(시나리오)를 최종적으로 수립합니다.",
    actions: [
      "최종 배포 일시 지정 및 단계별 배포 절차/계획 텍스트 입력.",
      "[검토 요청] 승인권자에게 최종 배포 시나리오에 대한 마지막 컨펌 요청.",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: C_START,
  },
  {
    num: "4.5.2",
    title: "실행 결과 및 상세 내역 기록",
    description:
      "배포 수행 직후, 실제 변경 작업이 어떻게 마무리되었는지 4가지 상태값(성공, 부분 성공, 실패, 롤백) 중 하나를 선택하고 상세 내용을 기록합니다.",
    actions: [
      "[상태 선택] 성공(Success) / 부분 성공(Partial) / 실패(Failure) / 롤백(Rollback) 중 배포 결과 지정.",
      "변경 결과에 대한 상세 처리 내용 및 특이사항 기술 (이력 박제).",
    ],
    typeLabel: "화면 (프론트)",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
  },
  {
    num: "4.5.3",
    title: "사후 조치 및 모니터링 수행",
    description:
      "배포 완료 후 시스템 안정화를 위해 필수적으로 수행해야 하는 후속 작업들을 체크리스트 기반으로 관리합니다.",
    actions: [
      "모니터링 완료, 문서 업데이트, 관계자 공지 등 사후 조치 항목 체크 수행.",
      "[환경설정 연동] 사후 조치 리스트 역시 '2.2 프로젝트 환경 설정'의 공통 코드 설정을 통해 유연하게 관리 가능.",
    ],
    typeLabel: "화면 + 백엔드",
    typeColor: "#6b7280",
    typeBg: "rgba(107,114,128,0.08)",
    accentColor: ACCENT,
    tag: "Checklist",
    tagColor: ACCENT,
    tagBg: "rgba(245,158,11,0.1)",
  },
  {
    num: "4.5.4",
    title: "변경 프로세스 최종 종료",
    description:
      "모든 작업과 사후 조치가 완료되었음을 승인하고 티켓의 생애주기를 공식적으로 종료합니다.",
    actions: [
      "티켓의 최종 상태를 '완료(Closed)'로 변경하고 더 이상의 수정이 불가능하도록 레코드 확정.",
      "요청자에게 최종 처리 결과 알림(Success / Partial / Fail 등) 발송 및 프로세스 종료.",
    ],
    typeLabel: "Lifecycle",
    typeColor: C_LIFECYCLE,
    typeBg: "rgba(217,119,6,0.1)",
    accentColor: C_LIFECYCLE,
    tag: "Lifecycle / Closed",
    tagColor: C_LIFECYCLE,
    tagBg: "rgba(217,119,6,0.1)",
    stateManagement: true,
    stateLabel: "프로세스 종료 및 이력 확정 (Closed)",
    stateText:
      "모든 조치가 완료된 후 [저장] 시, 티켓은 읽기 전용(Read-only) 상태로 전환되어 투명한 감사 증적(Audit Trail)을 보장합니다.",
  },
];

// ─── 배포 결과 상태 카드 (4.5.2 extraContent) ───────────────────────────────

const DEPLOY_STATUSES = [
  { label: "Success",  ko: "성공",     color: "#10b981", bg: "rgba(16,185,129,0.08)",  desc: "계획된 모든 변경이 정상 반영됨" },
  { label: "Partial",  ko: "부분 성공", color: "#f59e0b", bg: "rgba(245,158,11,0.08)", desc: "일부 항목만 반영되어 추가 조치 필요" },
  { label: "Failure",  ko: "실패",     color: "#dc2626", bg: "rgba(220,38,38,0.07)",  desc: "배포 실패, 원인 분석 및 재시도 필요" },
  { label: "Rollback", ko: "롤백",     color: "#6b7280", bg: "rgba(107,114,128,0.07)", desc: "이전 상태로 복원, 재계획 후 재시도" },
];

function DeployStatusCard() {
  return (
    <div style={{
      border: `${cp(0.8)}px solid rgba(245,158,11,0.25)`,
      borderRadius: cp(8), overflow: "hidden",
    }}>
      {/* 헤더 */}
      <div style={{
        background: "rgba(245,158,11,0.08)",
        borderBottom: `${cp(0.8)}px solid rgba(245,158,11,0.2)`,
        padding: `${cp(5)}px ${cp(10)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        <svg width={cp(11)} height={cp(11)} viewBox="0 0 16 16" fill="none">
          <rect x="2" y="2" width="12" height="12" rx="2" stroke={ACCENT} strokeWidth="1.5" />
          <path d="M5 8l2 2 4-4" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), fontWeight: 700, color: "#b45309" }}>
          배포 결과 상태값
        </span>
        <span style={{
          fontFamily: FN, fontSize: cp(7.5), color: "#92400e",
          background: "rgba(245,158,11,0.15)", borderRadius: cp(20),
          padding: `${cp(1)}px ${cp(6)}px`, marginLeft: "auto", whiteSpace: "nowrap",
        }}>
          4가지 중 택 1
        </span>
      </div>
      {/* 상태 목록 */}
      <div style={{ padding: `${cp(8)}px ${cp(10)}px`, display: "flex", flexDirection: "column", gap: cp(5) }}>
        {DEPLOY_STATUSES.map((s, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "flex-start", gap: cp(8),
            padding: `${cp(5)}px ${cp(8)}px`,
            background: s.bg,
            borderLeft: `${cp(2.5)}px solid ${s.color}`,
            borderRadius: `0 ${cp(5)}px ${cp(5)}px 0`,
          }}>
            <span style={{
              fontFamily: FM, fontSize: cp(7.5), color: s.color,
              background: `${s.color}20`,
              padding: `${cp(1)}px ${cp(5)}px`, borderRadius: cp(20),
              whiteSpace: "nowrap", flexShrink: 0, marginTop: cp(1),
            }}>
              {s.label}
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: cp(2) }}>
              <span style={{ fontFamily: FN, fontSize: cp(9.5), fontWeight: 700, color: s.color }}>
                {s.ko}
              </span>
              <span style={{ fontFamily: FN, fontSize: cp(8.5), color: "#6b7280", lineHeight: 1.5 }}>
                {s.desc}
              </span>
            </div>
          </div>
        ))}
        <p style={{
          fontFamily: FN, fontSize: cp(8.5), color: "#9ca3af",
          marginTop: cp(3), lineHeight: 1.55,
          borderTop: `${cp(0.6)}px dashed #e5e7eb`, paddingTop: cp(6),
        }}>
          '부분 성공' · '롤백' 데이터는 변경 성공률 지표 및 장애 예방 통계의 핵심 원천 데이터입니다.
        </p>
      </div>
    </div>
  );
}

// ─── 사후 조치 체크리스트 카드 (4.5.3 extraContent) ──────────────────────────

const POST_CHECKS = [
  { label: "모니터링 완료",     note: "배포 후 일정 시간 시스템 이상 없음 확인" },
  { label: "문서 업데이트",     note: "운영 매뉴얼, API 문서 등 변경 사항 반영" },
  { label: "관계자 공지",       note: "변경 결과를 이해관계자에게 공식 통보" },
  { label: "롤백 절차 확인",    note: "비상시 즉시 롤백 가능 여부 최종 점검" },
];

function PostCheckCard() {
  return (
    <div style={{
      border: `${cp(0.8)}px solid rgba(245,158,11,0.25)`,
      borderRadius: cp(8), overflow: "hidden",
    }}>
      <div style={{
        background: "rgba(245,158,11,0.08)",
        borderBottom: `${cp(0.8)}px solid rgba(245,158,11,0.2)`,
        padding: `${cp(5)}px ${cp(10)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        <svg width={cp(11)} height={cp(11)} viewBox="0 0 16 16" fill="none">
          <path d="M3 4h10M3 8h7M3 12h5" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), fontWeight: 700, color: "#b45309" }}>
          사후 조치 체크리스트
        </span>
        <span style={{
          fontFamily: FN, fontSize: cp(7.5), color: "#92400e",
          background: "rgba(245,158,11,0.15)", borderRadius: cp(20),
          padding: `${cp(1)}px ${cp(6)}px`, marginLeft: "auto", whiteSpace: "nowrap",
        }}>
          환경설정 연동 가능
        </span>
      </div>
      <div style={{ padding: `${cp(8)}px ${cp(10)}px`, display: "flex", flexDirection: "column", gap: cp(5) }}>
        {POST_CHECKS.map((c, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "flex-start", gap: cp(7),
            padding: `${cp(5)}px ${cp(8)}px`,
            background: "#fff",
            border: `${cp(0.6)}px solid #f0f0f0`,
            borderRadius: cp(6),
          }}>
            <div style={{
              width: cp(11), height: cp(11), flexShrink: 0, marginTop: cp(1),
              border: `${cp(1.2)}px solid ${ACCENT}`,
              borderRadius: cp(3),
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(245,158,11,0.06)",
            }}>
              <svg width={cp(7)} height={cp(7)} viewBox="0 0 10 10" fill="none">
                <path d="M2 5l2.5 2.5L8 2.5" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: cp(1) }}>
              <span style={{ fontFamily: FN, fontSize: cp(9.5), fontWeight: 700, color: "#374151" }}>
                {c.label}
              </span>
              <span style={{ fontFamily: FN, fontSize: cp(8.5), color: "#9ca3af", lineHeight: 1.5 }}>
                {c.note}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 감사 증적 카드 (4.5.4 extraContent) ────────────────────────────────────

function AuditCard() {
  return (
    <div style={{
      background: "rgba(217,119,6,0.03)",
      border: `${cp(0.8)}px solid rgba(217,119,6,0.25)`,
      borderRadius: cp(8), overflow: "hidden",
    }}>
      <div style={{
        background: "rgba(217,119,6,0.08)",
        borderBottom: `${cp(0.8)}px solid rgba(217,119,6,0.2)`,
        padding: `${cp(5)}px ${cp(10)}px`,
        display: "flex", alignItems: "center", gap: cp(6),
      }}>
        <svg width={cp(11)} height={cp(11)} viewBox="0 0 16 16" fill="none">
          <path d="M8 2L2 5v4c0 3 2.5 5.3 6 6 3.5-.7 6-3 6-6V5L8 2z" stroke={C_LIFECYCLE} strokeWidth="1.4" />
          <path d="M5.5 8l2 2 3-3" stroke={C_LIFECYCLE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span style={{ fontFamily: FM, fontSize: cp(8.5), fontWeight: 700, color: C_LIFECYCLE }}>
          감사 증적 (Audit Trail)
        </span>
        <span style={{
          fontFamily: FN, fontSize: cp(7.5), color: C_LIFECYCLE,
          background: "rgba(217,119,6,0.15)", borderRadius: cp(20),
          padding: `${cp(1)}px ${cp(6)}px`, marginLeft: "auto", whiteSpace: "nowrap",
        }}>
          Read-only 확정
        </span>
      </div>
      <div style={{ padding: `${cp(8)}px ${cp(10)}px`, display: "flex", flexDirection: "column", gap: cp(6) }}>
        <p style={{ fontFamily: FN, fontSize: cp(9.5), color: "#374151", lineHeight: 1.65 }}>
          [저장] 완료 시 티켓은 <strong>읽기 전용(Read-only)</strong>으로 전환됩니다. 이후 모든 변경 이력은 감사(Audit)를 위한 <strong>Source of Truth DB</strong>에 영구 저장됩니다.
        </p>
        <div style={{
          display: "flex", flexDirection: "column", gap: cp(4),
          padding: `${cp(6)}px ${cp(8)}px`,
          background: "rgba(217,119,6,0.05)",
          border: `${cp(0.6)}px dashed rgba(217,119,6,0.25)`,
          borderRadius: cp(6),
        }}>
          {[
            { dot: C_LIFECYCLE, text: "티켓 상태: 완료(Closed) — 수정 불가" },
            { dot: "#10b981",   text: "이력 데이터 영구 보존 (삭제 불가)" },
            { dot: "#226bef",   text: "요청자에게 최종 결과 알림 자동 발송" },
          ].map((r, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: cp(7) }}>
              <div style={{ width: cp(5), height: cp(5), borderRadius: "50%", background: r.dot, flexShrink: 0 }} />
              <span style={{ fontFamily: FN, fontSize: cp(9.5), color: "#374151" }}>{r.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── LeftPanel ───────────────────────────────────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="업무 담당자 및 승인권자"
      version="v1.0 - 2026.03.04"
      screen="티켓 상세 화면 / 배포 및 변경 결과 입력 탭"
      description="4.4 테스트 검증 결과를 토대로 최종 배포 일정을 수립합니다. 실제 배포 수행 후 '성공'뿐만 아니라 '부분 성공', '롤백' 등의 정교한 결과 상태를 기록하여 향후 장애 분석의 기초 데이터로 활용하며, 사후 조치 체크리스트를 통해 운영 안정성을 확보합니다."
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
        maxWidth: cp(440),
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
  const isMixed     = item.typeLabel?.includes("+");
  const borderStyle = isLifecycle ? "dashed" : "solid";
  const activeBorder = isLifecycle ? C_LIFECYCLE : isMixed ? ACCENT : C_START;
  const activeBg     = isLifecycle
    ? "rgba(217,119,6,0.08)" : isMixed
    ? "rgba(245,158,11,0.07)" : "rgba(34,107,239,0.07)";
  const activeGlow   = isLifecycle
    ? "rgba(217,119,6,0.12)" : isMixed
    ? "rgba(245,158,11,0.12)" : "rgba(34,107,239,0.12)";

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
        }}>4.5 배포 및 변경 종료</span>
        <span style={{ fontFamily: FN, fontSize: cp(9.5), color: C_DATA }}>
          노드를 클릭해 세부 내용을 확인하세요
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ① 시작 */}
        <FlowStart label="4.4에서 유입 (테스트 및 검증 완료)" sub="4.5 배포 및 변경 종료" />
        <ArrowDown />

        {/* ② 4.5.1 배포 계획 확정 */}
        <FlowNode item={L3_ITEMS[0]} active={selected === 0} onClick={() => onSelect(0)} />
        <ArrowDown />

        {/* ③ 4.5.2 실행 결과 기록 */}
        <FlowNode item={L3_ITEMS[1]} active={selected === 1} onClick={() => onSelect(1)} />
        <ArrowDown />

        {/* ④ 4.5.3 사후 조치 */}
        <FlowNode item={L3_ITEMS[2]} active={selected === 2} onClick={() => onSelect(2)} />
        <ArrowDown />

        {/* ⑤ 4.5.4 최종 종료 */}
        <FlowNode item={L3_ITEMS[3]} active={selected === 3} onClick={() => onSelect(3)} />
        <ArrowDown />

        {/* ⑥ 종료 */}
        <FlowEnd label="프로세스 종료 및 아카이빙" />
        <FlowAutoTransition label="티켓 최종 종료 후, 모든 변경 이력은 감사(Audit)를 위한 Source of Truth DB로 영구 저장" />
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

export default function Process_4_5_Slide() {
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
          4.5 배포 및 변경 종료
        </span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>
          — 최종 배포 및 사후 결과 기록
        </span>
      </div>

      {/* ── 서브 캡션 ── */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          최종 배포 계획을 확정하고 실행 결과를 기록하며, 모니터링 및 문서화 등의 사후 조치를 끝으로 티켓의 생애주기를 공식 종료하는 프로세스입니다.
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
          extraContent={(_item, idx) => {
            if (idx === 1) return <DeployStatusCard />;
            if (idx === 2) return <PostCheckCard />;
            if (idx === 3) return <AuditCard />;
            return null;
          }}
        />
      </div>
    </div>
  );
}

function Divider() {
  return <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9", flexShrink: 0 }} />;
}
