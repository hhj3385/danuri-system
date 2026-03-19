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

const ACCENT = "#b45309";
const VW = 900, VH = 895;
const AC = "#fcd34d";

function toRpItem(
  num: string, title: string, description: string,
  type: "screen" | "backend" | "lifecycle" | "mixed",
  tag?: string,
  extraBadge?: { label: string; color: string; bg: string },
): RpItem {
  const m = rpTypeMeta(type);
  return { num, title, description, actions: [description],
    typeLabel: m.label, typeColor: m.color, typeBg: m.bg, accentColor: m.accent,
    ...(tag ? { tag } : {}),
    ...(extraBadge ? { extraBadge } : {}) };
}

const ITEMS: RpItem[] = [
  toRpItem("4.3.1",      "변경 작업 실행 및 형상 이관",  "4.2.2 승인 완료 후 실제 시스템 변경 작업 수행 및 형상 배포",                                                                    "screen",  "Agent"),
  toRpItem("4.3.2",      "작업 과정 메모 기록",          "작업 단계별 진행 상황·이슈·우회 사항 수동 기록. Append-only (수정/삭제 불가, 데이터 불변성)",                                    "screen",  "Agent"),
  toRpItem("4.3.3",      "상태 전환 및 이력 스냅샷",     "상태값 'In Progress' → 'Implemented' 전환 + 작업 이력 DB 스냅샷 저장",                                                         "backend", "시스템"),
  toRpItem("4.4.1",      "테스트 체크리스트 결과 등록",  "사전 정의된 테스트 항목별 Pass/Fail 결과 입력 (기능/성능/보안)",                                                                  "screen",  "Agent"),
  toRpItem("4.4.2a",     "증빙 산출물 및 종합 의견",     "테스트 스크린샷·로그 첨부 + 종합 판단 의견 기록",                                                                               "screen",  "Agent"),
  toRpItem("4.4.2b",     "고객사 UAT 결과 확인",         "고객사 관점 UAT 결과 확인 및 수용/반려 피드백 제출",                                                                             "screen",  "고객사 사용자(Customer)"),
  toRpItem("4.4.3",      "검증 실패 시 Loop-back 처리",  "4.4.1~4.4.2b 완료 후 합격 → 4.5 배포 / 치명적 결함 발견 시 → Loop-back 4.3 롤백",                                             "backend", "시스템"),
  toRpItem("[Loop-back]","테스트 실패 시 4.3 롤백",      "상태값 'Failed' 전환 + 롤백 트리거 실행 + 실패 이력 Append-only 저장 + 재작업 요청 알림",                                        "backend", "시스템",
    { label: "Loop-back", color: "#f97316", bg: "#fff7ed" }),
  toRpItem("4.5.1a",     "배포 결과 확정",               "4.4.3 합격 판정 후 최종 배포 결과를 4단계(성공/부분 성공/실패/롤백) 중 선택 확정",                                              "screen",  "PM"),
  toRpItem("4.5.1b",     "고객사 배포 결과 확인",        "변경 배포 결과 조회 및 최종 확인 피드백 제출",                                                                                  "screen",  "고객사 사용자(Customer)"),
  toRpItem("4.5.2",      "사후 모니터링 체크",           "배포 후 일정 기간 모니터링 수행 및 이상 여부 확인 기록",                                                                         "screen",  "Agent"),
  toRpItem("4.5.3",      "티켓 최종 종료 및 DB 잠금",   "상태값 'Closed' 최종 전환 + 전체 이력 Read-only 잠금 + 통계 집계 반영",                                                          "backend", "시스템"),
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

function AlertNode({ cx, y, w, h, num, lines, actor, sel, onClick }: {
  cx: number; y: number; w: number; h: number;
  num: string; lines: string[]; actor: string;
  sel: boolean; onClick: () => void;
}) {
  const x      = cx - w/2;
  const fill   = sel ? "#fed7aa" : "#fff7ed";
  const stroke = "#f97316";
  const sw     = sel ? 2 : 1.5;
  const numY   = y + 16;
  const d1Y    = y + 22;
  const d2Y    = y + h - 19;
  const actY   = y + h - 7;
  const nY1    = lines.length === 1 ? y + h/2 + 2 : y + h/2 - 7;
  const nY2    = y + h/2 + 8;

  return (
    <g onClick={onClick} style={{ cursor: "pointer" }}>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fill}
        stroke={stroke} strokeWidth={sw} strokeDasharray={sel ? "none" : "4 3"}/>
      <text x={cx} y={numY} textAnchor="middle" fill={stroke} fontSize="10.5" fontFamily={FM} fontWeight="600">{num}</text>
      <line x1={x+10} y1={d1Y} x2={x+w-10} y2={d1Y} stroke="rgba(249,115,22,0.2)" strokeWidth="0.8"/>
      {lines.length === 1
        ? <text x={cx} y={nY1} textAnchor="middle" fill="#1f2937" fontSize="12.5" fontFamily={FN} fontWeight="700">{lines[0]}</text>
        : <>{lines.map((l, i) => (
            <text key={i} x={cx} y={i===0?nY1:nY2} textAnchor="middle" fill="#1f2937" fontSize="11.5" fontFamily={FN} fontWeight="700">{l}</text>
          ))}</>
      }
      <line x1={x+10} y1={d2Y} x2={x+w-10} y2={d2Y} stroke="rgba(249,115,22,0.15)" strokeWidth="0.8"/>
      <text x={cx} y={actY} textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily={FN}>{actor}</text>
    </g>
  );
}

