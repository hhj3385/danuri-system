import ProcessOverviewSlide from "./ProcessOverviewSlide";
import ProcessListSlide from "./ProcessListSlide";
import DanuriFullProcessSlide from "./DanuriFullProcessSlide";
import Process_G1_Slide from "./Process_G1_Slide";
import Process_G1_L3_11_Slide from "./Process_G1_L3_11_Slide";
import Process_G1_L3_12_Slide from "./Process_G1_L3_12_Slide";
import Process_G2_L3_21_Slide from "./Process_G2_L3_21_Slide";
import Process_G2_L3_22_Slide from "./Process_G2_L3_22_Slide";
import Process_G2_L3_23_Slide from "./Process_G2_L3_23_Slide";
import Process_G3A_Slide from "./Process_G3A_Slide";
import Process_G3A_L3_31_Slide from "./Process_G3A_L3_31_Slide";
import Process_G3A_L3_32_Slide from "./Process_G3A_L3_32_Slide";
import Process_G3B_L3_33_Slide from "./Process_G3B_L3_33_Slide";
import Process_G3B_L3_34_Slide from "./Process_G3B_L3_34_Slide";
import Process_G3B_L3_35_Slide from "./Process_G3B_L3_35_Slide";
import Process_G3B_Slide from "./Process_G3B_Slide";
import Process_G3_L3_Slide from "./Process_G3_L3_Slide";
import Process_G4A_Slide from "./Process_G4A_Slide";
import Process_G4A_L3_41_Slide from "./Process_G4A_L3_41_Slide";
import Process_G4B_Slide from "./Process_G4B_Slide";
import Process_G4B_L3_43_Slide from "./Process_G4B_L3_43_Slide";
import Process_G4B_L3_44_Slide from "./Process_G4B_L3_44_Slide";
import Process_G4B_L3_45_Slide from "./Process_G4B_L3_45_Slide";
import Process_G4_L3_Slide from "./Process_G4_L3_Slide";
import React, { useState } from "react";
import { exportProcessPdf, PdfProgress } from "./processPdfExport";
import { FileDown, GitBranch, ChevronLeft, ChevronRight } from "lucide-react";

// All slides are custom components — no Figma sidebar to clip.
const FIGMA_SIDEBAR_W = 326;

// ── 슬라이드 컴포넌트 공통 Props ─────────────────────────────────────────────
// L3 슬라이드에 주입되는 내비게이션 콜백 (L2 슬라이드는 onDrillDown 추가 가능)
export interface SlideComponentProps {
  /** L3 → L2 복귀 콜백 (ProcessViewer에서 주입, L3 슬라이드만 사용) */
  onBack?: () => void;
  /** L2 → L3 드릴다운 콜백 (l2Num: "3.3" 등을 인자로 전달) */
  onDrillDown?: (l2Num: string) => void;
}

