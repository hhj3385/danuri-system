import { Network } from "lucide-react";
import AdminMenuSlide from "./menu-slides/AdminMenuSlide";
import WidgetFullSlide from "./menu-slides/WidgetFullSlide";
import ChatbotWidgetSlide from "./menu-slides/ChatbotWidgetSlide";

export const MENU_SLIDES = [
  {
    title: "위젯 전체 구조도",
    sub: "Widget Full Structure",
    Component: WidgetFullSlide,
  },
  {
    title: "관리자 메뉴 구조도",
    sub: "Admin Menu Structure",
    Component: AdminMenuSlide,
  },
  {
    title: "챗봇 위젯 구조도",
    sub: "Chatbot Widget Structure",
    Component: ChatbotWidgetSlide,
  },
];

export const MENU_TOTAL = MENU_SLIDES.length;

interface SidebarProps {
  slideIndex: number;
  onChangeSlide: (idx: number) => void;
  onExit: () => void;
}

export function MenuStructureSidebar({ slideIndex, onChangeSlide, onExit }: SidebarProps) {
  return (
    <div
      style={{
        width: 220,
        height: "100%",
        background: "linear-gradient(160deg, #0f172a 0%, #1e3a5f 100%)",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        padding: "28px 16px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative rings */}
      <div style={{
        position: "absolute", right: -60, bottom: 120,
        width: 200, height: 200, borderRadius: "50%",
        border: "36px solid rgba(255,255,255,0.04)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", right: -20, bottom: 160,
        width: 110, height: 110, borderRadius: "50%",
        border: "22px solid rgba(255,255,255,0.03)", pointerEvents: "none",
      }} />

      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 9,
            background: "rgba(37,99,235,0.7)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Network size={16} color="#93c5fd" strokeWidth={2} />
          </div>
          <div>
            <p style={{
              fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.4)",
              letterSpacing: "0.15em",
              fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
            }}>
              01
            </p>
            <p style={{
              fontSize: 13, fontWeight: 700, color: "#fff",
              fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
            }}>
              메뉴 구조도
            </p>
          </div>
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,0.1)" }} />
      </div>

      {/* Slide list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
        {MENU_SLIDES.map((slide, i) => {
          const active = i === slideIndex;
          return (
            <button
              key={i}
              onClick={() => onChangeSlide(i)}
              style={{
                background: active ? "rgba(37,99,235,0.35)" : "rgba(255,255,255,0.04)",
                border: active
                  ? "1px solid rgba(96,165,250,0.4)"
                  : "1px solid rgba(255,255,255,0.07)",
                borderRadius: 10,
                padding: "10px 12px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.18s ease",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                if (!active)
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(255,255,255,0.08)";
              }}
              onMouseLeave={(e) => {
                if (!active)
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(255,255,255,0.04)";
              }}
            >
              {active && (
                <div style={{
                  position: "absolute", left: 0, top: "50%",
                  transform: "translateY(-50%)",
                  width: 3, height: "60%",
                  background: "#60a5fa", borderRadius: "0 2px 2px 0",
                }} />
              )}
              <p style={{
                fontSize: 8, fontWeight: 700,
                color: active ? "#93c5fd" : "rgba(255,255,255,0.3)",
                letterSpacing: "0.12em",
                fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                marginBottom: 3,
              }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <p style={{
                fontSize: 12, fontWeight: active ? 700 : 500,
                color: active ? "#fff" : "rgba(255,255,255,0.6)",
                fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                lineHeight: 1.35,
              }}>
                {slide.title}
              </p>
              <p style={{
                fontSize: 9,
                color: active ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.25)",
                fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                marginTop: 2,
              }}>
                {slide.sub}
              </p>
            </button>
          );
        })}
      </div>

      {/* Back to TOC */}
      <div style={{ marginTop: 16 }}>
        <div style={{ height: 1, background: "rgba(255,255,255,0.1)", marginBottom: 12 }} />
        <button
          onClick={onExit}
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 9,
            padding: "9px 12px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "rgba(255,255,255,0.6)",
            fontSize: 12,
            fontWeight: 600,
            fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
            transition: "all 0.18s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)";
            (e.currentTarget as HTMLButtonElement).style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
            (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.6)";
          }}
        >
          <span style={{ fontSize: 14 }}>↩</span>
          목차로 돌아가기
        </button>
      </div>
    </div>
  );
}

export function MenuStructureViewer({ slideIndex }: { slideIndex: number }) {
  const slide = MENU_SLIDES[Math.min(slideIndex, MENU_TOTAL - 1)];
  if (!slide) return null;
  const { Component } = slide;
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Component />
    </div>
  );
}
