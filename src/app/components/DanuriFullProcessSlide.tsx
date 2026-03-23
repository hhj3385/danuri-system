// DanuriFullProcessSlide.tsx
// "0. DANURI 전체 프로세스" — 3그룹 전체 프로세스 흐름 (프로젝트 관리 → SR 관리 → 변경 관리)

import svgPaths2 from "../../imports/svg-ys9bvnmsfm";
import { ProcessLeftPanel, LpStandardLegend } from "./ProcessLeftPanel";

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

// ─── Scale ────────────────────────────────────────────────────────────────────
const S  = 2.65;   // full-canvas scale
const PS = S * 0.5;  // right panel scale
const LP = S * 0.78; // left panel scale

function px(n: number) { return Math.round(n * S); }
function lp(n: number) { return Math.round(n * LP); }

// 플로우차트 패널 전용 스케일 (4개 그룹이 가로에 맞게 들어오도록 px의 65%)
function fp(n: number) { return Math.round(n * S * 0.65); }

// ─── Process groups data with design tokens ───────────────────────────────────
const GROUPS = [
  {
    id: 1,
    step: "01",
    title: "사용자 관리",
    titleEn: "USER MANAGEMENT",
    accent: "#7c3aed",
    gradA: "#4c1d95", gradB: "#7c3aed",
    lightBg: "rgba(124,58,237,0.04)",
    innerBorder: "rgba(124,58,237,0.12)",
    badgeBg: "#ede9fe",
    badgeText: "#4c1d95",
    arrowCol: "#c4b5fd",
    nodes: [
      { label: "가입 및 로그인",    num: "1.1" },
      { label: "권한 및 승인 관리", num: "1.2" },
    ],
  },
  {
    id: 2,
    step: "02",
    title: "프로젝트 관리",
    titleEn: "PROJECT MANAGEMENT",
    accent: "#3b82f6",
    gradA: "#1d4ed8", gradB: "#3b82f6",
    lightBg: "rgba(59,130,246,0.04)",
    innerBorder: "rgba(59,130,246,0.12)",
    badgeBg: "#dbeafe",
    badgeText: "#1e40af",
    arrowCol: "#93c5fd",
    nodes: [
      { label: "프로젝트 초기 설정", num: "2.1" },
      { label: "프로젝트 환경 설정", num: "2.2" },
      { label: "권한 및 멤버 관리",  num: "2.3" },
    ],
  },
  {
    id: 3,
    step: "03",
    title: "인시던트/SR 관리",
    titleEn: "SR MANAGEMENT",
    accent: "#10b981",
    gradA: "#059669", gradB: "#34d399",
    lightBg: "rgba(16,185,129,0.04)",
    innerBorder: "rgba(16,185,129,0.12)",
    badgeBg: "#d1fae5",
    badgeText: "#065f46",
    arrowCol: "#6ee7b7",
    nodes: [
      { label: "대시보드 및 요청 조회", num: "3.1" },
      { label: "서비스 요청(SR) 등록",  num: "3.2" },
      { label: "티켓 접수 및 분류",     num: "3.3" },
      { label: "담당자 배정",           num: "3.4" },
      { label: "티켓 처리 및 해결",     num: "3.5" },
      { label: "평가 및 종료",          num: "3.6" },
    ],
  },
  {
    id: 4,
    step: "04",
    title: "변경 관리",
    titleEn: "CHANGE MANAGEMENT",
    accent: "#f59e0b",
    gradA: "#b45309", gradB: "#fbbf24",
    lightBg: "rgba(245,158,11,0.04)",
    innerBorder: "rgba(245,158,11,0.12)",
    badgeBg: "#fef3c7",
    badgeText: "#78350f",
    arrowCol: "#fcd34d",
    nodes: [
      { label: "변경 계획 수립",       num: "4.1" },
      { label: "변경 승인 (CAB/ECAB)", num: "4.2" },
      { label: "변경 작업 수행",       num: "4.3" },
      { label: "테스트 및 검증",       num: "4.4" },
      { label: "배포 및 변경 종료",    num: "4.5" },
    ],
  },
];

// ─── LEFT PANEL: ProcessLeftPanel 통일 스타일 ───────────────────────────────────