// ── 새 목차 기반 슬라이드 목록 ────────────────────────────────────────────────
// Component는 React.ComponentType<any> — onBack/onDrillDown을 추가로 수신할 수 있음
export const PROCESS_SLIDES: Array<{
  group: string;
  title: string;
  sub: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: React.ComponentType<any>;
  /** L3 슬라이드의 소속 L2 번호 (예: "3.3"). 이 값이 있으면 드릴다운 타깃으로 분류됨. */
  parentSlide?: string;
}> = [
  // ── 0. 프로세스 정의서 ────────────────────────────────────────────────────
  { group: "0", title: "0.1. 프로세스 정의서 개요", sub: "정의서 개요",  Component: ProcessOverviewSlide },
  { group: "0", title: "0.2. 프로세스 목차",         sub: "프로세스 목차", Component: ProcessListSlide },
  { group: "0", title: "0.3. 프로세스 전체 구조도",  sub: "L1 전체 구조", Component: DanuriFullProcessSlide },
  // ── 1. 사용자 관리 ────────────────────────────────────────────────────────
  { group: "1", title: "1. 사용자 관리 프로세스",       sub: "1.1~1.2",      Component: Process_G1_Slide },
  { group: "1", title: "1.1. 가입 및 로그인 상세",      sub: "L3 플로우",    Component: Process_G1_L3_11_Slide, parentSlide: "1.1" },
  { group: "1", title: "1.2. 권한 및 승인 관리 상세",   sub: "L3 플로우",    Component: Process_G1_L3_12_Slide, parentSlide: "1.2" },
  // ── 2. 프로젝트 관리 ──────────────────────────────────────────────────────
  { group: "2", title: "2.1. 프로젝트 초기 설정 상세",  sub: "L3 플로우",    Component: Process_G2_L3_21_Slide },
  { group: "2", title: "2.2. 프로젝트 환경 설정 상세",  sub: "L3 플로우",    Component: Process_G2_L3_22_Slide },
  { group: "2", title: "2.3. 권한 및 멤버 관리 상세",   sub: "L3 플로우",    Component: Process_G2_L3_23_Slide },
  // ── 3. 인시던트/요청(SR) 관리 ────────────────────────────────────────────
  { group: "3", title: "3A. 대시보드 조회 · SR 등록",      sub: "3.1~3.2",   Component: Process_G3A_Slide },
  { group: "3", title: "3.1. 대시보드 및 요청 조회 상세",   sub: "L3 플로우",  Component: Process_G3A_L3_31_Slide, parentSlide: "3.1" },
  { group: "3", title: "3.2. SR 등록 상세",                sub: "L3 플로우",  Component: Process_G3A_L3_32_Slide, parentSlide: "3.2" },
  { group: "3", title: "3B. 티켓 분류 · 배정 · 처리 종료", sub: "3.3~3.5",   Component: Process_G3B_Slide },
  { group: "3", title: "3.3. 티켓 분류 상세",              sub: "L3 플로우",  Component: Process_G3B_L3_33_Slide, parentSlide: "3.3" },
  { group: "3", title: "3-L3. AI 2-Layer 분류 상세",      sub: "3.3.1 상세", Component: Process_G3_L3_Slide,     parentSlide: "3.3.1" },
  { group: "3", title: "3.4. 담당자 배정 상세",            sub: "L3 플로우",  Component: Process_G3B_L3_34_Slide, parentSlide: "3.4" },
  { group: "3", title: "3.5. 티켓 처리 및 종료 상세",      sub: "L3 플로우",  Component: Process_G3B_L3_35_Slide, parentSlide: "3.5" },
  // ── 4. 변경 관리 ──────────────────────────────────────────────────────────
  { group: "4", title: "4A. 변경 계획 수립 · 승인",         sub: "4.1~4.2",  Component: Process_G4A_Slide },
  { group: "4", title: "4.1. 변경 계획 수립 상세",          sub: "L3 플로우", Component: Process_G4A_L3_41_Slide, parentSlide: "4.1" },
  { group: "4", title: "4-L3. CAB/ECAB 승인 상세",         sub: "4.2 상세",  Component: Process_G4_L3_Slide,     parentSlide: "4.2" },
  { group: "4", title: "4B. 변경 작업 · 테스트 · 배포 종료", sub: "4.3~4.5", Component: Process_G4B_Slide },
  { group: "4", title: "4.3. 변경 작업 수행 상세",          sub: "L3 플로우", Component: Process_G4B_L3_43_Slide, parentSlide: "4.3" },
  { group: "4", title: "4.4. 테스트 및 검증 상세",          sub: "L3 플로우", Component: Process_G4B_L3_44_Slide, parentSlide: "4.4" },
  { group: "4", title: "4.5. 배포 및 변경 종료 상세",       sub: "L3 플로우", Component: Process_G4B_L3_45_Slide, parentSlide: "4.5" },
];

// ── 그룹 메타 (사이드바 섹션 헤더 표시용) ──────────────────────────────────────
const GROUP_META: Record<string, { label: string; color: string }> = {
  "0": { label: "프로세스 정의서",           color: "#6b7280" },
  "1": { label: "사용자 관리",               color: "#7c3aed" },
  "2": { label: "프로젝트 관리",             color: "#1d4ed8" },
  "3": { label: "인시던트/요청(SR) 관리",    color: "#0f766e" },
  "4": { label: "변경 관리",                 color: "#b45309" },
};

export const PROCESS_TOTAL = PROCESS_SLIDES.length;

// ── Sidebar ──────────────────────────────────────────────────────

interface SidebarProps {
  slideIndex: number;
  onChangeSlide: (idx: number) => void;
  onExit: () => void;
}

