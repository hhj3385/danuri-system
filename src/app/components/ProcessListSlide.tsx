// ProcessListSlide.tsx
// Canvas: 2353 × 1508 px — 표 형태 목차, 첨부 양식 스타일

import React from "react";

const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";
const FM = "'Monaco', 'Menlo', 'Consolas', monospace";

const PROCESS_GROUPS = [
  {
    id: "0",
    title: "프로세스 정의서",
    color: "#6b7280",
    items: [
      { num: "0.1", label: "프로세스 정의서 개요", note: "" },
      { num: "0.2", label: "프로세스 목차",         note: "" },
      { num: "0.3", label: "프로세스 전체 구조도",  note: "" },
    ],
  },
  {
    id: "1",
    title: "사용자 관리",
    color: "#7c3aed",
    items: [
      { num: "1.1", label: "가입 및 로그인",    note: "" },
      { num: "1.2", label: "권한 및 승인 관리", note: "" },
    ],
  },
  {
    id: "2",
    title: "프로젝트 관리",
    color: "#1d4ed8",
    items: [
      { num: "2.1", label: "프로젝트 초기 설정", note: "" },
      { num: "2.2", label: "프로젝트 환경 설정", note: "" },
      { num: "2.3", label: "권한 및 멤버 관리",  note: "" },
    ],
  },
  {
    id: "3",
    title: "인시던트/요청(SR) 관리",
    color: "#0f766e",
    items: [
      { num: "3.1", label: "대시보드 및 요청 조회", note: "" },
      { num: "3.2", label: "서비스 요청(SR) 등록",  note: "" },
      { num: "3.3", label: "티켓 접수 및 분류",     note: "" },
      { num: "3.4", label: "담당자 배정",           note: "" },
      { num: "3.5", label: "티켓 처리 및 해결",     note: "" },
      { num: "3.6", label: "평가 및 종료",          note: "" },
    ],
  },
  {
    id: "4",
    title: "변경 관리",
    color: "#b45309",
    items: [
      { num: "4.1", label: "변경 계획 수립",       note: "" },
      { num: "4.2", label: "변경 승인 (CAB/ECAB)", note: "" },
      { num: "4.3", label: "변경 작업 수행",       note: "" },
      { num: "4.4", label: "테스트 및 검증",       note: "" },
      { num: "4.5", label: "배포 및 변경 종료",    note: "" },
    ],
  },
];

const TOTAL = PROCESS_GROUPS.reduce((s, g) => s + g.items.length, 0);

// Cell base styles
const cellBase: React.CSSProperties = {
  border: "1px solid #d1d5db",
  fontFamily: FP,
  verticalAlign: "middle",
  padding: "0 28px",
};

