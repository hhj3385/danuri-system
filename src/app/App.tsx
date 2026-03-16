import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, LayoutList } from "lucide-react";
import { CoverSlide } from "./components/CoverSlide";
import { ChangeHistorySlide } from "./components/ChangeHistorySlide";
import { TOCSlide } from "./components/TOCSlide";
import {
  PresentationViewer,
  PRES_SLIDE_INFO,
  PRES_TOTAL,
} from "./components/PresentationViewer";
import {
  MenuStructureViewer,
  MenuStructureSidebar,
  MENU_SLIDES,
  MENU_TOTAL,
} from "./components/MenuStructureViewer";
import {
  ProcessViewer,
  ProcessSidebar,
  PROCESS_SLIDES,
  PROCESS_TOTAL,
} from "./components/ProcessViewer";

// ── Canvas constants ──────────────────────────────────────────
const MAIN_W = 1440;
const MAIN_H = 900;
const PRES_W = 1920;
const PRES_H = 1080;
const MENU_W = 1920;
const MENU_H = 1080;
// Process slides: Figma content area is 2353px wide (header: left-[326px] w-[2353px])
// and 1508px tall (sidebar: h-[1508px])
const PROC_W = 2353;
const PROC_H = 1508;
const MENU_SIDEBAR_W = 220;
const PROC_SIDEBAR_W = 240;
const NAV_H = 52;

const MAIN_LABELS = ["표지", "변경이력", "목차"];
const MAIN_TOTAL = 3;

type AppMode = "main" | "presentation" | "menuStructure" | "process";