export function ProcessSidebar({ slideIndex, onChangeSlide, onExit }: SidebarProps) {
  const [pdfProgress, setPdfProgress] = useState<PdfProgress | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const isExporting = pdfProgress !== null;

  const handleDownloadPdf = async () => {
    if (isExporting) return;
    try {
      await exportProcessPdf((p) => setPdfProgress(p));
    } catch (err) {
      console.error("PDF 내보내기 오류:", err);
    } finally {
      setPdfProgress(null);
    }
  };

  return (
    <div
      style={{
        width: collapsed ? 44 : 240,
        height: "100%",
        background: "linear-gradient(160deg, #1a0533 0%, #3b1a6b 100%)",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        padding: collapsed ? "16px 6px 16px" : "28px 14px 20px",
        position: "relative",
        overflow: "hidden",
        transition: "width 0.25s cubic-bezier(0.4,0,0.2,1), padding 0.25s ease",
      }}
    >
      {/* Decorative rings */}
      {!collapsed && (
        <>
          <div style={{
            position: "absolute", right: -70, bottom: 100,
            width: 220, height: 220, borderRadius: "50%",
            border: "40px solid rgba(255,255,255,0.04)", pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", right: -30, bottom: 140,
            width: 120, height: 120, borderRadius: "50%",
            border: "24px solid rgba(255,255,255,0.03)", pointerEvents: "none",
          }} />
        </>
      )}

      {/* Toggle button — always visible */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? "사이드바 열기" : "사이드바 닫기"}
        style={{
          position: "absolute",
          top: 12,
          right: collapsed ? "50%" : 10,
          transform: collapsed ? "translateX(50%)" : "none",
          width: 26,
          height: 26,
          borderRadius: 7,
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.15)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "rgba(255,255,255,0.7)",
          zIndex: 10,
          flexShrink: 0,
          transition: "background 0.15s, right 0.25s, transform 0.25s",
          padding: 0,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,58,237,0.5)";
          (e.currentTarget as HTMLButtonElement).style.color = "#fff";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.1)";
          (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.7)";
        }}
      >
        {collapsed
          ? <ChevronRight size={14} strokeWidth={2.5} />
          : <ChevronLeft size={14} strokeWidth={2.5} />
        }
      </button>

      {/* ── COLLAPSED VIEW ── */}
      {collapsed && (
        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          marginTop: 42,
          overflowY: "auto",
        }}>
          {PROCESS_SLIDES.map((slide, i) => {
            const active = i === slideIndex;
            return (
              <button
                key={i}
                onClick={() => onChangeSlide(i)}
                title={slide.title}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 7,
                  background: active ? "rgba(124,58,237,0.5)" : "rgba(255,255,255,0.06)",
                  border: active ? "1px solid rgba(167,139,250,0.5)" : "1px solid rgba(255,255,255,0.1)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.15s",
                  padding: 0,
                }}
                onMouseEnter={(e) => {
                  if (!active) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)";
                }}
                onMouseLeave={(e) => {
                  if (!active) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
                }}
              >
                <span style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: active ? "#c4b5fd" : "rgba(255,255,255,0.4)",
                  fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}

          {/* Collapsed bottom actions */}
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 6, paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.1)", width: "100%", alignItems: "center" }}>
            <button
              onClick={handleDownloadPdf}
              disabled={isExporting}
              title="PDF 다운로드"
              style={{
                width: 30, height: 30, borderRadius: 7,
                background: "rgba(124,58,237,0.18)",
                border: "1px solid rgba(167,139,250,0.35)",
                cursor: isExporting ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#c4b5fd", transition: "all 0.15s", padding: 0,
              }}
              onMouseEnter={(e) => {
                if (!isExporting) (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,58,237,0.4)";
              }}
              onMouseLeave={(e) => {
                if (!isExporting) (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,58,237,0.18)";
              }}
            >
              <FileDown size={13} strokeWidth={2} />
            </button>
            <button
              onClick={onExit}
              title="목차로 돌아가기"
              style={{
                width: 30, height: 30, borderRadius: 7,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "rgba(255,255,255,0.6)", transition: "all 0.15s",
                fontSize: 13, padding: 0,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.14)";
                (e.currentTarget as HTMLButtonElement).style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.6)";
              }}
            >
              ↩
            </button>
          </div>
        </div>
      )}

      {/* ── EXPANDED VIEW ── */}
      {!collapsed && (
        <>
          {/* Header */}
          <div style={{ marginBottom: 16, marginTop: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 9,
                background: "rgba(124,58,237,0.7)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <GitBranch size={16} color="#c4b5fd" strokeWidth={2} />
              </div>
              <div>
                <p style={{
                  fontSize: 9, fontWeight: 700,
                  color: "rgba(255,255,255,0.38)",
                  letterSpacing: "0.15em",
                  fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                }}>
                  02
                </p>
                <p style={{
                  fontSize: 12, fontWeight: 700, color: "#fff",
                  fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                  lineHeight: 1.2,
                }}>
                  프로세스 정의서
                </p>
              </div>
            </div>
            <div style={{ height: 1, background: "rgba(255,255,255,0.1)" }} />
          </div>

          {/* Slide list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1, overflowY: "auto" }}>
            {PROCESS_SLIDES.map((slide, i) => {
              const active = i === slideIndex;
              return (
                <button
                  key={i}
                  onClick={() => onChangeSlide(i)}
                  style={{
                    background: active ? "rgba(124,58,237,0.35)" : "rgba(255,255,255,0.04)",
                    border: active
                      ? "1px solid rgba(167,139,250,0.4)"
                      : "1px solid rgba(255,255,255,0.07)",
                    borderRadius: 9,
                    padding: "8px 10px",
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
                      background: "#a78bfa", borderRadius: "0 2px 2px 0",
                    }} />
                  )}
                  <p style={{
                    fontSize: 8, fontWeight: 700,
                    color: active ? "#c4b5fd" : "rgba(255,255,255,0.28)",
                    letterSpacing: "0.12em",
                    fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                    marginBottom: 2,
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p style={{
                    fontSize: 11, fontWeight: active ? 700 : 500,
                    color: active ? "#fff" : "rgba(255,255,255,0.58)",
                    fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                    lineHeight: 1.3,
                  }}>
                    {slide.title}
                  </p>
                  {slide.sub && (
                    <p style={{
                      fontSize: 9.5,
                      fontWeight: 400,
                      color: active ? "rgba(196,181,253,0.85)" : "rgba(255,255,255,0.35)",
                      fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                      marginTop: 2,
                      lineHeight: 1.2,
                    }}>
                      {slide.sub}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Back to TOC + PDF Download */}
          <div style={{ marginTop: 12 }}>
            <div style={{ height: 1, background: "rgba(255,255,255,0.1)", marginBottom: 10 }} />

            {/* PDF Download Button */}
            <button
              onClick={handleDownloadPdf}
              disabled={isExporting}
              style={{
                width: "100%",
                background: isExporting
                  ? "rgba(124,58,237,0.25)"
                  : "rgba(124,58,237,0.18)",
                border: "1px solid rgba(167,139,250,0.35)",
                borderRadius: 9,
                padding: "9px 12px",
                cursor: isExporting ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: isExporting ? "rgba(167,139,250,0.6)" : "#c4b5fd",
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                transition: "all 0.18s",
                marginBottom: 8,
                flexDirection: "column" as const,
              }}
              onMouseEnter={(e) => {
                if (!isExporting) {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,58,237,0.35)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                }
              }}
              onMouseLeave={(e) => {
                if (!isExporting) {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,58,237,0.18)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#c4b5fd";
                }
              }}
            >
              {isExporting ? (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
                    <svg
                      width="14" height="14" viewBox="0 0 14 14" fill="none"
                      style={{ animation: "spin 1s linear infinite", flexShrink: 0 }}
                    >
                      <circle cx="7" cy="7" r="5.5" stroke="rgba(167,139,250,0.3)" strokeWidth="2" />
                      <path d="M7 1.5A5.5 5.5 0 0 1 12.5 7" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span>PDF 생성 중...</span>
                  </div>
                  {pdfProgress && (
                    <>
                      <div style={{
                        width: "100%",
                        height: 3,
                        background: "rgba(255,255,255,0.1)",
                        borderRadius: 2,
                        overflow: "hidden",
                        marginTop: 6,
                      }}>
                        <div style={{
                          height: "100%",
                          width: `${(pdfProgress.current / pdfProgress.total) * 100}%`,
                          background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
                          borderRadius: 2,
                          transition: "width 0.3s ease",
                        }} />
                      </div>
                      <span style={{ fontSize: 10, color: "rgba(167,139,250,0.7)", marginTop: 3, alignSelf: "flex-start" }}>
                        {pdfProgress.current}/{pdfProgress.total} — {pdfProgress.label}
                      </span>
                    </>
                  )}
                </>
              ) : (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FileDown size={14} />
                  <span>PDF 다운로드</span>
                </div>
              )}
            </button>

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
        </>
      )}
    </div>
  );
}

