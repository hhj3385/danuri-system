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
const VW = 900, VH = 520;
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
  toRpItem("3.1.1", "관리자 대시보드 조회",     "1.1.5a 라우팅 완료 후 진입. 전체 프로젝트 티켓 현황·SLA 달성률 모니터링. 3.2.1c SR 대리접수 / 3.4.2 수동 배정 / 3.5.1 처리로 분기 가능",                   "screen",  "PM / Agent"),
  toRpItem("3.1.2", "고객사 대시보드 조회",     "1.1.5b 라우팅 완료 후 진입. 소속 프로젝트의 티켓 현황·SLA 조회(타사 데이터 격리). 3.2.1 SR 등록 또는 3.6.1 처리 결과 확인으로 분기",                   "screen",  "고객사 사용자(Customer)"),
  toRpItem("3.1.3", "실시간 SLA 현황 집계",    "2.2.1b SLA 설정값 기준 프로젝트별 SLA 달성률 자동 산출. 3.1.1/3.1.2 대시보드 위젯에 실시간 반영",                                                       "backend", "시스템"),
  toRpItem("3.2.1", "SR 등록",                 "개별 프로젝트 > SR 등록 폼에서 카테고리·제목·상세·첨부파일 입력 후 제출. Customer 직접 등록 또는 Agent 대리접수 모두 동일 흐름",                          "screen",  "고객사 사용자(Customer) / Agent"),
  toRpItem("3.2.2", "접수 완료 및 접수번호 체번","SR 고유 ID(프로젝트 키 접두어 + 일련번호) 자동 발번. 상태값 'Open' 초기 설정. 완료 후 3.2.3 알림 + 3.3.1 AI 분류 동시 트리거",                      "backend", "시스템"),
  toRpItem("3.2.3", "접수 확인 알림 발송",      "요청자에게 접수 완료 이메일/시스템 알림 자동 발송",                                                                                                    "backend", "시스템"),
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
  /* Y 좌표 */
  const yStart   = 10;
  const yH31     = 56;  const hH   = 30;
  const fo31Bus  = 101;
  const y31      = 106; const h31  = 70;
  const fi32Bus  = 193;
  const yH32     = 203;
  const y321     = 243; const h321 = 70;
  const y322     = 323; const h322 = 65;
  const y323     = 398; const h323 = 65;
  const yEnd     = 473;

  /* X 좌표 */
  const cx31_1 = 210; // PM/Agent
  const cx31_2 = 510; // Customer
  const cx31_3 = 790; // System (background, no outgoing)
  const w31    = 180;
  const cxSeq  = 450;
  const wSeq   = 210;

  return (
    <div style={{ flex:1, minWidth:0, overflow:"auto", background:"#fafafa", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet"
        style={{ width:"100%", height:"100%", maxWidth:`${px(VW)}px`, maxHeight:`${px(VH)}px` }}>

        {/* START → L2 3.1 */}
        <Arr cx={cxSeq} y1={yStart+36} y2={yH31}/>

        {/* L2 3.1 → fan-out → 3 nodes (3.1.3 is background, no outgoing) */}
        <FanOut srcCx={cxSeq} srcY={yH31+hH} busY={fo31Bus}
          targets={[{cx:cx31_1,top:y31},{cx:cx31_2,top:y31},{cx:cx31_3,top:y31}]}/>

        {/* 3.1.1 and 3.1.2 → fan-in → L2 3.2 */}
        <FanIn sources={[{cx:cx31_1,bot:y31+h31},{cx:cx31_2,bot:y31+h31}]} busY={fi32Bus} tgtCx={cxSeq} tgtTop={yH32}/>

        {/* 3.2 sequential */}
        <Arr cx={cxSeq} y1={yH32+hH}   y2={y321}/>
        <Arr cx={cxSeq} y1={y321+h321} y2={y322}/>
        <Arr cx={cxSeq} y1={y322+h322} y2={y323}/>
        <Arr cx={cxSeq} y1={y323+h323} y2={yEnd}/>

        {/* ── 노드 ── */}
        <Pill cx={cxSeq} y={yStart} w={200} h={36} label="대시보드 진입"/>
        <SecHead y={yH31} h={hH} num="3.1" title="대시보드 및 요청 조회"/>
        <Node cx={cx31_1} y={y31} w={w31} h={h31} num="3.1.1"
          lines={["관리자 대시보드 조회"]} actor="PM / Agent"
          type="screen" sel={selected===0} onClick={() => onSelect(0)}/>
        <Node cx={cx31_2} y={y31} w={w31} h={h31} num="3.1.2"
          lines={["고객사 대시보드 조회"]} actor="고객사 사용자(Customer)"
          type="screen" sel={selected===1} onClick={() => onSelect(1)}/>
        <Node cx={cx31_3} y={y31} w={w31} h={h31} num="3.1.3"
          lines={["실시간 SLA", "현황 집계"]} actor="시스템"
          type="backend" sel={selected===2} onClick={() => onSelect(2)}/>

        <SecHead y={yH32} h={hH} num="3.2" title="서비스 요청(SR) 등록"/>
        <Node cx={cxSeq} y={y321} w={wSeq} h={h321} num="3.2.1"
          lines={["SR 등록"]} actor="고객사 사용자(Customer) / Agent"
          type="screen" sel={selected===3} onClick={() => onSelect(3)}/>
        <Node cx={cxSeq} y={y322} w={wSeq} h={h322} num="3.2.2"
          lines={["접수 완료 및", "접수번호 체번"]} actor="시스템"
          type="backend" sel={selected===4} onClick={() => onSelect(4)}/>
        <Node cx={cxSeq} y={y323} w={wSeq} h={h323} num="3.2.3"
          lines={["접수 확인 알림 발송"]} actor="시스템"
          type="backend" sel={selected===5} onClick={() => onSelect(5)}/>

        <Pill cx={cxSeq} y={yEnd} w={230} h={36} label="3.3 AI 분류 트리거" dark/>
      </svg>
    </div>
  );
}

/* ── Divider ────────────────────────────────────────────────────── */
function Divider() { return <div style={{ width:px(0.831), height:px(10), background:"#d9d9d9", flexShrink:0 }}/>; }

/* ── Main ───────────────────────────────────────────────────────── */
export default function Process_G3A_Slide() {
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
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>3A. 대시보드 조회 · SR 등록</span>
        <span style={{ fontFamily:FP, fontSize:px(13), color:"#9ca3af" }}>— 3.1~3.2</span>
      </div>
      <div style={{ height:px(28), flexShrink:0, background:"#fafafa", borderBottom:`${px(0.667)}px solid #f0f0f0`, display:"flex", alignItems:"center", paddingLeft:px(14) }}>
        <p style={{ fontFamily:FN, fontSize:px(10.5), color:"#9ca3af" }}>
          관리자/고객사 대시보드 조회(3.1)와 SR 등록(3.2) 흐름을 다룹니다. SR 등록 후 시스템이 접수번호를 체번하고 알림을 자동 발송하여 3.3 AI 분류로 연결됩니다.
        </p>
      </div>
      <div style={{ flex:1, minHeight:0, display:"flex" }}>
        <ProcessLeftPanel
          subject="PM / Agent / 고객사 사용자(Customer) / 시스템"
          screen="관리자 대시보드 / 고객사 대시보드 / SR 등록 폼"
          description="PM·Agent는 관리자 대시보드에서(3.1.1), 고객사 사용자는 고객사 대시보드에서(3.1.2) 각 프로젝트 현황을 조회합니다. 시스템이 SLA를 실시간 집계하여 대시보드에 반영합니다(3.1.3). SR 등록은 고객사 사용자 또는 Agent의 대리접수로 진행되며(3.2.1), 시스템이 접수번호를 체번하고(3.2.2) 알림을 발송합니다(3.2.3)."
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
