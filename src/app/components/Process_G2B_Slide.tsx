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

const ACCENT = "#1d4ed8";
const VW = 900, VH = 400;
const AC = "#93c5fd";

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
  toRpItem("2.3.1a", "멤버 초대 및 역할 할당",   "프로젝트에 멤버 초대, 고객사 담당자 연결, 역할(PM/Agent/Customer) 부여. 2.2.x 환경 설정과 독립 병렬 수행 가능", "screen", "PM"),
  toRpItem("2.3.1b", "고객사 멤버 권한 관리",    "PM이 고객사 사용자를 프로젝트 내 Customer 역할로 매핑하고 접근 범위 제한. 2.3.1a 멤버 할당 완료 후 수행",         "screen", "PM"),
  toRpItem("2.3.1c", "업무 이관 및 승인권자 지정","티켓 이관 경로 설정 및 변경 관리 승인권자(CAB/ECAB) 지정. 4.2.1b/c 변경 승인 단계에서 참조",                    "screen", "PM"),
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

function Node({ cx, y, w, h, num, lines, actor, sel, onClick }: {
  cx: number; y: number; w: number; h: number;
  num: string; lines: string[]; actor: string;
  sel: boolean; onClick: () => void;
}) {
  const x = cx - w/2;
  const fill   = sel ? rgba(ACCENT,0.15) : rgba(ACCENT,0.07);
  const stroke = sel ? ACCENT : rgba(ACCENT,0.45);
  const sw     = sel ? 2 : 1.5;

  const numY = y + 16;
  const d1Y  = y + 22;
  const d2Y  = y + h - 19;
  const actY = y + h - 7;
  const nY1  = lines.length === 1 ? y + h/2 + 2 : y + h/2 - 7;
  const nY2  = y + h/2 + 8;

  return (
    <g onClick={onClick} style={{ cursor: "pointer" }}>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke={stroke} strokeWidth={sw} />
      <text x={cx} y={numY} textAnchor="middle" fill={ACCENT} fontSize="10.5" fontFamily={FM} fontWeight="600">{num}</text>
      <line x1={x+10} y1={d1Y} x2={x+w-10} y2={d1Y} stroke={rgba(ACCENT,0.2)} strokeWidth="0.8"/>
      {lines.length === 1
        ? <text x={cx} y={nY1} textAnchor="middle" fill="#1f2937" fontSize="13" fontFamily={FN} fontWeight="700">{lines[0]}</text>
        : <>{lines.map((l, i) => (
            <text key={i} x={cx} y={i===0?nY1:nY2} textAnchor="middle" fill="#1f2937" fontSize="12.5" fontFamily={FN} fontWeight="700">{l}</text>
          ))}</>
      }
      <line x1={x+10} y1={d2Y} x2={x+w-10} y2={d2Y} stroke={rgba(ACCENT,0.15)} strokeWidth="0.8"/>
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
  const yStart = 20;
  const yH23   = 66; const hH = 30;
  const foBus  = 111;
  const y23    = 121; const h23 = 75;
  const fiBus  = 206;
  const yEnd   = 221;

  const cxSeq = 450;
  const cx23  = [200, 450, 700];
  const w23   = 200;

  return (
    <div style={{ flex:1, minWidth:0, overflow:"auto", background:"#fafafa", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet"
        style={{ width:"100%", height:"100%", maxWidth:`${px(VW)}px`, maxHeight:`${px(VH)}px` }}>

        <Arr cx={cxSeq} y1={yStart+36} y2={yH23}/>
        <FanOut srcCx={cxSeq} srcY={yH23+hH} busY={foBus}
          targets={cx23.map((cx) => ({ cx, top: y23 }))}/>
        <FanIn sources={cx23.map(cx => ({ cx, bot: y23+h23 }))} busY={fiBus} tgtCx={cxSeq} tgtTop={yEnd}/>

        <Pill cx={cxSeq} y={yStart} w={240} h={36} label="개별 프로젝트 대시보드 진입"/>
        <SecHead y={yH23} h={hH} num="2.3" title="권한 및 멤버 관리"/>
        <Node cx={cx23[0]} y={y23} w={w23} h={h23} num="2.3.1a"
          lines={["멤버 초대 및", "역할 할당"]} actor="PM"
          sel={selected===0} onClick={() => onSelect(0)}/>
        <Node cx={cx23[1]} y={y23} w={w23} h={h23} num="2.3.1b"
          lines={["고객사 멤버", "권한 관리"]} actor="PM"
          sel={selected===1} onClick={() => onSelect(1)}/>
        <Node cx={cx23[2]} y={y23} w={w23} h={h23} num="2.3.1c"
          lines={["업무 이관 및", "승인권자 지정"]} actor="PM"
          sel={selected===2} onClick={() => onSelect(2)}/>
        <Pill cx={cxSeq} y={yEnd} w={230} h={36} label="프로젝트 멤버 구성 완료" dark/>
      </svg>
    </div>
  );
}

/* ── Divider ────────────────────────────────────────────────────── */
function Divider() { return <div style={{ width:px(0.831), height:px(10), background:"#d9d9d9", flexShrink:0 }}/>; }

/* ── Main ───────────────────────────────────────────────────────── */
export default function Process_G2B_Slide() {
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
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>2. 프로젝트 관리</span>
        <Divider/>
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>2B. 권한 및 멤버 관리</span>
        <span style={{ fontFamily:FP, fontSize:px(13), color:"#9ca3af" }}>— 2.3</span>
      </div>
      <div style={{ height:px(28), flexShrink:0, background:"#fafafa", borderBottom:`${px(0.667)}px solid #f0f0f0`, display:"flex", alignItems:"center", paddingLeft:px(14) }}>
        <p style={{ fontFamily:FN, fontSize:px(10.5), color:"#9ca3af" }}>
          개별 프로젝트 대시보드에서 PM이 멤버 초대·역할 할당(2.3.1a), 고객사 멤버 권한 관리(2.3.1b), 업무 이관·승인권자 지정(2.3.1c)을 독립 병렬로 수행합니다.
        </p>
      </div>
      <div style={{ flex:1, minHeight:0, display:"flex" }}>
        <ProcessLeftPanel
          subject="PM (프로젝트 관리자)"
          screen="개별 프로젝트 대시보드 > 멤버 관리 / 이관·승인자"
          description="2.1.4 개별 프로젝트 대시보드 진입 후 PM이 멤버를 초대하고 역할을 할당합니다(2.3.1a). 고객사 사용자에게 프로젝트 내 접근 권한을 부여하고(2.3.1b), 업무 이관 경로와 변경 승인권자를 지정합니다(2.3.1c). 세 항목은 독립적으로 병렬 수행 가능합니다."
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