// ── Hotspot map ─────────────────────────────────────────────────
// Each entry: Figma-canvas absolute coords (px), target slideIndex
// Figma canvas: 2353×1508. Sidebar clipped: 326px.
// CSS position in ProcessViewer outer div (2353×1508):
//   left_css = figmaLeft - 326,  top_css = figmaTop
const PROC_CANVAS_W = 2353;
const PROC_CANVAS_H = 1508;

interface Hotspot {
  figmaLeft: number;
  figmaTop: number;
  width: number;   // Figma px
  height: number;  // Figma px
  targetIdx: number;
  label: string;
}

const SLIDE_HOTSPOTS: Record<number, Hotspot[]> = {};

// ── Viewer ───────────────────────────────────────────────────────

export function ProcessViewer({
  slideIndex,
  onNavigate,
}: {
  slideIndex: number;
  onNavigate?: (idx: number) => void;
}) {
  const slide = PROCESS_SLIDES[Math.min(slideIndex, PROCESS_TOTAL - 1)];
  if (!slide) return null;
  const { Component } = slide;

  // ── 드릴다운: L2 노드 클릭 → L3 슬라이드 이동 ──────────────────
  const handleDrillDown = onNavigate
    ? (l2Num: string) => {
        const l3Idx = PROCESS_SLIDES.findIndex((s) => s.parentSlide === l2Num);
        if (l3Idx !== -1) onNavigate(l3Idx);
      }
    : undefined;

  // ── 뒤로가기: L3 → 소속 L2 복귀 (같은 그룹의 앞 슬라이드) ─────
  const handleBack = onNavigate && slide.parentSlide
    ? () => {
        // 현재 슬라이드보다 앞에 있는 같은 그룹 non-L3 슬라이드를 찾음
        let parentIdx = -1;
        for (let i = slideIndex - 1; i >= 0; i--) {
          if (!PROCESS_SLIDES[i].parentSlide && PROCESS_SLIDES[i].group === slide.group) {
            parentIdx = i;
            break;
          }
        }
        onNavigate(parentIdx !== -1 ? parentIdx : Math.max(0, slideIndex - 1));
      }
    : undefined;

  // 모든 슬라이드가 커스텀 컴포넌트이므로 사이드바 클리핑 없음
  const clipLeft = 0;

  const hotspots: Hotspot[] = SLIDE_HOTSPOTS[slideIndex] ?? [];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: "white",
      }}
    >
      {/* Figma slide (shifted left to clip sidebar) */}
      <div
        style={{
          position: "absolute",
          left: -clipLeft,
          top: 0,
          width: `calc(100% + ${clipLeft}px)`,
          height: "100%",
        }}
      >
        <Component onBack={handleBack} onDrillDown={handleDrillDown} />
      </div>

      {/* Transparent clickable hotspots over green-bordered process elements */}
      {onNavigate && hotspots.map((hs, i) => {
        // Convert Figma coords to % of ProcessViewer outer div (PROC_CANVAS_W × PROC_CANVAS_H)
        const leftPct  = (hs.figmaLeft - FIGMA_SIDEBAR_W) / PROC_CANVAS_W * 100;
        const topPct   = hs.figmaTop / PROC_CANVAS_H * 100;
        const widthPct = hs.width    / PROC_CANVAS_W * 100;
        const heightPct= hs.height   / PROC_CANVAS_H * 100;

        const targetTitle = PROCESS_SLIDES[hs.targetIdx]?.title ?? hs.label;
        return (
          <HotspotButton
            key={i}
            leftPct={leftPct}
            topPct={topPct}
            widthPct={widthPct}
            heightPct={heightPct}
            label={hs.label}
            targetTitle={targetTitle}
            onClick={() => onNavigate(hs.targetIdx)}
          />
        );
      })}
    </div>
  );
}

