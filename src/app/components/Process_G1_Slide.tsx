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

const ACCENT = "#7c3aed";
const VW = 900, VH = 848;
const AC = "#c4b5fd"; // arrow color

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
  toRpItem("1.1.1",  "통합 로그인/회원가입 진입",   "서비스 접속 시 기존 계정 여부에 따라 로그인 또는 회원가입 경로로 분기",                  "screen",  "전체 사용자"),
  toRpItem("1.1.2a", "로그인 인증",                  "이메일/소셜 로그인 인증 처리 및 계정 등급 확인 후 대시보드 자동 라우팅",               "screen",  "전체 사용자"),
  toRpItem("1.1.2b", "회원가입 정보 입력",            "신규 가입 정보(이메일·이름·소속·역할) 입력 및 관리자 검토 요청 제출",                 "screen",  "전체 사용자"),
  toRpItem("1.1.3",  "가입 요청 접수 및 대기",        "가입 요청 DB 저장 + 상태값 Pending 설정 + 관리자 검토 알림 자동 발송",               "backend", "시스템"),
  toRpItem("1.1.4",  "가입 승인 및 권한 매핑",        "신규 가입 요청 검토 후 승인·반려 결정 및 계정 등급·권한 부여",                        "screen",  "최고 관리자(System) / PM"),
  toRpItem("1.1.5a", "관리자 대시보드 라우팅",        "내부 임직원 계정: 관리자 통합 대시보드로 자동 이동 (전사 설정 권한)",                  "backend", "시스템"),
  toRpItem("1.1.5b", "고객사 대시보드 라우팅",        "고객사 계정: 격리된 고객사 전용 대시보드로 자동 이동 (소속 프로젝트 데이터만 접근)",    "backend", "시스템"),
  toRpItem("1.2.1",  "관리자 계정 일괄 등록",         "CSV/엑셀 업로드를 통한 사내 임직원 계정 대량 생성 및 초기 권한 부여",                 "screen",  "최고 관리자(System)"),
  toRpItem("1.2.2",  "고객사 등록",                   "신규 B2B 고객사 조직 등록 및 데이터 격리 테넌트 생성",                                "screen",  "최고 관리자(System)"),
  toRpItem("1.2.3",  "사용자 통계",                   "전체 사용자 현황 통계 조회 (등급별·고객사별·활성/비활성 분포 대시보드)",               "screen",  "최고 관리자(System) / PM"),
  toRpItem("1.2.4",  "시스템 권한 설정",              "글로벌 계정 등급(최고 관리자/임직원/고객사/일반)별 시스템 접근 권한 설정",             "screen",  "최고 관리자(System)"),
  toRpItem("1.2.5",  "가입 요청 대기열 관리",         "Pending 상태 가입 요청 목록 조회·승인·반려 처리 및 일괄 권한 매핑",                   "screen",  "최고 관리자(System) / PM"),
];