export default function ProcessListSlide() {
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#fff",
      fontFamily: FP,
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>

      {/* ── Slide header bar ── */}
      <div style={{
        height: 88, background: "#fff", borderBottom: "1.5px solid #e5e7eb",
        display: "flex", alignItems: "center", padding: "0 52px", gap: 20, flexShrink: 0,
      }}>
        <span style={{ fontFamily: FP, fontSize: 24, fontWeight: 700, color: "#111827" }}>Menu Structure</span>
        <div style={{ width: 1, height: 25, background: "#d9d9d9" }} />
        <span style={{ fontFamily: FP, fontSize: 24, fontWeight: 700, color: "#5e5e5e" }}>프로세스 목록</span>
        <div style={{ marginLeft: "auto" }}>
          <div style={{
            background: "#1f2937", color: "#fff", fontFamily: FP, fontSize: 15, fontWeight: 700,
            letterSpacing: "2px", textTransform: "uppercase", padding: "6px 20px", borderRadius: 4,
          }}>
            SYSTEM PROCESS
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        padding: "52px 80px 48px",
        overflow: "hidden",
      }}>

        {/* Document title (top right) */}
        <div style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          marginBottom: 36,
          flexShrink: 0,
        }}>
          <span style={{
            fontFamily: FP, fontSize: 18, color: "#6b7280", letterSpacing: "-0.2px",
          }}>
            DANURI 상세 기획서&nbsp;&nbsp;<span style={{ color: "#d1d5db" }}>|</span>&nbsp;&nbsp;
            <span style={{ fontWeight: 700, color: "#374151" }}>프로세스 정의서</span>
          </span>
        </div>

        {/* Page title */}
        <div style={{
          textAlign: "center",
          marginBottom: 48,
          flexShrink: 0,
        }}>
          <p style={{
            fontFamily: FP, fontSize: 46, fontWeight: 800, color: "#111827",
            letterSpacing: "-2px", lineHeight: 1,
          }}>
            목 차
          </p>
        </div>

        {/* Table */}
        <div style={{ flex: 1, overflow: "hidden" }}>
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            tableLayout: "fixed",
          }}>
            {/* Column widths */}
            <colgroup>
              <col style={{ width: "18%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "55%" }} />
              <col style={{ width: "15%" }} />
            </colgroup>

            {/* Header */}
            <thead>
              <tr style={{ height: 52 }}>
                {["구분", "번호", "프로세스 명칭", "비고"].map((h, i) => (
                  <th key={i} style={{
                    ...cellBase,
                    background: "#f1f5f9",
                    fontFamily: FP,
                    fontSize: 20,
                    fontWeight: 700,
                    color: "#374151",
                    textAlign: "center",
                    letterSpacing: "0.02em",
                    borderTop: "2px solid #374151",
                    borderBottom: "2px solid #374151",
                    borderLeft: i === 0 ? "2px solid #374151" : "1px solid #d1d5db",
                    borderRight: i === 3 ? "2px solid #374151" : "1px solid #d1d5db",
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {PROCESS_GROUPS.map((group, gi) =>
                group.items.map((item, ii) => {
                  const isFirstItem = ii === 0;
                  const isLastGroup = gi === PROCESS_GROUPS.length - 1;
                  const isLastItem = ii === group.items.length - 1;
                  const rowColor = gi % 2 === 0 ? "#fff" : "#fafafa";
                  const rowH = 54;
                  const bottomBorder = isLastGroup && isLastItem
                    ? "2px solid #374151"
                    : "1px solid #d1d5db";

                  return (
                    <tr key={`${gi}-${ii}`} style={{ height: rowH, background: rowColor }}>
                      {/* 구분 — rowSpan for first item only */}
                      {isFirstItem && (
                        <td
                          rowSpan={group.items.length}
                          style={{
                            ...cellBase,
                            textAlign: "center",
                            fontFamily: FP,
                            fontSize: 19,
                            fontWeight: 700,
                            color: group.color,
                            background: rowColor,
                            borderLeft: `4px solid ${group.color}`,
                            borderRight: "1px solid #d1d5db",
                            lineHeight: 1.45,
                            borderBottom: isLastGroup
                              ? "2px solid #374151"
                              : "1px solid #d1d5db",
                          }}
                        >
                          <span style={{
                            display: "inline-block",
                            background: `${group.color}12`,
                            borderRadius: 8,
                            padding: "6px 16px",
                          }}>
                            <span style={{ fontFamily: FM, fontSize: 22, fontWeight: 800 }}>
                              {group.id}.
                            </span>
                            <br />
                            <span style={{ fontSize: 17, fontWeight: 600, color: "#374151" }}>
                              {group.title}
                            </span>
                          </span>
                        </td>
                      )}

                      {/* 번호 */}
                      <td style={{
                        ...cellBase,
                        textAlign: "center",
                        fontFamily: FM,
                        fontSize: 19,
                        fontWeight: 700,
                        color: group.color,
                        borderLeft: "1px solid #d1d5db",
                        borderRight: "1px solid #d1d5db",
                        borderBottom: bottomBorder,
                      }}>
                        {item.num}
                      </td>

                      {/* 명칭 */}
                      <td style={{
                        ...cellBase,
                        fontFamily: FP,
                        fontSize: 22,
                        fontWeight: 500,
                        color: "#111827",
                        letterSpacing: "-0.3px",
                        borderLeft: "1px solid #d1d5db",
                        borderRight: "1px solid #d1d5db",
                        borderBottom: bottomBorder,
                      }}>
                        {item.label}
                      </td>

                      {/* 비고 */}
                      <td style={{
                        ...cellBase,
                        textAlign: "center",
                        fontFamily: FP,
                        fontSize: 17,
                        color: "#9ca3af",
                        borderLeft: "1px solid #d1d5db",
                        borderRight: "2px solid #374151",
                        borderBottom: bottomBorder,
                      }}>
                        {item.note || "—"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom info */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 36,
          flexShrink: 0,
          borderTop: "1px solid #e5e7eb",
          paddingTop: 20,
        }}>
          <span style={{ fontFamily: FP, fontSize: 16, color: "#9ca3af" }}>
            DANURI 프로세스 정의서
          </span>
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <span style={{ fontFamily: FP, fontSize: 16, color: "#6b7280" }}>
              총 <strong style={{ color: "#111827" }}>5</strong>개 그룹
            </span>
            <div style={{ width: 1, height: 14, background: "#d1d5db" }} />
            <span style={{ fontFamily: FP, fontSize: 16, color: "#6b7280" }}>
              총 <strong style={{ color: "#226bef" }}>{TOTAL}</strong>개 프로세스
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}