// ── Hotspot button ────────────────────────────────────────────────

interface HotspotButtonProps {
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  label: string;
  targetTitle: string;
  onClick: () => void;
}

function HotspotButton({
  leftPct, topPct, widthPct, heightPct, label, targetTitle, onClick,
}: HotspotButtonProps) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={`${label} — ${targetTitle} 슬라이드로 이동`}
      style={{
        position: "absolute",
        left:   `${leftPct}%`,
        top:    `${topPct}%`,
        width:  `${widthPct}%`,
        height: `${heightPct}%`,
        borderRadius: 75,
        cursor: "pointer",
        zIndex: 20,
        background: hovered ? "rgba(39,174,96,0.18)" : "transparent",
        border: hovered ? "2px solid rgba(39,174,96,0.7)" : "2px solid transparent",
        boxShadow: hovered ? "0 0 0 4px rgba(39,174,96,0.12)" : "none",
        transition: "background 0.15s ease, border 0.15s ease, box-shadow 0.15s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "all",
      }}
    >
      {hovered && (
        <span style={{
          fontSize: 11,
          fontWeight: 700,
          color: "#166534",
          fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
          background: "rgba(240,253,244,0.95)",
          padding: "2px 8px",
          borderRadius: 20,
          pointerEvents: "none",
          whiteSpace: "nowrap",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
        }}>
          → {label}
        </span>
      )}
    </div>
  );
}