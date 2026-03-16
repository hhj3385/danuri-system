const FONT = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";

interface NodeInfo {
  id: string;
  title: string;
  dark?: boolean;
  dashed?: boolean;
  rounded?: boolean;
  category: string;
  items: Array<{ label: string; value?: string }>;
}

const NODES: NodeInfo[] = [
  {
    id: "external",
    title: "외부 웹사이트",
    dashed: true,
    category: "호스트 환경 (Host Environment)",
    items: [
      { label: "SR 티켓 대시보드" },
      { label: "SR 티켓 관리" },
      { label: "사이트 관리" },
    ],
  },
  {
    id: "widget",
    title: "DANURI 위젯",
    dark: true,
    category: "위젯 코어 (Widget Core)",
    items: [
      { label: "상태 관리 (State)" },
      { label: "API 통신 (Socket/HTTP)" },
      { label: "컴포넌트 렌더링" },
    ],
  },
  {
    id: "servicedesk",
    title: "DANURI 서비스데스크",
    dashed: true,
    category: "호스트 환경 (Host Environment)",
    items: [
      { label: "SR 티켓 대시보드" },
      { label: "SR 티켓 관리" },
      { label: "사이트 관리" },
    ],
  },
  {
    id: "chatbot",
    title: "챗봇 창",
    category: "메인 인터페이스",
    items: [
      { label: "헤더", value: "제목, 닫기, 최소화" },
      { label: "메시지", value: "대화 내역 표시" },
      { label: "입력", value: "텍스트 필드, 전송" },
    ],
  },
  {
    id: "toggle",
    title: "토글 버튼",
    rounded: true,
    category: "진입점 (Entry Point)",
    items: [
      { label: "위치", value: "Bottom-Right/Left" },
      { label: "상태", value: "열림/닫힘 (Toggle)" },
      { label: "동작", value: "클릭 시 창 제어" },
    ],
  },
];

