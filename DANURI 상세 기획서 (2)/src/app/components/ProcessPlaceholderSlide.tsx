// ProcessPlaceholderSlide.tsx
// 신규 프로세스 슬라이드 준비 중 플레이스홀더 — 공유 컴포넌트

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FN = "'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const S  = 2.65;
const LP = S * 0.78;
const RP = S * 0.612;

function px(n: number) { return Math.round(n * S); }
function lp(n: number) { return Math.round(n * LP); }
function rp(n: number) { return Math.round(n * RP); }

// ─── Props ───────────────────────────────────────────────────────────────────

export interface PlaceholderSlideProps {
  /** 헤더 번호 레이블  예) "1.1" */
  num: string;
  /** 한글 제목  예) "회원가입" */
  title: string;
  /** 상위 그룹명  예) "회원가입 및 로그인" */
  group: string;
  /** 그룹 번호  예) "1" */
  groupNum: string;
  /** 그룹 accent 색 */
  accent: string;
  /** 그라디언트 시작 색 */
  gradA: string;
  /** 그라디언트 끝 색 */
  gradB: string;
  /** 설명 한 줄 */
  description: string;
  /** 예상 세부 프로세스 목록 */
  subProcesses: string[];
  /** 수행주체 */
  subject?: string;
}

// ─── 공통 LeftPanel (플레이스홀더용) ─────────────────────────────────────────

