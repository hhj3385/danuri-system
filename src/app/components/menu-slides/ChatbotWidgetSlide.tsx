import imgChatbot from "figma:asset/e8ac5aa9d08610041f190eeef65258f3aefaab54.png";

const FONT = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";

export default function ChatbotWidgetSlide() {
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
        <span style={{ fontWeight: 700, fontSize: 20, color: "#6b7280" }}>챗봇 위젯 구조도</span>
      </div>

      {/* ── Main content ── */}
      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 40px",
      }}>
        <div style={{
          background: "#fff",
          border: "1.5px solid #e5e7eb",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          maxWidth: "100%",
          maxHeight: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <img
            src={imgChatbot}
            alt="챗봇 위젯 구조도"
            style={{
              maxWidth: "100%",
              maxHeight: "calc(100vh - 180px)",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>
      </div>
    </div>
  );
}