export default function App() {
  const [mode, setMode] = useState<AppMode>("main");
  const [mainSlide, setMainSlide] = useState(2); // 최초 화면: 목차(index 2)
  const [presSlide, setPresSlide] = useState(0);
  const [menuSlide, setMenuSlide] = useState(0);
  const [procSlide, setProcSlide] = useState(0);
  const [scale, setScale] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [spaceHeld, setSpaceHeld] = useState(false);
  const [direction, setDirection] = useState(1);

  // Refs for wheel/pan handlers (avoid stale closure)
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isPanningRef = useRef(false);
  const panStartRef = useRef({ mx: 0, my: 0, px: 0, py: 0 });
  const wheelHandlerRef = useRef<(e: WheelEvent) => void>();
  const scaleRef = useRef(scale);
  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);
  useEffect(() => { scaleRef.current = scale; }, [scale]);
  useEffect(() => { zoomRef.current = zoom; }, [zoom]);
  useEffect(() => { panRef.current = pan; }, [pan]);

  const updateScale = useCallback(
    (currentMode?: AppMode) => {
      const m = currentMode ?? mode;
      const sidebarW =
        m === "menuStructure" ? MENU_SIDEBAR_W :
        m === "process" ? PROC_SIDEBAR_W : 0;
      const availW = window.innerWidth - sidebarW;
      const availH = window.innerHeight - NAV_H;
      const cw = m === "main" ? MAIN_W : m === "process" ? PROC_W : MENU_W;
      const ch = m === "main" ? MAIN_H : m === "process" ? PROC_H : MENU_H;
      setScale(Math.min(availW / cw, availH / ch));
    },
    [mode]
  );

  useEffect(() => {
    updateScale();
    const handler = () => updateScale();
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [updateScale]);

  // ── Zoom (Ctrl+wheel) ─────────────────────────────────────────
  wheelHandlerRef.current = (e: WheelEvent) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const curZoom = zoomRef.current;
    const curPan = panRef.current;
    const curScale = scaleRef.current;
    const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
    const newZoom = Math.min(4, Math.max(0.25, curZoom * factor));
    const rect = wrapperRef.current!.getBoundingClientRect();
    const S = curScale * curZoom;
    const S2 = curScale * newZoom;
    const lx = (e.clientX - rect.left - curPan.x) / S;
    const ly = (e.clientY - rect.top - curPan.y) / S;
    setPan({ x: curPan.x + lx * (S - S2), y: curPan.y + ly * (S - S2) });
    setZoom(newZoom);
  };

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => wheelHandlerRef.current?.(e);
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, []);

  // ── Pan (Space+drag or middle-button drag) ────────────────────
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!isPanningRef.current) return;
      const { mx, my, px, py } = panStartRef.current;
      setPan({ x: px + e.clientX - mx, y: py + e.clientY - my });
    };
    const onUp = () => { isPanningRef.current = false; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  // ── Space key ─────────────────────────────────────────────────
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && !(e.target as HTMLElement).closest("input,textarea,select")) {
        e.preventDefault();
        setSpaceHeld(true);
      }
      if (e.ctrlKey && e.key === "0") { e.preventDefault(); setZoom(1); setPan({ x: 0, y: 0 }); }
    };
    const onUp = (e: KeyboardEvent) => { if (e.code === "Space") setSpaceHeld(false); };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => { window.removeEventListener("keydown", onDown); window.removeEventListener("keyup", onUp); };
  }, []);

  // ── Navigation helpers ────────────────────────────────────────
  const resetView = useCallback(() => { setZoom(1); setPan({ x: 0, y: 0 }); }, []);

  const enterPresentation = useCallback(() => {
    setMode("presentation");
    setPresSlide(0);
    setDirection(1);
    updateScale("presentation");
    resetView();
  }, [updateScale, resetView]);

  const enterMenuStructure = useCallback(() => {
    setMode("menuStructure");
    setMenuSlide(0);
    setDirection(1);
    updateScale("menuStructure");
    resetView();
  }, [updateScale, resetView]);

  const enterProcess = useCallback(() => {
    setMode("process");
    setProcSlide(0);
    setDirection(1);
    updateScale("process");
    resetView();
  }, [updateScale, resetView]);

  const exitToTOC = useCallback(() => {
    setMode("main");
    setMainSlide(2);
    setDirection(-1);
    updateScale("main");
    resetView();
  }, [updateScale, resetView]);

  const goMainNext = useCallback(() => { setDirection(1); setMainSlide((p) => Math.min(p + 1, MAIN_TOTAL - 1)); }, []);
  const goMainPrev = useCallback(() => { setDirection(-1); setMainSlide((p) => Math.max(p - 1, 0)); }, []);
  const goMainTo = useCallback((idx: number) => { setDirection(idx > mainSlide ? 1 : -1); setMainSlide(idx); }, [mainSlide]);

  const goPresNext = useCallback(() => { setDirection(1); setPresSlide((p) => Math.min(p + 1, PRES_TOTAL - 1)); }, []);
  const goPresPrev = useCallback(() => { setDirection(-1); setPresSlide((p) => Math.max(p - 1, 0)); }, []);
  const goPresTo = useCallback((idx: number) => { setDirection(idx > presSlide ? 1 : -1); setPresSlide(idx); }, [presSlide]);

  const goMenuNext = useCallback(() => { setDirection(1); setMenuSlide((p) => Math.min(p + 1, MENU_TOTAL - 1)); }, []);
  const goMenuPrev = useCallback(() => { setDirection(-1); setMenuSlide((p) => Math.max(p - 1, 0)); }, []);
  const goMenuTo = useCallback((idx: number) => { setDirection(idx > menuSlide ? 1 : -1); setMenuSlide(idx); }, [menuSlide]);

  const goProcNext = useCallback(() => { setDirection(1); setProcSlide((p) => Math.min(p + 1, PROCESS_TOTAL - 1)); }, []);
  const goProcPrev = useCallback(() => { setDirection(-1); setProcSlide((p) => Math.max(p - 1, 0)); }, []);
  const goProcTo = useCallback((idx: number) => { setDirection(idx > procSlide ? 1 : -1); setProcSlide(idx); }, [procSlide]);

  // ── Keyboard ──────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT") return;
      if (e.key === "Escape") { if (mode !== "main") exitToTOC(); return; }
      const prev = e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp";
      if (mode === "main") { prev ? goMainPrev() : goMainNext(); }
      else if (mode === "presentation") { prev ? goPresPrev() : goPresNext(); }
      else if (mode === "menuStructure") { prev ? goMenuPrev() : goMenuNext(); }
      else {
        // process 모드: 위아래 화살표만 사이드바(슬라이드) 이동
        // 좌우 화살표는 Process11Slide 내부에서 L3 탭 이동에 사용 (capture 단계에서 소비됨)
        if (e.key === "ArrowUp" || e.key === "PageUp") goProcPrev();
        else if (e.key === "ArrowDown" || e.key === "PageDown") goProcNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, goMainNext, goMainPrev, goPresNext, goPresPrev, goMenuNext, goMenuPrev, goProcNext, goProcPrev, exitToTOC]);

  const handleSlideClick = (e: React.MouseEvent) => {
    if (isPanningRef.current || zoom !== 1) return;
    const t = e.target as HTMLElement;
    if (t.closest("button") || t.closest("input") || t.closest("[data-no-advance]")) return;
    if (mode === "main") goMainNext();
    else if (mode === "presentation") goPresNext();
    else if (mode === "menuStructure") goMenuNext();
    else goProcNext();
  };

  const handleWrapperMouseDown = (e: React.MouseEvent) => {
    if (e.button === 1 || spaceHeld) {
      isPanningRef.current = true;
      panStartRef.current = { mx: e.clientX, my: e.clientY, px: pan.x, py: pan.y };
      e.preventDefault();
    }
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 50 : -50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -50 : 50, opacity: 0 }),
  };

  const sidebarW = mode === "menuStructure" ? MENU_SIDEBAR_W : mode === "process" ? PROC_SIDEBAR_W : 0;
  const cw = mode === "main" ? MAIN_W : mode === "process" ? PROC_W : MENU_W;
  const ch = mode === "main" ? MAIN_H : mode === "process" ? PROC_H : MENU_H;
  // Visual (post-scale) canvas dimensions
  const vcw = cw * scale;
  const vch = ch * scale;
  const currentPresInfo = mode === "presentation" ? PRES_SLIDE_INFO[presSlide] : null;
  const currentMenuInfo = mode === "menuStructure" ? MENU_SLIDES[menuSlide] : null;
  const currentProcInfo = mode === "process" ? PROCESS_SLIDES[procSlide] : null;
  const motionKey =
    mode === "main" ? `main-${mainSlide}` :
    mode === "presentation" ? `pres-${presSlide}` :
    mode === "menuStructure" ? `menu-${menuSlide}` :
    `proc-${procSlide}`;

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#0d1117", overflow: "hidden", userSelect: "none", position: "relative" }}>

      {/* ── Fixed sidebar (left) ── */}
      {sidebarW > 0 && (
        <div style={{ position: "fixed", left: 0, top: 0, width: sidebarW, height: `calc(100vh - ${NAV_H}px)`, zIndex: 50, overflow: "hidden" }}>
          {mode === "menuStructure" && (
            <MenuStructureSidebar slideIndex={menuSlide} onChangeSlide={goMenuTo} onExit={exitToTOC} />
          )}
          {mode === "process" && (
            <ProcessSidebar slideIndex={procSlide} onChangeSlide={goProcTo} onExit={exitToTOC} />
          )}
        </div>
      )}

      {/* ── Canvas area — fills viewport to the right of the sidebar ── */}
      <div style={{ position: "absolute", left: sidebarW, right: 0, top: 0, bottom: NAV_H, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>

        {/*
          Outer wrapper occupies the VISUAL (scaled) size for correct centering.
          Inner div is the full logical canvas; base scale + zoom + pan via transform.
        */}
        <div
          ref={wrapperRef}
          style={{
            width: vcw,
            height: vch,
            position: "relative",
            flexShrink: 0,
            cursor: spaceHeld ? "grab" : zoom !== 1 ? "move" : "pointer",
            overflow: "visible",
          }}
          onClick={handleSlideClick}
          onMouseDown={handleWrapperMouseDown}
        >
          <div
            style={{
              width: cw,
              height: ch,
              transform: `translate(${pan.x}px,${pan.y}px) scale(${scale * zoom})`,
              transformOrigin: "top left",
              position: "absolute",
              top: 0,
              left: 0,
              borderRadius: 6,
              overflow: "hidden",
              boxShadow: "0 28px 80px rgba(0,0,0,0.65)",
            }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div key={motionKey} custom={direction} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }} style={{ width: "100%", height: "100%", position: "absolute" }}>
                {mode === "main" && mainSlide === 0 && <CoverSlide />}
                {mode === "main" && mainSlide === 1 && <ChangeHistorySlide />}
                {mode === "main" && mainSlide === 2 && (
                  <TOCSlide
                    onEnterPresentation={enterPresentation}
                    onEnterMenuStructure={enterMenuStructure}
                    onEnterProcess={enterProcess}
                  />
                )}
                {mode === "presentation" && <PresentationViewer slideIndex={presSlide} />}
                {mode === "menuStructure" && <MenuStructureViewer slideIndex={menuSlide} />}
                {mode === "process" && <ProcessViewer slideIndex={procSlide} onNavigate={goProcTo} />}
              </motion.div>
            </AnimatePresence>

            {/* Slide badge */}
            <div style={{ position: "absolute", bottom: 14, right: 18, fontSize: 10, color: "rgba(0,0,0,0.18)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif", fontWeight: 500, pointerEvents: "none" }}>
              {mode === "main" ? `${mainSlide + 1} / ${MAIN_TOTAL}` :
               mode === "presentation" ? `${presSlide + 1} / ${PRES_TOTAL}` :
               mode === "menuStructure" ? `${menuSlide + 1} / ${MENU_TOTAL}` :
               `${procSlide + 1} / ${PROCESS_TOTAL}`}
            </div>
          </div>
        </div>

      </div>{/* end canvas area */}

      {/* ── Bottom Navigation Bar ── */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, height: NAV_H, background: "rgba(8,8,18,0.95)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
        {/* Zoom indicator — shown when zoomed */}
        {zoom !== 1 && (
          <ZoomBadge zoom={zoom} onReset={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} />
        )}

        {/* MAIN mode */}
        {mode === "main" && (
          <>
            <NavBtn onClick={goMainPrev} disabled={mainSlide === 0}><ChevronLeft size={18} /></NavBtn>
            <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "0 12px" }}>
              {MAIN_LABELS.map((label, i) => (
                <button key={i} onClick={(e) => { e.stopPropagation(); goMainTo(i); }} style={{ background: "transparent", border: "none", cursor: "pointer", padding: "4px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ width: i === mainSlide ? 28 : 8, height: 6, borderRadius: 3, background: i === mainSlide ? "#226bef" : "rgba(255,255,255,0.26)", transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)" }} />
                  <span style={{ fontSize: 10, color: i === mainSlide ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.3)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif", fontWeight: i === mainSlide ? 600 : 400, transition: "color 0.2s" }}>{label}</span>
                </button>
              ))}
            </div>
            <NavBtn onClick={goMainNext} disabled={mainSlide === MAIN_TOTAL - 1}><ChevronRight size={18} /></NavBtn>
            <div style={{ position: "absolute", right: 20, fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif" }}>← → 이동 &nbsp;·&nbsp; Ctrl+휠 줌 &nbsp;·&nbsp; Space+드래그 패닝</div>
          </>
        )}

        {/* PRESENTATION mode */}
        {mode === "presentation" && (
          <>
            <ExitBtn onClick={exitToTOC} label="목차로" />
            <NavBtn onClick={goPresPrev} disabled={presSlide === 0}><ChevronLeft size={16} /></NavBtn>
            <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "0 8px" }}>
              {PRES_SLIDE_INFO.map((s, i) => (
                <button key={i} onClick={(e) => { e.stopPropagation(); goPresTo(i); }} title={s.subtitle} style={{ background: "transparent", border: "none", cursor: "pointer", padding: "4px 3px" }}>
                  <div style={{ width: i === presSlide ? 22 : 5, height: 5, borderRadius: 3, background: i === presSlide ? "#60a5fa" : "rgba(255,255,255,0.22)", transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)" }} />
                </button>
              ))}
            </div>
            <NavBtn onClick={goPresNext} disabled={presSlide === PRES_TOTAL - 1}><ChevronRight size={16} /></NavBtn>
            <Divider />
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.36)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif", fontWeight: 600, letterSpacing: "0.06em" }}>발표 자료 {presSlide + 1} / {PRES_TOTAL}</span>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.85)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif", fontWeight: 600 }}>{currentPresInfo?.subtitle}</span>
            </div>
            <div style={{ position: "absolute", right: 20, fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif" }}>ESC · 목차 복귀</div>
          </>
        )}

        {/* MENU STRUCTURE mode */}
        {mode === "menuStructure" && (
          <>
            <ExitBtn onClick={exitToTOC} label="목차로" />
            <NavBtn onClick={goMenuPrev} disabled={menuSlide === 0}><ChevronLeft size={16} /></NavBtn>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "0 10px" }}>
              {MENU_SLIDES.map((s, i) => (
                <button key={i} onClick={(e) => { e.stopPropagation(); goMenuTo(i); }} title={s.title} style={{ background: "transparent", border: "none", cursor: "pointer", padding: "4px 4px" }}>
                  <div style={{ width: i === menuSlide ? 26 : 8, height: 6, borderRadius: 3, background: i === menuSlide ? "#2563eb" : "rgba(255,255,255,0.22)", transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)" }} />
                </button>
              ))}
            </div>
            <NavBtn onClick={goMenuNext} disabled={menuSlide === MENU_TOTAL - 1}><ChevronRight size={16} /></NavBtn>
            <Divider />
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.36)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif", fontWeight: 600, letterSpacing: "0.06em" }}>01 메뉴 구조도 &nbsp;{menuSlide + 1} / {MENU_TOTAL}</span>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.85)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif", fontWeight: 600 }}>{currentMenuInfo?.title}</span>
            </div>
            <div style={{ position: "absolute", right: 20, fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif" }}>ESC · 목차 복귀</div>
          </>
        )}

        {/* PROCESS mode */}
        {mode === "process" && (
          <>
            <ExitBtn onClick={exitToTOC} label="목차로" />
            <NavBtn onClick={goProcPrev} disabled={procSlide === 0}><ChevronLeft size={16} /></NavBtn>
            <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "0 10px" }}>
              {PROCESS_SLIDES.map((s, i) => (
                <button key={i} onClick={(e) => { e.stopPropagation(); goProcTo(i); }} title={s.title} style={{ background: "transparent", border: "none", cursor: "pointer", padding: "4px 3px" }}>
                  <div style={{ width: i === procSlide ? 24 : 6, height: 6, borderRadius: 3, background: i === procSlide ? "#7c3aed" : "rgba(255,255,255,0.22)", transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)" }} />
                </button>
              ))}
            </div>
            <NavBtn onClick={goProcNext} disabled={procSlide === PROCESS_TOTAL - 1}><ChevronRight size={16} /></NavBtn>
            <Divider />
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.36)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif", fontWeight: 600, letterSpacing: "0.06em" }}>02 프로세스 정의서 &nbsp;{procSlide + 1} / {PROCESS_TOTAL}</span>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.85)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif", fontWeight: 600 }}>{currentProcInfo?.title}</span>
            </div>
            <div style={{ position: "absolute", right: 20, fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "'Pretendard Variable', Pretendard, sans-serif" }}>ESC · 목차 복귀</div>
          </>
        )}
      </div>
    </div>
  );
}

