import { useState } from "react";
import React from "react";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";
import { ProcessRightPanel, rpTypeMeta, RpItem } from "./ProcessRightPanel";

const S  = 2.65;
const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";
function px(n: number) { return Math.round(n * S); }
function rgba(hex: string, a: number) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}

const ACCENT = "#0f766e";
const VW = 900, VH = 1050;
const AC = "#5eead4";

function toRpItem(
  num: string, title: string, description: string,
  type: "screen" | "backend" | "lifecycle" | "mixed",
  tag?: string,
): RpItem {
  const m = rpTypeMeta(type);
  return { num, title, description, actions: [description],
    typeLabel: m.label, typeColor: m.color, typeBg: m.bg, accentColor: m.accent,
    ...(tag ? { tag } : {}) };
}

const ITEMS: RpItem[] = [
  toRpItem("3.3.1",  "AI 자동 분류",               "3.2.2 체번 완료 후 트리거. 카테고리·유형·우선순위 AI 자동 판정 (Bypass 키워드 매칭 + LLM 2차 추론)",                                                          "backend", "시스템"),
  toRpItem("3.3.2a", "자동 분류 결과 검토 및 보정", "AI 분류 결과 확인 후 카테고리·우선순위 수동 조정. 보정 완료 → 3.3.3 Append-only 이력 저장",                                                                    "screen",  "Agent"),
  toRpItem("3.3.2b", "우선순위 평가 및 수동 조정",  "자동 판정 부적절 시 영향도·긴급도 독립 평가 후 Override. 완료 → 3.3.3 Append-only 이력 저장",                                                                 "screen",  "PM"),
  toRpItem("3.3.3",  "접수 이력 자동 저장",         "분류·보정 이력 단방향 Append-only DB 저장 (수정/삭제 불가, 데이터 불변성 원칙). 완료 → 3.4 배정 트리거",                                                         "backend", "시스템"),
  toRpItem("3.4.1",  "자동 배정 규칙 실행",         "사전 설정된 라우팅 규칙으로 담당자 자동 매칭. 성공 → 3.4.3 알림 / 실패 → 3.4.2 PM 수동 배정",                                                                   "backend", "시스템"),
  toRpItem("3.4.2",  "수동 담당자 배정 및 이관",    "자동 배정 실패 또는 재배정 필요 시 PM이 수동으로 담당자 지정 또는 타 프로젝트로 이관",                                                                          "screen",  "PM"),
  toRpItem("3.4.3",  "담당자 할당 알림 발송",       "배정된 담당자에게 이메일/시스템 알림 자동 전송. 상태 'Assigned' 전환 → 3.5 처리 진입",                                                                          "backend", "시스템"),
  toRpItem("3.5.1",  "요청 조치 및 답변 등록",      "할당된 티켓에 조치 사항 기록 및 요청자에게 답변 전달. 단순 SR → 3.5.2/3.5.3 → 3.6 / 시스템 변경 필요 건 → 4.1 이관",                                           "screen",  "Agent"),
  toRpItem("3.5.2",  "조치 완료 및 요청자 알림",    "'Resolved' 상태 전환 + 평가 요청 알림 → 3.6.1 Customer 평가 진입",                                                                                              "backend", "시스템"),
  toRpItem("3.5.3",  "처리 이력 자동 저장",         "조치·답변·상태 변경 이력 Append-only DB 자동 기록",                                                                                                              "backend", "시스템"),
  toRpItem("3.6.1",  "처리 결과 확인 및 평가",      "고객사 대시보드에서 처리 결과 확인 후 만족(수용) → 3.6.3 종료 / 불만족 → 3.6.2 Re:SR 자동 생성",                                                                "screen",  "고객사 사용자(Customer)"),
  toRpItem("3.6.2",  "불만족 시 Re:SR 재요청 등록", "현 티켓 'Closed(불만족)' 종료 + 원본 SR을 참조하는 새 티켓(Re:SR-원본번호) 자동 생성. 원본 이력·불만족 사유 첨부",                                               "backend", "시스템"),
  toRpItem("3.6.3",  "티켓 최종 종료 및 통계",      "'Closed' 최종 전환 + 만족도·처리시간 통계 집계. 만족 → 단순 Closed / 불만족 → Closed(불만족) + Re:SR 생성",                                                     "backend", "시스템"),
];

