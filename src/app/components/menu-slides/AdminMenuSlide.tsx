const FONT = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";

interface MenuItem {
  label: string;
  isNew?: boolean;
  sub: string[];
}

const ROW1: MenuItem[] = [
  { label: "대시보드", sub: [] },
  { label: "SR 관리", sub: ["SR 목록/상세", "담당자 배정", "해결 처리"] },
  { label: "사이트 관리", sub: ["사이트 목록", "API 키 관리", "설정 관리"] },
  { label: "SLA 관리", isNew: true, sub: ["정책 관리", "사이트별 설정", "준수율 모니터링", "SLA 리포트"] },
  { label: "지식베이스", isNew: true, sub: ["항목 관리", "카테고리", "검색 키워드", "조회 통계"] },
];

const ROW2: MenuItem[] = [
  { label: "파일 관리", isNew: true, sub: ["SR 첨부파일", "지식베이스 파일", "공통 라이브러리", "버전 관리"] },
  { label: "메일 관리", sub: ["템플릿 관리", "발송 이력", "발송 통계"] },
  { label: "통계/리포트", isNew: true, sub: ["SR 처리 통계", "담당자 성과", "사이트별 통계", "기간별 리포트"] },
  { label: "마이페이지", isNew: true, sub: ["프로필/비밀번호", "알림 설정", "활동 내역", "개인 설정"] },
  { label: "시스템 설정", isNew: true, sub: ["기본 설정", "권한 관리", "사용자 관리", "감사 로그"] },
];

const MENU_ICONS: Record<string, string> = {
  "대시보드": "⊞",
  "SR 관리": "◈",
  "사이트 관리": "⊕",
  "SLA 관리": "◎",
  "지식베이스": "◉",
  "파일 관리": "◧",
  "메일 관리": "◫",
  "통계/리포트": "◈",
  "마이페이지": "◎",
  "시스템 설정": "◉",
};

function MenuCard({ item }: { item: MenuItem }) {
  const hasSub = item.sub.length > 0;
  return (
    <div style={{
      flex: 1,
      background: "#fff",
      border: "1.5px solid #e5e7eb",
      borderRadius: 12,
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    }}>
      {/* Card header */}
      <div style={{
        padding: "14px 16px 12px",
        borderBottom: hasSub ? "1.5px solid #f3f4f6" : "none",
        display: "flex",
        alignItems: "center",
        gap: 8,
        flexShrink: 0,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: "#f1f5ff",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#2563eb", fontSize: 14, flexShrink: 0,
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="1" width="6" height="6" rx="1.5" fill="#2563eb" />
            <rect x="9" y="1" width="6" height="6" rx="1.5" fill="#93c5fd" />
            <rect x="1" y="9" width="6" height="6" rx="1.5" fill="#93c5fd" />
            <rect x="9" y="9" width="6" height="6" rx="1.5" fill="#dbeafe" />
          </svg>
        </div>
        <span style={{
          fontFamily: FONT, fontWeight: 700, fontSize: 15,
          color: "#111827", flex: 1,
        }}>
          {item.label}
        </span>
        {item.isNew && (
          <span style={{
            background: "#2563eb", color: "#fff",
            fontSize: 9, fontWeight: 900,
            padding: "2px 6px", borderRadius: 4,
            letterSpacing: "0.08em", flexShrink: 0,
            fontFamily: FONT,
          }}>
            NEW
          </span>
        )}
      </div>

      {/* Sub items */}
      {hasSub && (
        <div style={{ padding: "10px 16px 12px", flex: 1 }}>
          {item.sub.map((s, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "3px 0",
            }}>
              <div style={{
                width: 4, height: 4, borderRadius: "50%",
                background: i === 0 ? "#2563eb" : "#9ca3af",
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: FONT, fontSize: 12,
                color: i === 0 ? "#374151" : "#6b7280",
                fontWeight: i === 0 ? 500 : 400,
              }}>
                {s}
              </span>
            </div>
          ))}
        </div>
      )}

      {!hasSub && (
        <div style={{
          flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
          padding: "12px 16px",
        }}>
          <span style={{
            fontFamily: FONT, fontSize: 11, color: "#d1d5db",
            fontStyle: "italic",
          }}>
            전체 개요 대시보드
          </span>
        </div>
      )}
    </div>
  );
}