function LeftPanel() {
  return (
    <ProcessLeftPanel
      subject="최고 관리자(System) / PM / Agent / 고객사 사용자(Customer)"
      version="v1.0 - 2026.03.03"
      screen="관리자 대시보드 / 고객사 대시보드"
      description="DANURI 관리자 시스템의 전체 프로세스 흐름을 정의합니다. 사용자 관리 → 프로젝트 관리 → SR 관리(평가·종료 포함) → 변경 관리의 4개 그룹으로 구성됩니다."
      legendTitle="범례"
    >
      <LpStandardLegend />
    </ProcessLeftPanel>
  );
}

// ─── CENTER: Redesigned process group card components ─────────────────────────

type GroupData = typeof GROUPS[number];

/** 단일 스텝 노드 카드 */
function StepNode({ node, group }: { node: GroupData["nodes"][number]; group: GroupData }) {
  return (
    <div style={{
      minHeight: fp(40),
      height: "auto",
      background: "#fff",
      borderRadius: fp(8),
      borderLeft: `${fp(3.5)}px solid ${group.accent}`,
      display: "flex", alignItems: "center",
      padding: `${fp(7)}px ${fp(12)}px ${fp(7)}px ${fp(10)}px`,
      gap: fp(8),
      width: "100%", boxSizing: "border-box",
      flexShrink: 0,
    }}>
      {/* 번호 배지 */}
      <span style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        background: group.badgeBg, color: group.badgeText,
        fontFamily: FM, fontSize: fp(8.5), fontWeight: 700,
        borderRadius: fp(4), padding: `${fp(2)}px ${fp(6)}px`,
        whiteSpace: "nowrap", flexShrink: 0, letterSpacing: "0.4px",
        border: `1px solid ${group.accent}22`,
      }}>{node.num}</span>
      {/* 구분선 */}
      <div style={{ width: 1, height: fp(14), background: "rgba(0,0,0,0.08)", flexShrink: 0 }} />
      {/* 레이블 — wordBreak: keep-all 로 한글 어절 단위 줄바꿈 허용 */}
      <span style={{
        fontFamily: FN, fontSize: fp(11), fontWeight: 600, color: "#1f2937",
        flex: 1, wordBreak: "keep-all", lineHeight: 1.35,
      }}>{node.label}</span>
    </div>
  );
}

/** 노드 간 세로 화살표 */
function StepArrow({ color }: { color: string }) {
  const h = fp(18);
  return (
    <div style={{ display: "flex", justifyContent: "center", height: h, alignItems: "center", flexShrink: 0 }}>
      <svg width={fp(10)} height={h} viewBox={`0 0 10 ${h}`} fill="none">
        <line x1="5" y1="0" x2="5" y2={h - 6} stroke={color} strokeWidth="1.8" strokeOpacity="0.55" />
        <path
          d={`M 2.5 ${h - 8} L 5 ${h - 1} L 7.5 ${h - 8}`}
          stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          strokeOpacity="0.75" fill="none"
        />
      </svg>
    </div>
  );
}