// ── Shared nav sub-components ─────────────────────────────────

function NavBtn({ onClick, disabled, children }: { onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onClick(); }} disabled={disabled} style={{ background: "transparent", border: "none", cursor: disabled ? "not-allowed" : "pointer", color: disabled ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.65)", padding: "8px 10px", display: "flex", alignItems: "center", transition: "color 0.18s" }}
      onMouseEnter={(e) => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = disabled ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.65)"; }}>
      {children}
    </button>
  );
}

function ExitBtn({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onClick(); }} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.13)", borderRadius: 8, cursor: "pointer", color: "rgba(255,255,255,0.75)", padding: "6px 14px", display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, fontFamily: "'Pretendard Variable', Pretendard, sans-serif", marginRight: 8, transition: "all 0.18s" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.13)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.75)"; }}>
      <LayoutList size={13} />{label}
    </button>
  );
}

function Divider() {
  return <div style={{ width: 1, height: 24, background: "rgba(255,255,255,0.1)", margin: "0 12px" }} />;
}

function ZoomBadge({ zoom, onReset }: { zoom: number; onReset: () => void }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onReset(); }}
      title="Ctrl+0 으로 초기화"
      style={{ position: "absolute", left: 20, background: "rgba(96,165,250,0.15)", border: "1px solid rgba(96,165,250,0.35)", borderRadius: 8, cursor: "pointer", color: "#93c5fd", padding: "4px 10px", display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 600, fontFamily: "'Pretendard Variable', Pretendard, sans-serif", transition: "all 0.18s" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(96,165,250,0.28)"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(96,165,250,0.15)"; }}
    >
      {Math.round(zoom * 100)}% &nbsp;✕ 초기화
    </button>
  );
}