function PlaceholderLeftPanel({ num, title, accent, gradA, description, subject }: PlaceholderSlideProps) {
  return (
    <div style={{
      width: lp(165.626), flexShrink: 0, height: "100%",
      borderRight: `${px(0.667)}px solid #dde4f0`,
      background: "linear-gradient(180deg, #f8faff 0%, #f2f5fc 100%)",
      display: "flex", flexDirection: "column", overflow: "hidden",
    }}>
      {/* 개요 섹션 */}
      <div style={{
        flexShrink: 0,
        borderBottom: `${px(0.667)}px solid #dde4f0`,
        padding: `${lp(13)}px ${lp(12)}px ${lp(12)}px`,
        display: "flex", flexDirection: "column", gap: lp(10),
        background: "rgba(255,255,255,0.7)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: lp(8), marginBottom: lp(2) }}>
          <div style={{
            width: lp(4), height: lp(22), flexShrink: 0,
            background: `linear-gradient(180deg, ${gradA} 0%, ${accent} 100%)`,
            borderRadius: lp(3),
          }} />
          <p style={{ fontFamily: FN, fontSize: lp(12), fontWeight: 700, color: "#0f172a" }}>프로세스 개요</p>
        </div>
        <div style={{ height: px(0.667), background: "linear-gradient(90deg, #dde4f0 0%, transparent 100%)" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: lp(9) }}>
          <div style={{ display: "flex", flexDirection: "column", gap: lp(2.5) }}>
            <span style={{ fontFamily: FN, fontSize: lp(9.5), color: "#94a3b8", textTransform: "uppercase" as const }}>수행주체</span>
            <p style={{ fontFamily: FN, fontSize: lp(11), fontWeight: 700, color: "#1e3a5f", paddingLeft: lp(13) }}>{subject ?? "사용자 / 시스템"}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: lp(2.5) }}>
            <span style={{ fontFamily: FN, fontSize: lp(9.5), color: "#94a3b8", textTransform: "uppercase" as const }}>Version</span>
            <p style={{ fontFamily: FM, fontSize: lp(10), color: "#6b7280", paddingLeft: lp(13) }}>v1.0 - 2026.03.03</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: lp(2.5) }}>
            <span style={{ fontFamily: FN, fontSize: lp(9.5), color: "#94a3b8", textTransform: "uppercase" as const }}>관련 화면</span>
            <p style={{ fontFamily: FN, fontSize: lp(10), color: "#4b5563", paddingLeft: lp(13) }}>작성 예정</p>
          </div>
        </div>
        <div style={{ height: px(0.667), background: "linear-gradient(90deg, rgba(34,107,239,0.2) 0%, transparent 100%)" }} />
        <div style={{
          borderLeft: `${lp(3)}px solid ${accent}`,
          borderRadius: `0 ${lp(4)}px ${lp(4)}px 0`,
          background: `${accent}08`,
          padding: `${lp(7)}px ${lp(10)}px`,
        }}>
          <p style={{ fontFamily: FN, fontSize: lp(9.5), color: "#334155", lineHeight: 1.75 }}>{description}</p>
        </div>
      </div>

      {/* 하단 — 준비 안내 */}
      <div style={{
        flex: 1, minHeight: 0, overflow: "hidden",
        padding: `${lp(14)}px ${lp(12)}px`,
        display: "flex", flexDirection: "column", gap: lp(8),
      }}>
        <p style={{ fontFamily: FN, fontSize: lp(10.5), fontWeight: 700, color: "#475569" }}>범례</p>
        <div style={{ display: "flex", flexDirection: "column", gap: lp(6) }}>
          {[
            { bg: accent, label: "시작/종료" },
            { bg: "#fff", label: "처리 단계" },
            { bg: "#f0f0f0", label: "백엔드 처리" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: lp(8) }}>
              <div style={{
                width: lp(24), height: lp(12), borderRadius: lp(4), flexShrink: 0,
                background: item.bg, border: `${lp(1.2)}px solid ${accent}55`,
              }} />
              <span style={{ fontFamily: FN, fontSize: lp(10), color: "#4b5563" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 메인 컨텐츠 패널 ─────────────────────────────────────────────────────────

function PlaceholderCenter({ num, title, group, accent, gradA, gradB, subProcesses }: PlaceholderSlideProps) {
  return (
    <div style={{
      flex: 1, minWidth: 0, height: "100%",
      background: "#f4f6fb",
      backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)`,
      backgroundSize: `${px(18)}px ${px(18)}px`,
      borderRight: `${px(0.667)}px solid #e8e8e8`,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: `${px(40)}px ${px(60)}px`,
      gap: px(32),
    }}>

      {/* 준비 중 배지 */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: px(8),
        background: `${accent}14`, border: `${px(1.5)}px dashed ${accent}60`,
        borderRadius: px(24), padding: `${px(8)}px ${px(20)}px`,
        flexShrink: 0,
      }}>
        <div style={{
          width: px(7), height: px(7), borderRadius: "50%",
          background: accent, flexShrink: 0,
          boxShadow: `0 0 0 ${px(3)}px ${accent}30`,
        }} />
        <span style={{ fontFamily: FM, fontSize: px(9), color: accent, letterSpacing: "1.2px", fontWeight: 700 }}>
          IN PREPARATION
        </span>
      </div>

      {/* 타이틀 카드 */}
      <div style={{
        width: "100%", maxWidth: px(520),
        borderRadius: px(20),
        overflow: "hidden",
        boxShadow: `0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)`,
        flexShrink: 0,
      }}>
        {/* 그라디언트 헤더 */}
        <div style={{
          height: px(70),
          background: `linear-gradient(135deg, ${gradA} 0%, ${gradB} 100%)`,
          display: "flex", alignItems: "center", gap: px(18),
          padding: `0 ${px(28)}px`,
        }}>
          <div style={{
            width: px(42), height: px(42), borderRadius: px(12),
            background: "rgba(255,255,255,0.2)", border: "1.5px solid rgba(255,255,255,0.35)",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <span style={{ fontFamily: FM, fontSize: px(15), fontWeight: 800, color: "#fff" }}>{num}</span>
          </div>
          <div>
            <p style={{ fontFamily: FN, fontSize: px(18), fontWeight: 800, color: "#fff", lineHeight: 1 }}>{title}</p>
            <p style={{ fontFamily: FM, fontSize: px(9), color: "rgba(255,255,255,0.65)", marginTop: px(4), letterSpacing: "0.8px" }}>
              PROCESS DEFINITION
            </p>
          </div>
        </div>

        {/* 세부 프로세스 목록 */}
        <div style={{ background: "#fff", padding: `${px(20)}px ${px(24)}px`, display: "flex", flexDirection: "column", gap: px(12) }}>
          <p style={{ fontFamily: FN, fontSize: px(10), color: "#9ca3af", fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase" as const }}>
            세부 프로세스 (예정)
          </p>
          {subProcesses.map((sp, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: px(12),
              padding: `${px(10)}px ${px(14)}px`,
              background: i === 0 ? `${accent}08` : "#f8faff",
              borderRadius: px(8),
              borderLeft: `${px(3)}px solid ${i === 0 ? accent : `${accent}30`}`,
            }}>
              <span style={{
                fontFamily: FM, fontSize: px(9), color: i === 0 ? accent : "#9ca3af",
                background: i === 0 ? `${accent}15` : "#f1f5f9",
                padding: `${px(2)}px ${px(7)}px`, borderRadius: px(4), flexShrink: 0,
              }}>
                {num}.{i + 1}
              </span>
              <div style={{ width: 1, height: px(14), background: "rgba(0,0,0,0.08)", flexShrink: 0 }} />
              <span style={{ fontFamily: FN, fontSize: px(11), fontWeight: i === 0 ? 600 : 400, color: i === 0 ? "#1f2937" : "#6b7280" }}>
                {sp}
              </span>
              <div style={{ flex: 1 }} />
              <span style={{
                fontFamily: FM, fontSize: px(8.5),
                color: "#cbd5e1", letterSpacing: "0.3px",
              }}>작성 예정</span>
            </div>
          ))}
        </div>
      </div>

      {/* 안내 문구 */}
      <p style={{
        fontFamily: FN, fontSize: px(10), color: "#9ca3af",
        textAlign: "center", lineHeight: 1.8, flexShrink: 0,
      }}>
        이 슬라이드는 현재 작성 중입니다.<br />
        프로세스 흐름도 및 세부 정의가 순차적으로 추가됩니다.
      </p>
    </div>
  );
}

// ─── 우측 패널 ────────────────────────────────────────────────────────────────

function PlaceholderRightPanel({ num, title, subProcesses, accent }: PlaceholderSlideProps) {
  return (
    <div style={{
      width: rp(288), flexShrink: 0, height: "100%",
      borderLeft: `${px(0.667)}px solid #e8e8e8`,
      background: "rgba(249,250,251,0.5)",
      display: "flex", flexDirection: "column",
      padding: `${rp(14)}px ${rp(12)}px`,
      overflow: "hidden",
    }}>
      <div style={{ borderBottom: `2px solid #111`, paddingBottom: rp(4), marginBottom: rp(12) }}>
        <p style={{ fontFamily: FN, fontSize: rp(11), fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase" as const, color: "#0a0a0a" }}>
          {num}. {title}
        </p>
      </div>

      <p style={{ fontFamily: FN, fontSize: rp(10.5), fontWeight: 500, color: "#6b7280", marginBottom: rp(8) }}>목차</p>

      <div style={{ display: "flex", flexDirection: "column", gap: rp(3) }}>
        {subProcesses.map((sp, i) => (
          <div key={i} style={{
            height: rp(22), borderRadius: rp(4),
            background: i === 0 ? `${accent}10` : "transparent",
            borderLeft: i === 0 ? `${rp(2)}px solid ${accent}` : `${rp(2)}px solid transparent`,
            display: "flex", alignItems: "center", gap: rp(6),
            paddingLeft: rp(10),
          }}>
            <span style={{ fontFamily: FM, fontSize: rp(10), color: i === 0 ? accent : "#9ca3af", flexShrink: 0 }}>
              {num}.{i + 1}.
            </span>
            <span style={{ fontFamily: FN, fontSize: rp(10.5), color: i === 0 ? "#111" : "#9ca3af", overflow: "hidden", whiteSpace: "nowrap" as const, textOverflow: "ellipsis" }}>
              {sp}
            </span>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ height: 1, background: "#e8e8e8", marginBottom: rp(10) }} />
      <p style={{ fontFamily: FN, fontSize: rp(10.5), fontWeight: 500, color: "#6b7280", marginBottom: rp(6) }}>관련 프로세스</p>
      <p style={{ fontFamily: FN, fontSize: rp(10.5), color: "#9ca3af", lineHeight: 1.9 }}>작성 예정</p>
    </div>
  );
}

// ─── 메인 내보내기 ─────────────────────────────────────────────────────────────

export function ProcessPlaceholderSlide(props: PlaceholderSlideProps) {
  const { num, title, group, accent } = props;
  return (
    <div style={{
      width: "100%", height: "100%", background: "#fff",
      display: "flex", flexDirection: "column", overflow: "hidden",
      fontFamily: FP,
    }}>
      {/* 헤더 */}
      <div style={{
        height: px(34), flexShrink: 0,
        background: "#fff", borderBottom: `${px(0.667)}px solid #e5e7eb`,
        display: "flex", alignItems: "center", gap: px(8), paddingLeft: px(14),
      }}>
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: "#111" }}>Menu Structure</span>
        <div style={{ width: px(0.831), height: px(10), background: "#d9d9d9" }} />
        <span style={{ fontFamily: FP, fontSize: px(13), fontWeight: 700, color: accent }}>{num}. {title}</span>
        <span style={{ fontFamily: FP, fontSize: px(13), color: "#9ca3af" }}>— {group}</span>
      </div>

      {/* 서브 캡션 */}
      <div style={{
        height: px(28), flexShrink: 0,
        background: "#fafafa", borderBottom: `${px(0.667)}px solid #f0f0f0`,
        display: "flex", alignItems: "center", paddingLeft: px(14),
      }}>
        <p style={{ fontFamily: FN, fontSize: px(10.5), color: "#9ca3af", letterSpacing: "0.3px" }}>
          {props.description}
        </p>
      </div>

      {/* 3-column body */}
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <PlaceholderLeftPanel {...props} />
        <PlaceholderCenter {...props} />
        <PlaceholderRightPanel {...props} />
      </div>
    </div>
  );
}