/** 프로세스 그룹 카드 (헤더 + 노드 목록) */
function GroupCard({ group }: { group: GroupData }) {
  return (
    <div style={{
      borderRadius: fp(14),
      overflow: "hidden",
      alignSelf: "center",
      width: "100%",
      boxShadow: "0 3px 14px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.04)",
    }}>

      {/* ── 그라디언트 헤더 ──────────────────────────────────────────────── */}
      <div style={{
        height: fp(40),
        background: `linear-gradient(135deg, ${group.gradA} 0%, ${group.gradB} 100%)`,
        display: "flex", alignItems: "center", gap: fp(9),
        padding: `0 ${fp(12)}px`,
        flexShrink: 0,
        overflow: "hidden",
      }}>
        {/* 스텝 번호 박스 */}
        <div style={{
          width: fp(24), height: fp(24), borderRadius: fp(5),
          background: "rgba(255,255,255,0.22)",
          border: "1px solid rgba(255,255,255,0.35)",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <span style={{ fontFamily: FM, fontSize: fp(10), fontWeight: 700, color: "#fff", letterSpacing: "-0.5px" }}>
            {group.step}
          </span>
        </div>

        {/* 타이틀 */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{
            fontFamily: FN, fontSize: fp(11), fontWeight: 700, color: "#fff",
            lineHeight: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }}>
            {group.title}
          </p>
          <p style={{ fontFamily: FM, fontSize: fp(6.5), color: "rgba(255,255,255,0.6)", letterSpacing: "0.5px", marginTop: fp(2), whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {group.titleEn}
          </p>
        </div>

        {/* 스텝 수 배지 */}
        <div style={{
          background: "rgba(255,255,255,0.2)",
          borderRadius: fp(10), border: "1px solid rgba(255,255,255,0.28)",
          padding: `${fp(2)}px ${fp(7)}px`,
          flexShrink: 0,
        }}>
          <span style={{ fontFamily: FM, fontSize: fp(8), color: "rgba(255,255,255,0.92)", letterSpacing: "0.3px", whiteSpace: "nowrap" }}>
            {group.nodes.length} steps
          </span>
        </div>
      </div>

      {/* ── 노드 목록 영역 ───────────────────────────────────────────────── */}
      <div style={{
        background: group.lightBg,
        borderTop: `1px solid ${group.innerBorder}`,
        padding: fp(10),
        display: "flex", flexDirection: "column",
      }}>
        {group.nodes.map((node, i) => (
          <div key={i}>
            <StepNode node={node} group={group} />
            {i < group.nodes.length - 1 && <StepArrow color={group.arrowCol} />}
          </div>
        ))}
      </div>
    </div>
  );
}

/** 그룹 간 S-커브 커넥터 */
function GroupConnector({
  fromY, toY, fromColor, toColor, label, condition, svgH, w,
}: {
  fromY: number; toY: number;
  fromColor: string; toColor: string;
  label: string; condition: string; svgH: number; w: number;
}) {
  const mx = w * 0.5;
  const path = `M 0 ${fromY} C ${mx} ${fromY} ${mx} ${toY} ${w} ${toY}`;
  const ah   = fp(4.5);
  const midY = (fromY + toY) / 2;
  // 배지: 2줄 표시용 (step 번호 + 전환 조건)
  const bw = fp(56), bh = fp(28);
  const gid = `connGrad_${label.replace(/[^a-z0-9]/gi, "")}`;

  return (
    <div style={{ width: w, flexShrink: 0, height: svgH, alignSelf: "center" }}>
      <svg
        width={w} height={svgH} viewBox={`0 0 ${w} ${svgH}`}
        fill="none" style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor={fromColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={toColor}   stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* 글로우 */}
        <path d={path} stroke={fromColor} strokeWidth={fp(4)} opacity={0.07} />
        {/* 메인 커브 */}
        <path d={path} stroke={`url(#${gid})`} strokeWidth={fp(1.8)} />

        {/* 출발 원점 */}
        <circle cx={0} cy={fromY} r={fp(3)} fill={fromColor} opacity={0.9} />
        <circle cx={0} cy={fromY} r={fp(5.5)} fill={fromColor} opacity={0.12} />

        {/* 화살촉 */}
        <path
          d={`M ${w - ah} ${toY - ah * 0.7} L ${w} ${toY} L ${w - ah} ${toY + ah * 0.7}`}
          stroke={toColor} strokeWidth={fp(1.8)} strokeLinecap="round" strokeLinejoin="round"
        />
        {/* 도착 원점 */}
        <circle cx={w} cy={toY} r={fp(2.5)} fill={toColor} opacity={0.85} />
        <circle cx={w} cy={toY} r={fp(5)} fill={toColor} opacity={0.12} />

        {/* 2줄 배지: 상단 구분선 구역 + 하단 조건 구역 */}
        {/* 배지 본체 */}
        <rect x={mx - bw / 2} y={midY - bh / 2} width={bw} height={bh} rx={fp(5)} fill="white" />
        <rect x={mx - bw / 2} y={midY - bh / 2} width={bw} height={bh} rx={fp(5)} fill={fromColor} opacity={0.06} />
        <rect x={mx - bw / 2} y={midY - bh / 2} width={bw} height={bh} rx={fp(5)} stroke={fromColor} strokeWidth="0.9" opacity={0.4} />
        {/* 상단 구분선 */}
        <line
          x1={mx - bw / 2 + fp(5)} y1={midY} x2={mx + bw / 2 - fp(5)} y2={midY}
          stroke={fromColor} strokeWidth="0.6" opacity={0.2}
        />
        {/* 1줄: step 번호 (모노, accent 색) */}
        <text
          x={mx} y={midY - fp(5)}
          textAnchor="middle"
          fontFamily="'Monaco','Menlo','Consolas',monospace"
          fontSize={fp(7)} fontWeight="700" fill={fromColor}
        >
          {label}
        </text>
        {/* 2줄: 전환 조건 (NotoSansKR, 더 작게, 살짝 흐림) */}
        <text
          x={mx} y={midY + fp(9)}
          textAnchor="middle"
          fontFamily="'Noto Sans KR','Arial',sans-serif"
          fontSize={fp(6)} fill={fromColor} opacity={0.72}
        >
          {condition}
        </text>
      </svg>
    </div>
  );
}

function FlowchartPanel() {
  // ── 레이아웃 상수 (fp 스케일 적용) ────────────────────────────────────────────
  const HEADER_H  = fp(40);
  const NODE_H    = fp(40);   // 노드 기준 높이 (minHeight와 맞춤)
  const ARW_H     = fp(18);
  const NODES_PAD = fp(10);
  const CONN_W    = fp(50);

  const gH = (n: number) =>
    HEADER_H + NODES_PAD * 2 + n * NODE_H + (n - 1) * ARW_H;

  const MAX_H = gH(6);

  const t = (n: number) => (MAX_H - gH(n)) / 2;

  const nodeY = (tOff: number, idx: number) =>
    tOff + HEADER_H + NODES_PAD + idx * (NODE_H + ARW_H) + NODE_H / 2;

  const y_G1_last  = nodeY(t(2), 1);
  const y_G2_first = nodeY(t(3), 0);
  const y_G2_last  = nodeY(t(3), 2);
  const y_G3_first = nodeY(t(6), 0);
  const y_G3_last  = nodeY(t(6), 5);
  const y_G4_first = nodeY(t(5), 0);

  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#f4f6fb",
      backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px)`,
      backgroundSize: `${fp(18)}px ${fp(18)}px`,
      borderRight: `${px(0.667)}px solid #e8e8e8`,
      display: "flex", alignItems: "center",
      padding: `${fp(22)}px ${fp(16)}px`,
      gap: 0,
      overflow: "hidden",
    }}>
      <div style={{ flex: 1, minWidth: 0 }}><GroupCard group={GROUPS[0]} /></div>

      <GroupConnector
        fromY={y_G1_last} toY={y_G2_first}
        fromColor={GROUPS[0].accent} toColor={GROUPS[1].accent}
        label="1.2 → 2.1" condition="관리자 권한 획득 후" svgH={MAX_H} w={CONN_W}
      />

      <div style={{ flex: 1, minWidth: 0 }}><GroupCard group={GROUPS[1]} /></div>

      <GroupConnector
        fromY={y_G2_last} toY={y_G3_first}
        fromColor={GROUPS[1].accent} toColor={GROUPS[2].accent}
        label="2.3 → 3.1" condition="프로젝트 활성화 후" svgH={MAX_H} w={CONN_W}
      />

      <div style={{ flex: 1, minWidth: 0 }}><GroupCard group={GROUPS[2]} /></div>

      <GroupConnector
        fromY={y_G3_last} toY={y_G4_first}
        fromColor={GROUPS[2].accent} toColor={GROUPS[3].accent}
        label="3.6 → 4.1" condition="변경 수반 SR 발생 시" svgH={MAX_H} w={CONN_W}
      />

      <div style={{ flex: 1, minWidth: 0 }}><GroupCard group={GROUPS[3]} /></div>
    </div>
  );
}

// ─── MAIN SLIDE ───────────────────────────────────────────────────────────────

export default function DanuriFullProcessSlide() {
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#fff",
      display: "flex", flexDirection: "column",
      overflow: "hidden",
      fontFamily: FP,
    }}>
      {/* 헤더 */}
      <div style={{
        height: px(34), flexShrink: 0,
        background: "#fff", borderBottom: `${px(0.667)}px solid #e5e7eb`,
        display: "flex", alignItems: "center", gap: px(8),
        paddingLeft: px(14),
      }}>
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9" }} />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#226bef" }}>0. DANURI 전체 프로세스</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— 시스템 전체 프로세스 정의</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          사용자 관리(1) → 프로젝트 관리(2) → SR 관리(3) → 변경 관리(4) 4개 그룹의 L2 프로세스 전체 구조를 정의합니다
        </p>
      </div>

      {/* 3-column body */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <LeftPanel />
        <FlowchartPanel />
      </div>
    </div>
  );
}