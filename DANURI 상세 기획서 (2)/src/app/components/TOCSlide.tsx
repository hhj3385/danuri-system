import {
  Monitor,
  Network,
  GitBranch,
  PanelLeft,
  Server,
  Database,
  ListChecks,
  ShieldCheck,
  BookOpen,
  ChevronRight,
} from "lucide-react";

interface MenuItem {
  num: string;
  label: string;
  desc: string;
  Icon: React.ElementType;
  color: string;
  iconBg: string;
}

const menuItems: MenuItem[] = [
  {
    num: "01",
    label: "메뉴 구조도",
    desc: "Menu Structure",
    Icon: Network,
    color: "#2563eb",
    iconBg: "#dbeafe",
  },
  {
    num: "02",
    label: "프로세스 정의서",
    desc: "Process Definition",
    Icon: GitBranch,
    color: "#7c3aed",
    iconBg: "#ede9fe",
  },
  {
    num: "03",
    label: "화면정의서",
    desc: "Screen Definition",
    Icon: PanelLeft,
    color: "#0891b2",
    iconBg: "#cffafe",
  },
  {
    num: "04",
    label: "시스템 정의서",
    desc: "System Definition",
    Icon: Server,
    color: "#059669",
    iconBg: "#d1fae5",
  },
  {
    num: "05",
    label: "DB 정의서",
    desc: "Database Definition",
    Icon: Database,
    color: "#dc2626",
    iconBg: "#fee2e2",
  },
  {
    num: "06",
    label: "기능 명세서",
    desc: "Function Specification",
    Icon: ListChecks,
    color: "#d97706",
    iconBg: "#fef3c7",
  },
  {
    num: "07",
    label: "운영 정책",
    desc: "Operation Policy",
    Icon: ShieldCheck,
    color: "#4f46e5",
    iconBg: "#e0e7ff",
  },
  {
    num: "08",
    label: "이용 정책",
    desc: "Usage Policy",
    Icon: BookOpen,
    color: "#0f766e",
    iconBg: "#ccfbf1",
  },
];