function Arr({ cx, y1, y2, color }: { cx: number; y1: number; y2: number; color?: string }) {
  const c = color ?? AC;
  return (
    <g>
      <line x1={cx} y1={y1} x2={cx} y2={y2-8} stroke={c} strokeWidth="1.8"/>
      <polygon points={`${cx-4.5},${y2-10} ${cx+4.5},${y2-10} ${cx},${y2}`} fill={c}/>
    </g>
  );
}
function VL({ cx, y1, y2, color }: { cx: number; y1: number; y2: number; color?: string }) {
  return <line x1={cx} y1={y1} x2={cx} y2={y2} stroke={color ?? AC} strokeWidth="1.8"/>;
}
function HL({ x1, x2, y, color }: { x1: number; x2: number; y: number; color?: string }) {
  return <line x1={x1} y1={y} x2={x2} y2={y} stroke={color ?? AC} strokeWidth="1.8"/>;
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
  /* Section 4.3 */
  const yStart  = 10;
  const yH43    = 58;  const hH  = 26;
  const y431    = 92;  const h431= 58;  // 4.3.1 cx=450
  const fo43Bus = 155;
  const y432    = 170; const h432= 58;  // 4.3.2 cx=270 (memo, parallel)
  const y433    = 170; const h433= 58;  // 4.3.3 cx=620 (state transition)
  const fi43_44 = 238;                  // 4.3.3→L2_4_4 merge Y
  const cx432   = 270;
  const cx433   = 620;

  /* Section 4.4 */
  const yH44    = 258; const h444H = 26;
  const y441    = 292; const h441 = 58;  // 4.4.1 cx=450
  const fo44Bus = 355;
  const y442    = 370; const h442 = 58;  // 4.4.2a@310, 4.4.2b@590
  const fi443   = 438;
  const y443    = 443; const h443 = 58;  // 4.4.3 cx=450

  /* Fork after 4.4.3: pass → L2_4_5, fail → Loop-back */
  const bus44fork = y443 + h443;         // = 501
  const cxLB      = 718;
  const y_lb      = 516; const h_lb = 56;   // loop-back node
  const wLB       = 190;

  /* Section 4.5 */
  const yH45    = 590; const h445H = 26;
  const fo45Bus = 631;
  const y451    = 646; const h451 = 58;   // 4.5.1a@310, 4.5.1b@590
  const fi452   = 714;
  const y452    = 719; const h452 = 58;   // 4.5.2 cx=450
  const y453    = 787; const h453 = 58;   // 4.5.3 cx=450
  const yEnd    = 855;

  /* dashed loop-back path */
  const lbRight = cxLB + wLB/2;  // 813
  const pathY   = y_lb + h_lb/2; // 544
  const topY    = 74;

  const cxSeq = 450;
  const wSeq  = 205;
  const wPar  = 195;

  return (
    <div style={{ flex:1, minWidth:0, overflow:"auto", background:"#fafafa", display:"flex", alignItems:"flex-start", justifyContent:"center" }}>
      <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet"
        style={{ width:"100%", minHeight:`${px(VH)}px`, maxWidth:`${px(VW)}px` }}>

        {/* ── 4.3 화살표 ── */}
        <Arr cx={cxSeq} y1={yStart+36} y2={yH43}/>
        <Arr cx={cxSeq} y1={yH43+hH} y2={y431}/>
        {/* 4.3.1 → fan-out → 4.3.2(memo,left) + 4.3.3(state,right) */}
        <FanOut srcCx={cxSeq} srcY={y431+h431} busY={fo43Bus}
          targets={[{cx:cx432, top:y432},{cx:cx433, top:y433}]}/>
        {/* 4.3.3 → L2_4_4 (only sequential path; 4.3.2 has no outgoing) */}
        <VL cx={cx433} y1={y433+h433} y2={fi43_44}/>
        <HL x1={cxSeq} x2={cx433} y={fi43_44}/>
        <Arr cx={cxSeq} y1={fi43_44} y2={yH44}/>

        {/* ── 4.4 화살표 ── */}
        <Arr cx={cxSeq} y1={yH44+h444H} y2={y441}/>
        <FanOut srcCx={cxSeq} srcY={y441+h441} busY={fo44Bus}
          targets={[{cx:310, top:y442},{cx:590, top:y442}]}/>
        <FanIn sources={[{cx:310, bot:y442+h442},{cx:590, bot:y442+h442}]}
          busY={fi443} tgtCx={cxSeq} tgtTop={y443}/>

        {/* Fork after 4.4.3: pass(center down) + fail(right to loop-back) */}
        <HL x1={cxSeq} x2={cxLB} y={bus44fork}/>
        <Arr cx={cxSeq} y1={bus44fork} y2={yH45}/>
        <Arr cx={cxLB} y1={bus44fork} y2={y_lb}/>

        {/* Dashed loop-back path: Loop-back → right → up → 4.3.1 */}
        <path d={`M ${lbRight} ${pathY} L 875 ${pathY} L 875 ${topY} L 455 ${topY}`}
          stroke="#f97316" strokeWidth="1.8" strokeDasharray="6 3" fill="none"/>
        <Arr cx={455} y1={topY} y2={y431} color="#f97316"/>

        {/* ── 4.5 화살표 ── */}
        <FanOut srcCx={cxSeq} srcY={yH45+h445H} busY={fo45Bus}
          targets={[{cx:310, top:y451},{cx:590, top:y451}]}/>
        <FanIn sources={[{cx:310, bot:y451+h451},{cx:590, bot:y451+h451}]}
          busY={fi452} tgtCx={cxSeq} tgtTop={y452}/>
        <Arr cx={cxSeq} y1={y452+h452} y2={y453}/>
        <Arr cx={cxSeq} y1={y453+h453} y2={yEnd}/>

        {/* ── 노드 ── */}
        <Pill cx={cxSeq} y={yStart} w={230} h={36} label="4.2.2 승인 완료"/>
        <SecHead y={yH43} h={hH} num="4.3" title="변경 작업 수행"/>
        <Node cx={cxSeq} y={y431} w={wSeq} h={h431} num="4.3.1"
          lines={["변경 작업 실행 및 형상 이관"]} actor="Agent"
          type="screen" sel={selected===0} onClick={() => onSelect(0)}/>
        <Node cx={cx432} y={y432} w={wPar} h={h432} num="4.3.2"
          lines={["작업 과정 메모", "기록"]} actor="Agent"
          type="screen" sel={selected===1} onClick={() => onSelect(1)}/>
        <Node cx={cx433} y={y433} w={wPar} h={h433} num="4.3.3"
          lines={["상태 전환 및", "이력 스냅샷"]} actor="시스템"
          type="backend" sel={selected===2} onClick={() => onSelect(2)}/>

        <SecHead y={yH44} h={h444H} num="4.4" title="테스트 및 검증"/>
        <Node cx={cxSeq} y={y441} w={wSeq} h={h441} num="4.4.1"
          lines={["테스트 체크리스트", "결과 등록"]} actor="Agent"
          type="screen" sel={selected===3} onClick={() => onSelect(3)}/>
        <Node cx={310} y={y442} w={wPar} h={h442} num="4.4.2a"
          lines={["증빙 산출물 및", "종합 의견"]} actor="Agent"
          type="screen" sel={selected===4} onClick={() => onSelect(4)}/>
        <Node cx={590} y={y442} w={wPar} h={h442} num="4.4.2b"
          lines={["고객사 UAT", "결과 확인"]} actor="고객사 사용자(Customer)"
          type="screen" sel={selected===5} onClick={() => onSelect(5)}/>
        <Node cx={cxSeq} y={y443} w={wSeq} h={h443} num="4.4.3"
          lines={["검증 실패 시", "Loop-back 처리"]} actor="시스템"
          type="backend" sel={selected===6} onClick={() => onSelect(6)}/>

        <AlertNode cx={cxLB} y={y_lb} w={wLB} h={h_lb} num="[Loop-back]"
          lines={["테스트 실패 시", "4.3 롤백"]} actor="시스템"
          sel={selected===7} onClick={() => onSelect(7)}/>

        <SecHead y={yH45} h={h445H} num="4.5" title="배포 및 변경 종료"/>
        <Node cx={310} y={y451} w={wPar} h={h451} num="4.5.1a"
          lines={["배포 결과 확정"]} actor="PM"
          type="screen" sel={selected===8} onClick={() => onSelect(8)}/>
        <Node cx={590} y={y451} w={wPar} h={h451} num="4.5.1b"
          lines={["고객사 배포", "결과 확인"]} actor="고객사 사용자(Customer)"
          type="screen" sel={selected===9} onClick={() => onSelect(9)}/>
        <Node cx={cxSeq} y={y452} w={wSeq} h={h452} num="4.5.2"
          lines={["사후 모니터링 체크"]} actor="Agent"
          type="screen" sel={selected===10} onClick={() => onSelect(10)}/>
        <Node cx={cxSeq} y={y453} w={wSeq} h={h453} num="4.5.3"
          lines={["티켓 최종 종료 및", "DB 잠금"]} actor="시스템"
          type="backend" sel={selected===11} onClick={() => onSelect(11)}/>

        <Pill cx={cxSeq} y={yEnd} w={230} h={36} label="변경 종료 (DB Read-only)" dark/>
      </svg>
    </div>
  );
}