/* ── SVG 헬퍼 ──────────────────────────────────────────────────── */
function Pill({ cx, y, w, h, label, dark }: { cx: number; y: number; w: number; h: number; label: string; dark?: boolean }) {
  return (
    <g>
      <rect x={cx - w/2} y={y} width={w} height={h} rx={h/2} fill={dark ? "#111827" : ACCENT} />
      <text x={cx} y={y + h/2 + 5} textAnchor="middle" fill="#fff" fontSize="14" fontFamily={FN} fontWeight="700">{label}</text>
    </g>
  );
}

function SecHead({ y, h, num, title }: { y: number; h: number; num: string; title: string }) {
  return (
    <g>
      <rect x={0} y={y} width={VW} height={h} fill={rgba(ACCENT, 0.10)} />
      <rect x={0} y={y} width={5} height={h} fill={ACCENT} />
      <text x={16} y={y + h/2 + 5} fill={ACCENT} fontSize="13" fontFamily={FM} fontWeight="700">{num}</text>
      <text x={62} y={y + h/2 + 5} fill="#1f2937" fontSize="13" fontFamily={FN} fontWeight="800">{title}</text>
    </g>
  );
}

type NType = "screen" | "backend";
function Node({ cx, y, w, h, num, lines, actor, type, sel, onClick }: {
  cx: number; y: number; w: number; h: number;
  num: string; lines: string[]; actor: string;
  type: NType; sel: boolean; onClick: () => void;
}) {
  const x = cx - w/2;
  const fill   = type === "screen" ? (sel ? rgba(ACCENT,0.15) : rgba(ACCENT,0.07)) : (sel ? "#e2e8f0" : "#f1f5f9");
  const stroke = type === "screen" ? (sel ? ACCENT : rgba(ACCENT,0.45)) : (sel ? "#64748b" : "#94a3b8");
  const sw     = sel ? 2 : 1.5;
  const nc     = type === "screen" ? ACCENT : "#64748b";

  const numY = y + 16;
  const d1Y  = y + 22;
  const d2Y  = y + h - 19;
  const actY = y + h - 7;
  const nY1  = lines.length === 1 ? y + h/2 + 2 : y + h/2 - 7;
  const nY2  = y + h/2 + 8;

  return (
    <g onClick={onClick} style={{ cursor: "pointer" }}>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke={stroke} strokeWidth={sw} />
      <text x={cx} y={numY} textAnchor="middle" fill={nc} fontSize="10.5" fontFamily={FM} fontWeight="600">{num}</text>
      <line x1={x+10} y1={d1Y} x2={x+w-10} y2={d1Y} stroke={rgba(type==="screen"?ACCENT:"#94a3b8",0.2)} strokeWidth="0.8"/>
      {lines.length === 1
        ? <text x={cx} y={nY1} textAnchor="middle" fill="#1f2937" fontSize="13" fontFamily={FN} fontWeight="700">{lines[0]}</text>
        : <>{lines.map((l, i) => (
            <text key={i} x={cx} y={i===0?nY1:nY2} textAnchor="middle" fill="#1f2937" fontSize="12.5" fontFamily={FN} fontWeight="700">{l}</text>
          ))}</>
      }
      <line x1={x+10} y1={d2Y} x2={x+w-10} y2={d2Y} stroke={rgba(type==="screen"?ACCENT:"#94a3b8",0.15)} strokeWidth="0.8"/>
      <text x={cx} y={actY} textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily={FN}>{actor}</text>
    </g>
  );
}