function CardRow({ items, rowIdx }: { items: MenuItem[]; rowIdx: number }) {
  return (
    <div style={{
      display: "flex",
      gap: 12,
      width: "100%",
    }}>
      {items.map((item, i) => (
        <MenuCard key={i} item={item} />
      ))}
    </div>
  );
}

// SVG tree connector between root and rows
function TreeConnector({ cols }: { cols: number }) {
  const cardW = (1840 - 12 * (cols - 1)) / cols; // approx
  const totalW = 1840;
  const halfW = totalW / 2;

  return (
    <svg width="100%" height="32" style={{ display: "block", overflow: "visible" }}>
      {/* vertical down from root */}
      <line x1="50%" y1="0" x2="50%" y2="16" stroke="#d1d5db" strokeWidth="1.5" />
      {/* horizontal bar */}
      <line x1="10%" y1="16" x2="90%" y2="16" stroke="#d1d5db" strokeWidth="1.5" />
      {/* verticals down to each card */}
      {Array.from({ length: cols }).map((_, i) => {
        const pct = (10 + (80 / (cols - 1)) * i).toFixed(2) + "%";
        return (
          <line key={i} x1={pct} y1="16" x2={pct} y2="32"
            stroke="#d1d5db" strokeWidth="1.5" />
        );
      })}
    </svg>
  );
}

export default function AdminMenuSlide() {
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
        <span style={{ fontWeight: 700, fontSize: 20, color: "#6b7280" }}>관리자 메뉴 구조도</span>
      </div>

      {/* ── Main content ── */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "24px 40px",
        gap: 0,
      }}>
        {/* Root node */}
        <div style={{
          background: "#0f172a",
          color: "#fff",
          borderRadius: 10,
          padding: "12px 40px",
          display: "flex", alignItems: "center", gap: 12,
          flexShrink: 0,
          boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="2" y="2" width="7" height="7" rx="1.5" fill="#60a5fa" />
            <rect x="11" y="2" width="7" height="7" rx="1.5" fill="#3b82f6" />
            <rect x="2" y="11" width="7" height="7" rx="1.5" fill="#93c5fd" />
            <rect x="11" y="11" width="7" height="7" rx="1.5" fill="#2563eb" />
          </svg>
          <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "0.02em" }}>
            DANURI 관리자 시스템
          </span>
        </div>

        {/* Connector row 1 */}
        <div style={{ width: "100%", flexShrink: 0 }}>
          <TreeConnector cols={5} />
        </div>

        {/* Row 1 cards */}
        <div style={{ display: "flex", gap: 12, width: "100%", flexShrink: 0, flex: "0 0 auto" }}>
          {ROW1.map((item, i) => <MenuCard key={i} item={item} />)}
        </div>

        {/* Middle connector (from row1 center to row2 center) */}
        <div style={{ width: "100%", flexShrink: 0, height: 24, position: "relative" }}>
          <svg width="100%" height="24" style={{ display: "block", overflow: "visible" }}>
            {/* vertical from center of row1 */}
            <line x1="50%" y1="0" x2="50%" y2="12" stroke="#d1d5db" strokeWidth="1.5" />
            <line x1="10%" y1="12" x2="90%" y2="12" stroke="#d1d5db" strokeWidth="1.5" />
            {[10, 30, 50, 70, 90].map((p, i) => (
              <line key={i} x1={`${p}%`} y1="12" x2={`${p}%`} y2="24"
                stroke="#d1d5db" strokeWidth="1.5" />
            ))}
          </svg>
        </div>

        {/* Row 2 cards */}
        <div style={{ display: "flex", gap: 12, width: "100%", flexShrink: 0, flex: "0 0 auto" }}>
          {ROW2.map((item, i) => <MenuCard key={i} item={item} />)}
        </div>
      </div>

      {/* ── Legend ── */}
      <div style={{
        height: 36, flexShrink: 0,
        display: "flex", alignItems: "center",
        justifyContent: "flex-end",
        padding: "0 40px", gap: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{
            background: "#2563eb", color: "#fff",
            fontSize: 9, fontWeight: 900, padding: "1px 5px",
            borderRadius: 3, letterSpacing: "0.06em",
          }}>NEW</span>
          <span style={{ fontSize: 11, color: "#6b7280" }}>신규 기능</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#2563eb" }} />
          <span style={{ fontSize: 11, color: "#6b7280" }}>주요 기능</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#9ca3af" }} />
          <span style={{ fontSize: 11, color: "#6b7280" }}>하위 기능</span>
        </div>
      </div>
    </div>
  );
}