export function TOCSlide({
  onEnterPresentation,
  onEnterMenuStructure,
  onEnterProcess,
}: {
  onEnterPresentation?: () => void;
  onEnterMenuStructure?: () => void;
  onEnterProcess?: () => void;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
        background: "#f0f4ff",
      }}
    >
      {/* ── Left Sidebar ── */}
      <div
        style={{
          width: 290,
          height: "100%",
          background: "linear-gradient(155deg, #0b1d4f 0%, #0f2d80 55%, #1a4ab8 100%)",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          padding: "52px 36px 44px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative rings */}
        <div
          style={{
            position: "absolute",
            right: -90,
            top: 180,
            width: 300,
            height: 300,
            borderRadius: "50%",
            border: "48px solid rgba(255,255,255,0.05)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -50,
            top: 250,
            width: 190,
            height: 190,
            borderRadius: "50%",
            border: "32px solid rgba(255,255,255,0.04)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -70,
            bottom: 80,
            width: 230,
            height: 230,
            borderRadius: "50%",
            border: "38px solid rgba(255,255,255,0.04)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -20,
            bottom: 130,
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: "22px solid rgba(255,255,255,0.03)",
            pointerEvents: "none",
          }}
        />

        {/* Brand */}
        <div>
          <p
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
          >
            DANURI
          </p>
          <p
            style={{
              fontSize: 12,
              fontWeight: 400,
              color: "rgba(255,255,255,0.45)",
              marginTop: 6,
              letterSpacing: "0.15em",
            }}
          >
            다누리
          </p>
        </div>

        {/* Blue accent bar */}
        <div
          style={{
            width: 36,
            height: 3,
            background: "linear-gradient(90deg, #60a5fa, #3b82f6)",
            borderRadius: 2,
            marginTop: 22,
          }}
        />

        {/* Description */}
        <div style={{ marginTop: 22 }}>
          <p
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.7,
            }}
          >
            데이터누리<br />
            요청 업무 관리<br />
            표준 툴(ITSM)
          </p>
          <p
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: "#fff",
              marginTop: 16,
              lineHeight: 1.2,
            }}
          >
            상세 기획서
          </p>
        </div>

        {/* Bottom meta */}
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              height: 1,
              background: "rgba(255,255,255,0.12)",
              marginBottom: 8,
            }}
          />
          {[
            { k: "DATE", v: "2025.09.29" },
            { k: "WRITER", v: "허호재" },
            { k: "VERSION", v: "1.0" },
          ].map(({ k, v }) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.35)",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  width: 52,
                }}
              >
                {k}
              </span>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Content ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "44px 44px 36px 40px",
          gap: 16,
        }}
      >
        {/* Section label */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#2563eb",
              letterSpacing: "0.18em",
            }}
          >
            CONTENTS
          </span>
          <div style={{ flex: 1, height: 1, background: "#dde6f8" }} />
          <span style={{ fontSize: 11, color: "#94a3b8" }}>
            총 {menuItems.length + 1}개 문서
          </span>
        </div>

        {/* Featured card — 발표 자료 */}
        <div
          style={{
            background: "linear-gradient(135deg, #0b1d4f 0%, #1d4ed8 100%)",
            borderRadius: 16,
            height: 86,
            display: "flex",
            alignItems: "center",
            padding: "0 28px",
            cursor: "pointer",
            position: "relative",
            overflow: "hidden",
            flexShrink: 0,
            boxShadow: "0 8px 24px rgba(29,78,216,0.3)",
          }}
          onClick={(e) => {
            e.stopPropagation();
            onEnterPresentation?.();
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLDivElement).style.filter = "brightness(1.08)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLDivElement).style.filter = "brightness(1)";
          }}
        >
          {/* Decorative glow */}
          <div
            style={{
              position: "absolute",
              right: -30,
              top: -30,
              width: 130,
              height: 130,
              borderRadius: "50%",
              background: "rgba(96,165,250,0.15)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 12,
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 20,
              flexShrink: 0,
            }}
          >
            <Monitor size={22} color="#fff" strokeWidth={1.8} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", fontWeight: 600, letterSpacing: "0.12em" }}>
              FEATURED
            </p>
            <p style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginTop: 2 }}>
              발표 자료
            </p>
          </div>
          <ChevronRight size={22} color="rgba(255,255,255,0.5)" strokeWidth={2} />
        </div>

        {/* Menu items grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "repeat(4, 1fr)",
            gap: 10,
            flex: 1,
          }}
        >
          {menuItems.map((item) => (
            <MenuCard
              key={item.num}
              item={item}
              onClick={
                item.num === "01"
                  ? (e) => {
                      e.stopPropagation();
                      onEnterMenuStructure?.();
                    }
                  : item.num === "02"
                  ? (e) => {
                      e.stopPropagation();
                      onEnterProcess?.();
                    }
                  : undefined
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MenuCard({
  item,
  onClick,
}: {
  item: MenuItem;
  onClick?: (e: React.MouseEvent) => void;
}) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1.5px solid #e8eef8",
        borderRadius: 14,
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        cursor: onClick ? "pointer" : "default",
        transition: "all 0.18s ease",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      }}
      onClick={onClick}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = item.color;
        el.style.boxShadow = `0 4px 16px ${item.color}22`;
        el.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "#e8eef8";
        el.style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)";
        el.style.transform = "translateY(0)";
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: item.iconBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginRight: 14,
          flexShrink: 0,
        }}
      >
        <item.Icon size={18} color={item.color} strokeWidth={2} />
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: item.color,
            letterSpacing: "0.08em",
          }}
        >
          {item.num}
        </p>
        <p
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "#111827",
            marginTop: 1,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {item.label}
        </p>
        <p
          style={{
            fontSize: 10,
            color: "#94a3b8",
            marginTop: 1,
            fontWeight: 400,
          }}
        >
          {item.desc}
        </p>
      </div>

      <ChevronRight size={16} color="#cbd5e1" strokeWidth={2} />
    </div>
  );
}