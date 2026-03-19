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
const VW = 900, VH = 610;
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
  toRpItem("2.1.1",  "전체 프로젝트 대시보드",     "1.1.5a 관리자 대시보드 진입 후 전체 프로젝트 현황 조회. '신규 생성' 클릭 시 2.1.2 / 기존 프로젝트 선택 시 2.1.4로 분기",                        "screen",  "최고 관리자(System) / PM"),
  toRpItem("2.1.2",  "신규 프로젝트 생성",          "프로젝트명·설명·기간·고객사 매핑 등 기본 정보 입력 후 제출 → 2.1.3 DB 등록 트리거",                                                               "screen",  "최고 관리자(System)"),
  toRpItem("2.1.3",  "프로젝트 DB 등록 및 ID 발번", "프로젝트 생성 완료 후 시스템 DB 등록 및 프로젝트 고유 ID 자동 발번. 완료 후 2.1.4 개별 대시보드로 자동 진입",                                     "backend", "시스템"),
  toRpItem("2.1.4",  "개별 프로젝트 대시보드",      "신규 생성(2.1.3 완료) 또는 기존 프로젝트 선택 시 진입하는 허브. 이하 2.2.x 환경 설정, 2.3.x 멤버 관리가 모두 이 대시보드에서 분기",               "screen",  "최고 관리자(System) / PM / Agent"),
  toRpItem("2.2.1a", "카테고리 및 유형 구성",       "SR/인시던트 카테고리 트리 구성 및 유형(질문/장애/개선 등) 코드 관리",                                                                               "screen",  "PM"),
  toRpItem("2.2.1b", "SLA 및 에스컬레이션 설정",    "우선순위별(P1~P4) SLA 임계치·에스컬레이션 정책 설정. 설정값이 3.1.3 SLA 현황 집계에 실시간 반영",                                                  "screen",  "PM"),
  toRpItem("2.2.1c", "알림 채널 연동",              "외부 시스템(Slack·이메일 등) API 연동 설정 및 웹훅 구성",                                                                                           "screen",  "PM"),
  toRpItem("2.2.1d", "템플릿/필드 관리",            "SR 등록 양식의 커스텀 필드·필수 항목 구성 및 템플릿 관리",                                                                                         "screen",  "PM"),
  toRpItem("2.2.2",  "변경 환경 설정",              "변경 관리 3-트랙(표준/일반/긴급) 분기 기준, CAB/ECAB 승인자 풀 정의. 설정값이 4.1.3 라우팅 판정에 적용",                                           "screen",  "PM"),
  toRpItem("2.2.3",  "프로젝트 키 설정",            "프로젝트 고유 접두어 키(예: PROJ-001) 설정. 설정값이 3.2.2 접수번호 체번 시 접두어로 적용",                                                         "screen",  "PM"),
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
  const yStart  = 10;
  const yH21    = 56;  const hH  = 30;
  const y211    = 96;  const h211 = 70;
  const y212    = 176; const h212 = 70;
  const y213    = 256; const h213 = 65;
  const y214    = 331; const h214 = 70;
  const yH22    = 411;
  const fo22Bus = 451;
  const y22     = 461; const h22  = 70;
  const fiEBus  = 541;
  const yEnd    = 556;

  const cxSeq = 450;
  const wSeq  = 210;
  const cx22  = [75, 225, 375, 525, 675, 825];
  const w22   = 130;

  const items22 = [
    { num: "2.2.1a", lines: ["카테고리 및", "유형 구성"],   actor: "PM", idx: 4 },
    { num: "2.2.1b", lines: ["SLA 및",     "에스컬레이션"], actor: "PM", idx: 5 },
    { num: "2.2.1c", lines: ["알림 채널 연동"],             actor: "PM", idx: 6 },
    { num: "2.2.1d", lines: ["템플릿/필드 관리"],           actor: "PM", idx: 7 },
    { num: "2.2.2",  lines: ["변경 환경 설정"],             actor: "PM", idx: 8 },
    { num: "2.2.3",  lines: ["프로젝트 키 설정"],           actor: "PM", idx: 9 },
  ];

  return (
    <div style={{ flex:1, minWidth:0, overflow:"auto", background:"#fafafa", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet"
        style={{ width:"100%", height:"100%", maxWidth:`${px(VW)}px`, maxHeight:`${px(VH)}px` }}>

        <Arr cx={cxSeq} y1={yStart+36} y2={yH21}/>
        <Arr cx={cxSeq} y1={yH21+hH}   y2={y211}/>
        <Arr cx={cxSeq} y1={y211+h211} y2={y212}/>
        <Arr cx={cxSeq} y1={y212+h212} y2={y213}/>
        <Arr cx={cxSeq} y1={y213+h213} y2={y214}/>
        <Arr cx={cxSeq} y1={y214+h214} y2={yH22}/>
        <FanOut srcCx={cxSeq} srcY={yH22+hH} busY={fo22Bus}
          targets={cx22.map((cx) => ({ cx, top: y22 }))}/>
        <FanIn sources={cx22.map(cx => ({ cx, bot: y22+h22 }))} busY={fiEBus} tgtCx={cxSeq} tgtTop={yEnd}/>

        <Pill cx={cxSeq} y={yStart} w={220} h={36} label="관리자 대시보드 진입"/>
        <SecHead y={yH21} h={hH} num="2.1" title="프로젝트 초기 설정"/>
        <Node cx={cxSeq} y={y211} w={wSeq} h={h211} num="2.1.1"
          lines={["전체 프로젝트 대시보드"]} actor="최고 관리자(System) / PM"
          type="screen" sel={selected===0} onClick={() => onSelect(0)}/>
        <Node cx={cxSeq} y={y212} w={wSeq} h={h212} num="2.1.2"
          lines={["신규 프로젝트 생성"]} actor="최고 관리자(System)"
          type="screen" sel={selected===1} onClick={() => onSelect(1)}/>
        <Node cx={cxSeq} y={y213} w={wSeq} h={h213} num="2.1.3"
          lines={["프로젝트 DB 등록", "및 ID 발번"]} actor="시스템"
          type="backend" sel={selected===2} onClick={() => onSelect(2)}/>
        <Node cx={cxSeq} y={y214} w={wSeq} h={h214} num="2.1.4"
          lines={["개별 프로젝트 대시보드"]} actor="최고 관리자(System) / PM / Agent"
          type="screen" sel={selected===3} onClick={() => onSelect(3)}/>

        <SecHead y={yH22} h={hH} num="2.2" title="프로젝트 환경 설정"/>
        {items22.map((item, i) => (
          <Node key={item.num} cx={cx22[i]} y={y22} w={w22} h={h22} num={item.num}
            lines={item.lines} actor={item.actor}
            type="screen" sel={selected===item.idx} onClick={() => onSelect(item.idx)}/>
        ))}

        <Pill cx={cxSeq} y={yEnd} w={230} h={36} label="프로젝트 운영 준비 완료" dark/>
      </svg>
    </div>
  );
}

/* ── Divider ────────────────────────────────────────────────────── */
function Divider() { return <div style={{ width:px(0.831), height:px(10), background:"#d9d9d9", flexShrink:0 }}/>; }

/* ── Main ───────────────────────────────────────────────────────── */
export default function Process_G2A_Slide() {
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
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>2A. 프로젝트 초기 설정 · 환경 설정</span>
        <span style={{ fontFamily:FP, fontSize:px(13), color:"#9ca3af" }}>— 2.1~2.2</span>
      </div>
      <div style={{ height:px(28), flexShrink:0, background:"#fafafa", borderBottom:`${px(0.667)}px solid #f0f0f0`, display:"flex", alignItems:"center", paddingLeft:px(14) }}>
        <p style={{ fontFamily:FN, fontSize:px(10.5), color:"#9ca3af" }}>
          전체 프로젝트 대시보드에서 신규 프로젝트 생성(2.1.2), 시스템 DB 등록·ID 발번(2.1.3)을 거쳐 개별 프로젝트 허브(2.1.4)로 진입합니다. PM은 카테고리, SLA, 알림, 템플릿, 변경 환경, 프로젝트 키 등 6가지 환경을 독립 병렬로 설정합니다(2.2).
        </p>
      </div>
      <div style={{ flex:1, minHeight:0, display:"flex" }}>
        <ProcessLeftPanel
          subject="최고 관리자(System) / PM / Agent / 시스템"
          screen="전체 프로젝트 대시보드 / 신규 프로젝트 생성 폼 / 개별 프로젝트 대시보드 / 환경 설정 탭"
          description="관리자 대시보드 진입 후 전체 프로젝트 현황을 조회합니다(2.1.1). '신규 생성' 선택 시 프로젝트 기본 정보를 입력하고(2.1.2), 시스템이 DB 등록·고유 ID를 발번합니다(2.1.3). 이후 개별 프로젝트 대시보드(허브)로 진입해(2.1.4), PM이 카테고리/SLA/알림/템플릿(2.2.1a~d), 변경 환경(2.2.2), 프로젝트 키(2.2.3)를 독립 병렬로 설정합니다."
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