function ArchNode({ node }: { node: NodeInfo }) {
  const bg = node.dark ? "#0f172a" : "#fff";
  const textColor = node.dark ? "#fff" : "#111827";
  const subColor = node.dark ? "#94a3b8" : "#6b7280";
  const catColor = node.dark ? "#60a5fa" : "#2563eb";
  const borderStyle = node.dashed
    ? `2px dashed ${node.dark ? "#334155" : "#111827"}`
    : `1.5px solid ${node.dark ? "#1e293b" : "#e5e7eb"}`;

  return (
    <div style={{
      background: bg,
      border: borderStyle,
      borderRadius: node.rounded ? 24 : 12,
      padding: "20px 22px",
      boxShadow: node.dark
        ? "8px 8px 0 rgba(0,0,0,0.25)"
        : "6px 6px 0 rgba(0,0,0,0.06)",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      flex: 1,
    }}>
      {/* Node title */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 28, height: 28,
          borderRadius: node.rounded ? "50%" : 7,
          background: node.dark ? "rgba(96,165,250,0.2)" : "#f1f5ff",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="1" width="5" height="5" rx="1" fill={node.dark ? "#60a5fa" : "#2563eb"} />
            <rect x="8" y="1" width="5" height="5" rx="1" fill={node.dark ? "#93c5fd" : "#93c5fd"} />
            <rect x="1" y="8" width="5" height="5" rx="1" fill={node.dark ? "#93c5fd" : "#bfdbfe"} />
            <rect x="8" y="8" width="5" height="5" rx="1" fill={node.dark ? "#dbeafe" : "#dbeafe"} />
          </svg>
        </div>
        <span style={{
          fontFamily: FONT, fontWeight: 700, fontSize: 16,
          color: textColor,
        }}>
          {node.title}
        </span>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: node.dark ? "rgba(255,255,255,0.1)" : "#f3f4f6" }} />

      {/* Category */}
      <div style={{
        fontFamily: FONT, fontSize: 11, fontWeight: 600,
        color: catColor, letterSpacing: "0.04em",
      }}>
        {node.category}
      </div>

      {/* Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {node.items.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
            <div style={{
              width: 4, height: 4, borderRadius: "50%",
              background: i === 0 ? catColor : subColor,
              flexShrink: 0, marginTop: 6,
            }} />
            <div>
              {item.value ? (
                <span style={{ fontFamily: FONT, fontSize: 12, color: subColor }}>
                  <span style={{ fontWeight: 600, color: textColor === "#fff" ? "#cbd5e1" : "#374151" }}>
                    {item.label}:
                  </span>
                  {" "}{item.value}
                </span>
              ) : (
                <span style={{ fontFamily: FONT, fontSize: 12, color: subColor }}>
                  {item.label}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Arrow connector component
function Arrow({ direction = "right", label }: { direction?: "right" | "down" | "left"; label?: string }) {
  const isHoriz = direction !== "down";
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      flexShrink: 0,
      padding: isHoriz ? "0 4px" : "4px 0",
    }}>
      {isHoriz ? (
        <svg width="40" height="24" viewBox="0 0 40 24">
          <line x1="4" y1="12" x2="34" y2="12" stroke="#cbd5e1" strokeWidth="1.5" />
          {direction === "right" && <path d="M28 6l8 6-8 6" stroke="#cbd5e1" strokeWidth="1.5" fill="none" strokeLinecap="round" />}
          {direction === "left" && <path d="M12 6l-8 6 8 6" stroke="#cbd5e1" strokeWidth="1.5" fill="none" strokeLinecap="round" />}
        </svg>
      ) : (
        <svg width="24" height="32" viewBox="0 0 24 32">
          <line x1="12" y1="4" x2="12" y2="26" stroke="#cbd5e1" strokeWidth="1.5" />
          <path d="M6 20l6 8 6-8" stroke="#cbd5e1" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      )}
      {label && (
        <span style={{
          fontFamily: FONT, fontSize: 10, color: "#9ca3af",
          marginTop: 2,
        }}>
          {label}
        </span>
      )}
    </div>
  );
}

export default function WidgetFullSlide() {
  const external = NODES[0];
  const widget = NODES[1];
  const servicedesk = NODES[2];
  const chatbot = NODES[3];
  const toggle = NODES[4];

  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#f9fafb",
      display: "flex", flexDirection: "column",
      fontFamily: FONT,
      overflow: "hidden",
    }}>
      {/* ── Header ── */}
      <div style={{
        height: 64, flexShrink: 0,
        background: "#fff",
        borderBottom: "1.5px solid #e5e7eb",
        display: "flex", alignItems: "center",
        padding: "0 40px", gap: 20,
      }}>
        <span style={{ fontWeight: 700, fontSize: 20, color: "#111" }}>Menu Structure</span>
        <div style={{ width: 1, height: 24, background: "#d9d9d9" }} />
        <span style={{ fontWeight: 700, fontSize: 20, color: "#6b7280" }}>위젯 전체 구조도</span>
      </div>

      {/* ── Main content ── */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        padding: "32px 48px",
        gap: 0,
        justifyContent: "center",
      }}>
        {/* Top row label */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 12,
        }}>
          <div style={{ width: 3, height: 20, background: "#2563eb", borderRadius: 2 }} />
          <span style={{ fontFamily: FONT, fontSize: 12, color: "#6b7280", fontWeight: 600 }}>
            시스템 아키텍처 흐름도
          </span>
        </div>

        {/* Main flow row */}
        <div style={{
          display: "flex",
          alignItems: "stretch",
          gap: 0,
          marginBottom: 20,
        }}>
          {/* Left col: 외부 + 서비스데스크 stacked */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
            <ArchNode node={external} />
            <ArchNode node={servicedesk} />
          </div>

          <Arrow direction="right" label="요청/응답" />

          {/* Center: DANURI 위젯 */}
          <div style={{ flex: 1.2, display: "flex" }}>
            <ArchNode node={widget} />
          </div>

          <Arrow direction="right" label="렌더링" />

          {/* Right col: 챗봇 창 + 토글 버튼 stacked */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
            <ArchNode node={chatbot} />
            <ArchNode node={toggle} />
          </div>
        </div>

        {/* Bottom legend / note */}
        <div style={{
          background: "#fff",
          border: "1.5px solid #e5e7eb",
          borderRadius: 10,
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}>
          <span style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600, letterSpacing: "0.06em" }}>
            LEGEND
          </span>
          <div style={{ width: 1, height: 16, background: "#e5e7eb" }} />
          {[
            { border: "2px dashed #111", label: "호스트 환경", bg: "#fff" },
            { border: "1.5px solid #e5e7eb", label: "UI 컴포넌트", bg: "#fff" },
            { border: "1.5px solid #1e293b", bg: "#0f172a", label: "위젯 코어 (다크)" },
          ].map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 20, height: 14, borderRadius: 4,
                border: l.border, background: l.bg,
              }} />
              <span style={{ fontSize: 11, color: "#6b7280" }}>{l.label}</span>
            </div>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="32" height="12" viewBox="0 0 32 12">
              <line x1="2" y1="6" x2="26" y2="6" stroke="#cbd5e1" strokeWidth="1.5" />
              <path d="M20 2l8 4-8 4" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
            </svg>
            <span style={{ fontSize: 11, color: "#9ca3af" }}>데이터 흐름</span>
          </div>
        </div>
      </div>
    </div>
  );
}
