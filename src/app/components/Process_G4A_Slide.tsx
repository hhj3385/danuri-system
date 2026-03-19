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
const VW = 900, VH = 650;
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
  toRpItem("4.1.1",  "변경 대상 지정 및 시나리오 등록",  "3.5.1 변경 필요 건 이관 또는 PM 직접 발의. 변경 대상 CI/시스템 선택, 작업 계획서, 일정 등록",                                  "screen",  "Agent"),
  toRpItem("4.1.2",  "영향도/긴급도 평가 및 롤백 계획",  "영향도·긴급도 독립 평가 + 실패 시 롤백 체크리스트 작성. 결과가 4.1.3 트랙 판정의 입력값",                                      "screen",  "Agent"),
  toRpItem("4.1.3",  "3-트랙 승인 라우팅 판정",          "영향도×긴급도 조합으로 표준/일반/긴급 트랙 자동 분기. 판정 기준은 2.2.2 변경 환경 설정값 적용",                               "backend", "시스템"),
  toRpItem("4.2.1a", "표준 변경 자동 승인",              "사전 정의된 표준 변경 유형은 CAB 없이 시스템 자동 승인 처리",                                                               "backend", "시스템"),
  toRpItem("4.2.1b", "일반 변경 CAB 승인",               "변경자문위원회(CAB) 심의 후 승인/조건부 승인/반려 결정. PM이 승인권자 역할 수행",                                           "screen",  "PM"),
  toRpItem("4.2.1c", "긴급 변경 ECAB 우회 승인",         "장애/긴급 복구 등 ECAB 긴급 승인 프로세스. PM 승인권자 1인 이상 필수",                                                    "screen",  "PM"),
  toRpItem("4.2.2",  "승인/반려 결정 및 이력 저장",      "승인/반려 결과 Append-only DB 저장 + 결정 알림 자동 발송. 승인 → 4.3.1 / 반려 → Loop-back",                             "backend", "시스템"),
  toRpItem("[Loop-back]", "반려 시 4.1 변경계획 롤백",   "상태값 'Rejected' 전환 + 반려 이력 Append-only 저장 + Agent에게 보정 요청 알림 + 4.1.1로 재귀",                          "backend", "시스템",
    { label: "Loop-back", color: "#f97316", bg: "#fff7ed" }),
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
  const x = cx - w/2;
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
  /* Section 4.1 */
  const yStart  = 10;
  const yH41    = 58;  const hH   = 30;
  const y411    = 96;  const h411 = 70;
  const y412    = 176; const h412 = 70;
  const y413    = 256; const h413 = 65;

  /* Section 4.2 */
  const yH42    = 333;
  const fo42Bus = 378;
  const y421    = 383; const h421 = 70;
  const fi422   = 463;
  const y422    = 468; const h422 = 65;

  /* Fork from 4.2.2: success(left) → END, rejection(right) → Loop-back */
  const busReject = 538;
  const cxLB    = 710; // loop-back center X
  const y_lb    = 548; const h_lb = 58;
  const yEnd    = 548; // same row as loop-back (center success)

  const cxSeq = 450;
  const wSeq  = 210;
  const cx421 = [200, 450, 700];
  const w421  = 175;
  const wLB   = 190;

  /* dashed loop-back path route */
  const lbRight = cxLB + wLB/2; // 805
  const pathY   = y_lb + h_lb/2; // 577
  const topY    = 74;             // above START

  return (
    <div style={{ flex:1, minWidth:0, overflow:"auto", background:"#fafafa", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet"
        style={{ width:"100%", height:"100%", maxWidth:`${px(VW)}px`, maxHeight:`${px(VH)}px` }}>

        {/* ── 4.1 화살표 ── */}
        <Arr cx={cxSeq} y1={yStart+36} y2={yH41}/>
        <Arr cx={cxSeq} y1={yH41+hH}   y2={y411}/>
        <Arr cx={cxSeq} y1={y411+h411} y2={y412}/>
        <Arr cx={cxSeq} y1={y412+h412} y2={y413}/>
        <Arr cx={cxSeq} y1={y413+h413} y2={yH42}/>

        {/* ── 4.2 화살표: 3-track fan-out ── */}
        <FanOut srcCx={cxSeq} srcY={yH42+hH} busY={fo42Bus}
          targets={cx421.map(cx => ({ cx, top: y421 }))}/>
        {/* 3-track fan-in → 4.2.2 */}
        <FanIn sources={cx421.map(cx => ({ cx, bot: y421+h421 }))} busY={fi422} tgtCx={cxSeq} tgtTop={y422}/>

        {/* ── Fork from 4.2.2: success(center) + rejection(right) ── */}
        <VL cx={cxSeq} y1={y422+h422} y2={busReject}/>
        <HL x1={cxSeq} x2={cxLB} y={busReject}/>
        {/* success: Arr at cx=cxSeq going down to END */}
        <Arr cx={cxSeq} y1={busReject} y2={yEnd}/>
        {/* rejection: Arr at cxLB going down to Loop-back */}
        <Arr cx={cxLB} y1={busReject} y2={y_lb}/>

        {/* ── Dashed loop-back path: Loop-back → right → up → 4.1.1 ── */}
        <path d={`M ${lbRight} ${pathY} L 875 ${pathY} L 875 ${topY} L 455 ${topY}`}
          stroke="#f97316" strokeWidth="1.8" strokeDasharray="6 3" fill="none"/>
        <Arr cx={455} y1={topY} y2={y411} color="#f97316"/>

        {/* ── 노드 ── */}
        <Pill cx={cxSeq} y={yStart} w={270} h={36} label="3.5.1 변경 이관 또는 PM 직접 발의"/>
        <SecHead y={yH41} h={hH} num="4.1" title="변경 계획 수립"/>
        <Node cx={cxSeq} y={y411} w={wSeq} h={h411} num="4.1.1"
          lines={["변경 대상 지정 및", "시나리오 등록"]} actor="Agent"
          type="screen" sel={selected===0} onClick={() => onSelect(0)}/>
        <Node cx={cxSeq} y={y412} w={wSeq} h={h412} num="4.1.2"
          lines={["영향도/긴급도 평가", "및 롤백 계획"]} actor="Agent"
          type="screen" sel={selected===1} onClick={() => onSelect(1)}/>
        <Node cx={cxSeq} y={y413} w={wSeq} h={h413} num="4.1.3"
          lines={["3-트랙 승인 라우팅 판정"]} actor="시스템"
          type="backend" sel={selected===2} onClick={() => onSelect(2)}/>

        <SecHead y={yH42} h={hH} num="4.2" title="변경 승인 (CAB/ECAB)"/>
        <Node cx={cx421[0]} y={y421} w={w421} h={h421} num="4.2.1a"
          lines={["표준 변경", "자동 승인"]} actor="시스템"
          type="backend" sel={selected===3} onClick={() => onSelect(3)}/>
        <Node cx={cx421[1]} y={y421} w={w421} h={h421} num="4.2.1b"
          lines={["일반 변경", "CAB 승인"]} actor="PM"
          type="screen" sel={selected===4} onClick={() => onSelect(4)}/>
        <Node cx={cx421[2]} y={y421} w={w421} h={h421} num="4.2.1c"
          lines={["긴급 변경", "ECAB 우회 승인"]} actor="PM"
          type="screen" sel={selected===5} onClick={() => onSelect(5)}/>
        <Node cx={cxSeq} y={y422} w={wSeq} h={h422} num="4.2.2"
          lines={["승인/반려 결정", "및 이력 저장"]} actor="시스템"
          type="backend" sel={selected===6} onClick={() => onSelect(6)}/>

        <AlertNode cx={cxLB} y={y_lb} w={wLB} h={h_lb} num="[Loop-back]"
          lines={["반려 시 4.1", "변경계획 롤백"]} actor="시스템"
          sel={selected===7} onClick={() => onSelect(7)}/>

        <Pill cx={cxSeq} y={yEnd} w={200} h={36} label="4.3 변경 작업 진입" dark/>
      </svg>
    </div>
  );
}

/* ── Divider ────────────────────────────────────────────────────── */
function Divider() { return <div style={{ width:px(0.831), height:px(10), background:"#d9d9d9", flexShrink:0 }}/>; }

/* ── Main ───────────────────────────────────────────────────────── */
export default function Process_G4A_Slide() {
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
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>4A. 변경 계획 수립 · 승인</span>
        <span style={{ fontFamily:FP, fontSize:px(13), color:"#9ca3af" }}>— 4.1~4.2</span>
      </div>
      <div style={{ height:px(28), flexShrink:0, background:"#fafafa", borderBottom:`${px(0.667)}px solid #f0f0f0`, display:"flex", alignItems:"center", paddingLeft:px(14) }}>
        <p style={{ fontFamily:FN, fontSize:px(10.5), color:"#9ca3af" }}>
          Agent가 변경 대상 지정 및 영향도·긴급도 평가(4.1)를 수행하면 시스템이 위험도 조합에 따라 표준/일반/긴급 3-트랙으로 라우팅해 자동 승인 또는 PM 승인(4.2)을 거치며, 반려 시 Loop-back으로 4.1.1을 재수립한 뒤 4.3 변경 작업으로 이관됩니다.
        </p>
      </div>
      <div style={{ flex:1, minHeight:0, display:"flex" }}>
        <ProcessLeftPanel
          subject="Agent (처리 담당자) / PM (변경 승인권자) / 시스템"
          screen="변경요청서 / 영향도 평가 / CAB·ECAB 승인 화면"
          description="Agent는 변경 대상 CI와 상세 시나리오를 등록하고(4.1.1), 영향도·긴급도 평가와 롤백 계획을 수립합니다(4.1.2). 시스템은 위험도 조합으로 3-트랙 승인 경로를 판정해 표준은 자동 승인(4.2.1a), 일반은 CAB, 긴급은 ECAB으로 분기하며(4.2.1b~c) 승인/반려 결과를 이력에 저장합니다(4.2.2). 반려되면 점선 Loop-back으로 4.1.1 변경 계획 수립 단계로 되돌아가 재작성됩니다."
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