function Arr({ cx, y1, y2 }: { cx: number; y1: number; y2: number }) {
  return (
    <g>
      <line x1={cx} y1={y1} x2={cx} y2={y2-8} stroke={AC} strokeWidth="1.8"/>
      <polygon points={`${cx-4.5},${y2-10} ${cx+4.5},${y2-10} ${cx},${y2}`} fill={AC}/>
    </g>
  );
}
function VL({ cx, y1, y2 }: { cx: number; y1: number; y2: number }) {
  return <line x1={cx} y1={y1} x2={cx} y2={y2} stroke={AC} strokeWidth="1.8"/>;
}
function HL({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return <line x1={x1} y1={y} x2={x2} y2={y} stroke={AC} strokeWidth="1.8"/>;
}
function FanOut({ srcCx, srcY, busY, targets }: { srcCx: number; srcY: number; busY: number; targets: { cx: number; top: number }[] }) {
  const xs = targets.map(t => t.cx);
  return (
    <g>
      <VL cx={srcCx} y1={srcY} y2={busY}/>
      <HL x1={Math.min(...xs)} x2={Math.max(...xs)} y={busY}/>
      {targets.map((t,i) => <Arr key={i} cx={t.cx} y1={busY} y2={t.top}/>)}
    </g>
  );
}
function FanIn({ sources, busY, tgtCx, tgtTop }: { sources: { cx: number; bot: number }[]; busY: number; tgtCx: number; tgtTop: number }) {
  const xs = sources.map(s => s.cx);
  return (
    <g>
      {sources.map((s,i) => <VL key={i} cx={s.cx} y1={s.bot} y2={busY}/>)}
      <HL x1={Math.min(...xs)} x2={Math.max(...xs)} y={busY}/>
      <Arr cx={tgtCx} y1={busY} y2={tgtTop}/>
    </g>
  );
}

/* ── CenterPanel ────────────────────────────────────────────────── */
function CenterPanel({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  /* Section 3.3 */
  const yStart   = 10;
  const yH33     = 56;  const hH = 28;
  const y331     = 92;  const h331 = 60;
  const fo33Bus  = 157;
  const y332     = 162; const h332 = 65;
  const fi333    = 232;
  const y333     = 237; const h333 = 60;

  /* Section 3.4 */
  const yH34     = 309;
  const y341     = 345; const h341 = 60;
  const bus341   = 410; // branch bus from 3.4.1
  const cx342    = 280; // 3.4.2 (fail branch, left)
  const y342     = 418; const h342 = 65;
  const fi343    = 488;
  const y343     = 493; const h343 = 60;

  /* Section 3.5 */
  const yH35     = 565;
  const y351     = 601; const h351 = 65;
  const fo35Bus  = 671;
  const cx352    = 330; // 3.5.2 (→ 3.6)
  const cx353    = 620; // 3.5.3 (dead end)
  const y352     = 676; const h352 = 60;
  const fi36     = 745;  // merge from 3.5.2 only
  const yH36     = 750;

  /* Section 3.6 */
  const y361     = 786; const h361 = 65;
  const bus361   = 856; // branch bus from 3.6.1
  const cx362    = 280; // 3.6.2 (unsatisfied branch, left)
  const y362     = 861; const h362 = 60;
  const fi363    = 926;
  const y363     = 931; const h363 = 60;
  const yEnd     = 1001;

  const cxSeq  = 450;
  const wWide  = 210;  // sequential nodes
  const wPar   = 200;  // parallel nodes

  return (
    <div style={{ flex:1, minWidth:0, overflow:"auto", background:"#fafafa", display:"flex", alignItems:"flex-start", justifyContent:"center" }}>
      <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet"
        style={{ width:"100%", minHeight:`${px(VH)}px`, maxWidth:`${px(VW)}px` }}>

        {/* ── 3.3 화살표 ── */}
        <Arr cx={cxSeq} y1={yStart+36} y2={yH33}/>
        <Arr cx={cxSeq} y1={yH33+hH} y2={y331}/>
        <FanOut srcCx={cxSeq} srcY={y331+h331} busY={fo33Bus}
          targets={[{cx:310,top:y332},{cx:590,top:y332}]}/>
        <FanIn sources={[{cx:310,bot:y332+h332},{cx:590,bot:y332+h332}]}
          busY={fi333} tgtCx={cxSeq} tgtTop={y333}/>
        <Arr cx={cxSeq} y1={y333+h333} y2={yH34}/>

        {/* ── 3.4 화살표 (bypass 패턴) ── */}
        <Arr cx={cxSeq} y1={yH34+hH} y2={y341}/>
        {/* 3.4.1 → bus341 */}
        <VL cx={cxSeq} y1={y341+h341} y2={bus341}/>
        {/* bus: left to cx342, right stays at cxSeq */}
        <HL x1={cx342} x2={cxSeq} y={bus341}/>
        {/* fail: Arr down to 3.4.2 */}
        <Arr cx={cx342} y1={bus341} y2={y342}/>
        {/* success: bypass VL continues down */}
        <VL cx={cxSeq} y1={bus341} y2={fi343}/>
        {/* 3.4.2 bottom → fi343 */}
        <VL cx={cx342} y1={y342+h342} y2={fi343}/>
        <HL x1={cx342} x2={cxSeq} y={fi343}/>
        <Arr cx={cxSeq} y1={fi343} y2={y343}/>
        <Arr cx={cxSeq} y1={y343+h343} y2={yH35}/>

        {/* ── 3.5 화살표 ── */}
        <Arr cx={cxSeq} y1={yH35+hH} y2={y351}/>
        <FanOut srcCx={cxSeq} srcY={y351+h351} busY={fo35Bus}
          targets={[{cx:cx352,top:y352},{cx:cx353,top:y352}]}/>
        {/* 3.5.2(cx352) → L2_3_6 (3.5.3 has no outgoing) */}
        <VL cx={cx352} y1={y352+h352} y2={fi36}/>
        <HL x1={cx352} x2={cxSeq} y={fi36}/>
        <Arr cx={cxSeq} y1={fi36} y2={yH36}/>

        {/* ── 3.6 화살표 (bypass 패턴, same as 3.4) ── */}
        <Arr cx={cxSeq} y1={yH36+hH} y2={y361}/>
        {/* 3.6.1 → bus361 */}
        <VL cx={cxSeq} y1={y361+h361} y2={bus361}/>
        <HL x1={cx362} x2={cxSeq} y={bus361}/>
        {/* unsatisfied: Arr down to 3.6.2 */}
        <Arr cx={cx362} y1={bus361} y2={y362}/>
        {/* satisfied: bypass VL */}
        <VL cx={cxSeq} y1={bus361} y2={fi363}/>
        <VL cx={cx362} y1={y362+h362} y2={fi363}/>
        <HL x1={cx362} x2={cxSeq} y={fi363}/>
        <Arr cx={cxSeq} y1={fi363} y2={y363}/>
        <Arr cx={cxSeq} y1={y363+h363} y2={yEnd}/>

        {/* ── 노드 ── */}
        <Pill cx={cxSeq} y={yStart} w={250} h={36} label="SR 접수 완료 (3.2.2 체번 후)"/>
        <SecHead y={yH33} h={hH} num="3.3" title="티켓 접수 및 분류"/>
        <Node cx={cxSeq} y={y331} w={wWide} h={h331} num="3.3.1"
          lines={["AI 자동 분류"]} actor="시스템"
          type="backend" sel={selected===0} onClick={() => onSelect(0)}/>
        <Node cx={310} y={y332} w={wPar} h={h332} num="3.3.2a"
          lines={["자동 분류 결과", "검토 및 보정"]} actor="Agent"
          type="screen" sel={selected===1} onClick={() => onSelect(1)}/>
        <Node cx={590} y={y332} w={wPar} h={h332} num="3.3.2b"
          lines={["우선순위 평가", "및 수동 조정"]} actor="PM"
          type="screen" sel={selected===2} onClick={() => onSelect(2)}/>
        <Node cx={cxSeq} y={y333} w={wWide} h={h333} num="3.3.3"
          lines={["접수 이력 자동 저장"]} actor="시스템"
          type="backend" sel={selected===3} onClick={() => onSelect(3)}/>

        <SecHead y={yH34} h={hH} num="3.4" title="담당자 배정"/>
        <Node cx={cxSeq} y={y341} w={wWide} h={h341} num="3.4.1"
          lines={["자동 배정 규칙 실행"]} actor="시스템"
          type="backend" sel={selected===4} onClick={() => onSelect(4)}/>
        <Node cx={cx342} y={y342} w={wPar} h={h342} num="3.4.2"
          lines={["수동 담당자", "배정 및 이관"]} actor="PM"
          type="screen" sel={selected===5} onClick={() => onSelect(5)}/>
        <Node cx={cxSeq} y={y343} w={wWide} h={h343} num="3.4.3"
          lines={["담당자 할당 알림 발송"]} actor="시스템"
          type="backend" sel={selected===6} onClick={() => onSelect(6)}/>

        <SecHead y={yH35} h={hH} num="3.5" title="티켓 처리 및 해결"/>
        <Node cx={cxSeq} y={y351} w={wWide} h={h351} num="3.5.1"
          lines={["요청 조치 및 답변 등록"]} actor="Agent"
          type="screen" sel={selected===7} onClick={() => onSelect(7)}/>
        <Node cx={cx352} y={y352} w={wPar} h={h352} num="3.5.2"
          lines={["조치 완료 및", "요청자 알림"]} actor="시스템"
          type="backend" sel={selected===8} onClick={() => onSelect(8)}/>
        <Node cx={cx353} y={y352} w={wPar} h={h352} num="3.5.3"
          lines={["처리 이력 자동 저장"]} actor="시스템"
          type="backend" sel={selected===9} onClick={() => onSelect(9)}/>

        <SecHead y={yH36} h={hH} num="3.6" title="평가 및 종료"/>
        <Node cx={cxSeq} y={y361} w={wWide} h={h361} num="3.6.1"
          lines={["처리 결과 확인 및 평가"]} actor="고객사 사용자(Customer)"
          type="screen" sel={selected===10} onClick={() => onSelect(10)}/>
        <Node cx={cx362} y={y362} w={wPar} h={h362} num="3.6.2"
          lines={["불만족 시 Re:SR", "재요청 등록"]} actor="시스템"
          type="backend" sel={selected===11} onClick={() => onSelect(11)}/>
        <Node cx={cxSeq} y={y363} w={wWide} h={h363} num="3.6.3"
          lines={["티켓 최종 종료 및 통계"]} actor="시스템"
          type="backend" sel={selected===12} onClick={() => onSelect(12)}/>

        <Pill cx={cxSeq} y={yEnd} w={160} h={36} label="Closed" dark/>
      </svg>
    </div>
  );
}

/* ── Divider ────────────────────────────────────────────────────── */
function Divider() { return <div style={{ width:px(0.831), height:px(10), background:"#d9d9d9", flexShrink:0 }}/>; }

/* ── Main ───────────────────────────────────────────────────────── */
export default function Process_G3B_Slide() {
  const [selected, setSelected] = useState(0);
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") { e.stopImmediatePropagation(); setSelected(p => Math.min(p+1, ITEMS.length-1)); }
      else if (e.key === "ArrowLeft") { e.stopImmediatePropagation(); setSelected(p => Math.max(p-1, 0)); }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  return (
    <div style={{ width:"100%", height:"100%", background:"#fff", display:"flex", flexDirection:"column", overflow:"hidden", fontFamily:FP }}>
      <div style={{ height:px(34), flexShrink:0, background:"#fff", borderBottom:`${px(0.667)}px solid #e5e7eb`, display:"flex", alignItems:"center", gap:px(8), paddingLeft:px(14) }}>
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:"#111" }}>Menu Structure</span>
        <Divider/>
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>3. 인시던트/요청(SR) 관리</span>
        <Divider/>
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>3B. 티켓 분류 · 배정 · 처리 · 평가 종료</span>
        <span style={{ fontFamily:FP, fontSize:px(13), color:"#9ca3af" }}>— 3.3~3.6</span>
      </div>
      <div style={{ height:px(28), flexShrink:0, background:"#fafafa", borderBottom:`${px(0.667)}px solid #f0f0f0`, display:"flex", alignItems:"center", paddingLeft:px(14) }}>
        <p style={{ fontFamily:FN, fontSize:px(10.5), color:"#9ca3af" }}>
          AI 자동 분류(3.3) → 자동/수동 배정(3.4) → 조치·이력 저장(3.5) → 고객사 평가·Re:SR 재요청 또는 최종 종료(3.6)까지 SR 처리 완결 흐름을 다룹니다.
        </p>
      </div>
      <div style={{ flex:1, minHeight:0, display:"flex" }}>
        <ProcessLeftPanel
          subject="시스템 / Agent (처리 담당자) / PM / 고객사 사용자(Customer)"
          screen="티켓 상세 / 배정 관리 / 티켓 처리 화면 / 고객사 대시보드 평가"
          description="접수된 SR을 AI가 자동 분류하고(3.3.1), Agent와 PM이 결과를 검토·보정합니다(3.3.2a/b). 이력이 Append-only 저장된 후(3.3.3) 자동 배정(3.4.1)되며 실패 시 PM이 수동 배정합니다(3.4.2). Agent가 조치 후(3.5.1) 시스템이 요청자에게 알리고(3.5.2) 이력을 저장합니다(3.5.3). Customer가 결과를 평가하면(3.6.1) 만족 시 종료, 불만족 시 Re:SR이 자동 생성됩니다(3.6.2)."
          version="v1.0 - 2026.03.19"
        >
          <LpStandardLegend/>
        </ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected}/>
        <ProcessRightPanel items={ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={ACCENT}/>
      </div>
    </div>
  );
}