/* ── SVG 공통 헬퍼 ─────────────────────────────────────────────── */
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

  const numY   = y + 16;
  const d1Y    = y + 22;
  const d2Y    = y + h - 19;
  const actY   = y + h - 7;
  const nY1    = lines.length === 1 ? y + h/2 + 2 : y + h/2 - 7;
  const nY2    = y + h/2 + 8;

  return (
    <g onClick={onClick} style={{ cursor: "pointer" }}>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke={stroke} strokeWidth={sw} />
      <text x={cx} y={numY} textAnchor="middle" fill={nc} fontSize="10.5" fontFamily={FM} fontWeight="600">{num}</text>
      <line x1={x+10} y1={d1Y} x2={x+w-10} y2={d1Y} stroke={rgba(type==="screen"?ACCENT:"#94a3b8",0.2)} strokeWidth="0.8"/>
      {lines.length === 1
        ? <text x={cx} y={nY1} textAnchor="middle" fill="#1f2937" fontSize="13" fontFamily={FN} fontWeight="700">{lines[0]}</text>
        : <>{
            lines.map((l, i) => (
              <text key={i} x={cx} y={i===0?nY1:nY2} textAnchor="middle" fill="#1f2937" fontSize="12.5" fontFamily={FN} fontWeight="700">{l}</text>
            ))
          }</>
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
  /* ── Y 좌표 ── */
  const yStart  = 10;
  const yH11    = 68;
  const y111    = 118; const h111 = 75;  // 1.1.1
  const bus11   = 213;                   // 2-way split bus
  const y11ab   = 228; const hAB  = 75;  // 1.1.2a / 1.1.2b
  const y113    = 323; const h113 = 75;  // 1.1.3
  const y114    = 418; const h114 = 75;  // 1.1.4
  const mergBus = 513;                   // merge bus (1.1.2a long↓ + 1.1.4↓)
  const y115    = 523; const h115 = 72;  // 1.1.5a / 1.1.5b
  const fi12Bus = 613;                   // fan-in bus → L2-header 1.2
  const yH12    = 633;
  const fo12Bus = 678;                   // fan-out bus → 5 nodes
  const y12     = 688; const h12  = 75;  // 1.2.x
  const fiEBus  = 783;                   // fan-in bus → END
  const yEnd    = 798;

  /* ── X 좌표 ── */
  const cx111  = 450;
  const cx11a  = 190;  // 로그인 (left branch)
  const cx11b  = 710;  // 회원가입 (right branch)
  const cx15a  = 270;  // 1.1.5a
  const cx15b  = 520;  // 1.1.5b
  const cx12   = [90, 270, 450, 630, 810]; // 1.2.x

  /* ── 너비 ── */
  const w111 = 280; const w11x = 220; const w115 = 200; const w12 = 155;

  /* ── 선택 헬퍼 ── */
  const IDX: Record<string, number> = {
    "1.1.1":0, "1.1.2a":1, "1.1.2b":2, "1.1.3":3, "1.1.4":4,
    "1.1.5a":5, "1.1.5b":6, "1.2.1":7, "1.2.2":8, "1.2.3":9, "1.2.4":10, "1.2.5":11,
  };
  const sel = (n: string) => selected === IDX[n];
  const clk = (n: string) => () => onSelect(IDX[n]);

  const L12 = [
    { num:"1.2.1", lines:["관리자 계정 일괄 등록"],  actor:"최고 관리자(System)",         i:7  },
    { num:"1.2.2", lines:["고객사 등록"],              actor:"최고 관리자(System)",         i:8  },
    { num:"1.2.3", lines:["사용자 통계"],              actor:"최고 관리자(System) / PM",    i:9  },
    { num:"1.2.4", lines:["시스템 권한 설정"],         actor:"최고 관리자(System)",         i:10 },
    { num:"1.2.5", lines:["가입 요청","대기열 관리"],  actor:"최고 관리자(System) / PM",    i:11 },
  ];

  return (
    <div style={{ flex:1, minWidth:0, display:"flex", alignItems:"center", justifyContent:"center", padding:"4px 6px", overflow:"hidden" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet" style={{ display:"block" }}>

        {/* ── 화살표 (노드 뒤) ── */}
        <Arr cx={450} y1={yStart+36} y2={yH11}/>
        <Arr cx={450} y1={yH11+30}  y2={y111}/>

        {/* 1.1.1 → 2-way split bus */}
        <VL  cx={cx111} y1={y111+h111} y2={bus11}/>
        <HL  x1={cx11a} x2={cx11b}     y={bus11}/>
        <Arr cx={cx11a} y1={bus11}      y2={y11ab}/>
        <Arr cx={cx11b} y1={bus11}      y2={y11ab}/>

        {/* 1.1.2b → 1.1.3 → 1.1.4 */}
        <Arr cx={cx11b} y1={y11ab+hAB} y2={y113}/>
        <Arr cx={cx11b} y1={y113+h113} y2={y114}/>

        {/* 1.1.2a long vline + 1.1.4 vline → merge bus */}
        <VL cx={cx11a} y1={y11ab+hAB} y2={mergBus}/>
        <VL cx={cx11b} y1={y114+h114} y2={mergBus}/>
        <HL x1={cx11a} x2={cx11b}     y={mergBus}/>

        {/* merge bus → 1.1.5a / 1.1.5b */}
        <Arr cx={cx15a} y1={mergBus} y2={y115}/>
        <Arr cx={cx15b} y1={mergBus} y2={y115}/>

        {/* 1.1.5a/b → fan-in → L2-header 1.2 */}
        <FanIn sources={[{cx:cx15a,bot:y115+h115},{cx:cx15b,bot:y115+h115}]} busY={fi12Bus} tgtCx={450} tgtTop={yH12}/>

        {/* L2-header 1.2 → fan-out → 5 nodes */}
        <FanOut srcCx={450} srcY={yH12+30} busY={fo12Bus} targets={cx12.map((cx)=>({cx,top:y12}))}/>

        {/* 5 nodes → fan-in → END */}
        <FanIn sources={cx12.map(cx=>({cx,bot:y12+h12}))} busY={fiEBus} tgtCx={450} tgtTop={yEnd}/>

        {/* ── 노드 ── */}
        <Pill cx={450} y={yStart} w={220} h={36} label="서비스 접속"/>
        <SecHead y={yH11} h={30} num="1.1" title="가입 및 로그인"/>
        <Node cx={cx111} y={y111} w={w111} h={h111} num="1.1.1" lines={["통합 로그인/회원가입 진입"]} actor="전체 사용자" type="screen" sel={sel("1.1.1")} onClick={clk("1.1.1")}/>
        <Node cx={cx11a} y={y11ab} w={w11x} h={hAB} num="1.1.2a" lines={["로그인 인증"]} actor="전체 사용자" type="screen" sel={sel("1.1.2a")} onClick={clk("1.1.2a")}/>
        <Node cx={cx11b} y={y11ab} w={w11x} h={hAB} num="1.1.2b" lines={["회원가입 정보 입력"]} actor="전체 사용자" type="screen" sel={sel("1.1.2b")} onClick={clk("1.1.2b")}/>
        <Node cx={cx11b} y={y113}  w={w11x} h={h113} num="1.1.3" lines={["가입 요청 접수 및 대기"]} actor="시스템" type="backend" sel={sel("1.1.3")} onClick={clk("1.1.3")}/>
        <Node cx={cx11b} y={y114}  w={w11x} h={h114} num="1.1.4" lines={["가입 승인 및 권한 매핑"]} actor="최고 관리자(System) / PM" type="screen" sel={sel("1.1.4")} onClick={clk("1.1.4")}/>
        <Node cx={cx15a} y={y115}  w={w115} h={h115} num="1.1.5a" lines={["관리자","대시보드 라우팅"]} actor="시스템" type="backend" sel={sel("1.1.5a")} onClick={clk("1.1.5a")}/>
        <Node cx={cx15b} y={y115}  w={w115} h={h115} num="1.1.5b" lines={["고객사","대시보드 라우팅"]} actor="시스템" type="backend" sel={sel("1.1.5b")} onClick={clk("1.1.5b")}/>
        <SecHead y={yH12} h={30} num="1.2" title="권한 및 승인 관리"/>
        {L12.map((n,i) => (
          <Node key={n.num} cx={cx12[i]} y={y12} w={w12} h={h12} num={n.num} lines={n.lines} actor={n.actor} type="screen" sel={selected===n.i} onClick={() => onSelect(n.i)}/>
        ))}
        <Pill cx={450} y={yEnd} w={260} h={36} label="대시보드 진입 완료" dark/>

      </svg>
    </div>
  );
}

/* ── Divider ────────────────────────────────────────────────────── */
function Divider() { return <div style={{ width:px(0.831), height:px(10), background:"#d9d9d9", flexShrink:0 }}/>; }

/* ── Main ───────────────────────────────────────────────────────── */
export default function Process_G1_Slide() {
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
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>1. 사용자 관리</span>
        <Divider/>
        <span style={{ fontFamily:FP, fontSize:px(13), fontWeight:700, color:ACCENT }}>1. 사용자 관리 프로세스</span>
        <span style={{ fontFamily:FP, fontSize:px(13), color:"#9ca3af" }}>— 1.1~1.2</span>
      </div>
      <div style={{ height:px(28), flexShrink:0, background:"#fafafa", borderBottom:`${px(0.667)}px solid #f0f0f0`, display:"flex", alignItems:"center", paddingLeft:px(14) }}>
        <p style={{ fontFamily:FN, fontSize:px(10.5), color:"#9ca3af" }}>
          계정 등급에 따른 회원가입·로그인 분기부터 가입 승인·권한 매핑·대시보드 라우팅, 관리자 계정 일괄 등록 및 시스템 권한 설정까지 전체 사용자 관리 흐름
        </p>
      </div>
      <div style={{ flex:1, minHeight:0, display:"flex" }}>
        <ProcessLeftPanel
          subject="최고 관리자(System) / PM / 전체 사용자"
          screen="통합 로그인 화면 / 관리자 대시보드 / 고객사 대시보드 / 사용자 관리 설정 화면"
          description="서비스 접속 시 기존 계정 여부로 로그인/가입이 분기됩니다. 로그인 성공 시 계정 등급에 따라 관리자·고객사 대시보드로 자동 라우팅됩니다. 신규 가입은 관리자 승인 후 권한이 매핑됩니다. 관리자는 계정 일괄 등록·고객사 등록·권한 설정·가입 대기열 관리를 독립적으로 수행합니다."
          version="v2.0 - 2026.03.19"
        >
          <LpStandardLegend/>
        </ProcessLeftPanel>
        <CenterPanel selected={selected} onSelect={setSelected}/>
        <ProcessRightPanel items={ITEMS} selected={selected} onSelect={setSelected} tabAccentColor={ACCENT}/>
      </div>
    </div>
  );
}