/* ── Divider ────────────────────────────────────────────────────── */
function Divider() { return <div style={{ width:px(0.831), height:px(10), background:"#d9d9d9", flexShrink:0 }}/>; }

/* ── Main ───────────────────────────────────────────────────────── */
export default function Process_G4B_Slide() {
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
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>4. 변경 관리</span>
        <Divider/>
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>4B. 변경 작업 · 테스트 · 배포 종료</span>
        <span style={{ fontFamily:FP, fontSize:px(13), color:"#9ca3af" }}>— 4.3~4.5</span>
      </div>
      <div style={{ height:px(28), flexShrink:0, background:"#fafafa", borderBottom:`${px(0.667)}px solid #f0f0f0`, display:"flex", alignItems:"center", paddingLeft:px(14) }}>
        <p style={{ fontFamily:FN, fontSize:px(10.5), color:"#9ca3af" }}>
          승인된 변경을 Agent가 실행하며(4.3) Append-only 메모와 상태 전환이 기록되고, 테스트 체크리스트·증빙·고객사 UAT 이후 합격/실패를 판정(4.4.1~4.4.3)해 실패 시 Loop-back으로 4.3.1 재작업한 뒤, PM이 배포 결과를 확정하고 고객사 확인과 사후 모니터링을 거쳐 DB를 최종 잠금합니다(4.5).
        </p>
      </div>
      <div style={{ flex:1, minHeight:0, display:"flex" }}>
        <ProcessLeftPanel
          subject="Agent / PM / 고객사 사용자(Customer) / 시스템"
          screen="변경 작업 화면 / 테스트 등록 / 증빙 첨부 / UAT 확인 / 배포 확정"
          description="승인 완료 후 Agent가 변경 작업을 수행하고(4.3.1) 작업 과정 메모를 Append-only로 기록한 다음, 시스템이 상태 전환 및 이력 스냅샷을 저장합니다(4.3.2~3). 이어 Agent가 테스트 체크리스트와 증빙을 등록하고 고객사 UAT 결과를 확인한 후(4.4.1~2b) 시스템이 합격/실패를 판정하며, 실패면 Loop-back으로 4.3.1 재작업을 트리거합니다(4.4.3~4). 합격 시 PM이 배포 결과를 확정하고 고객사가 확인한 뒤, Agent가 사후 모니터링을 수행하며 시스템이 티켓을 최종 종료하고 DB를 Read-only로 전환합니다(4.5.1a~3)."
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
