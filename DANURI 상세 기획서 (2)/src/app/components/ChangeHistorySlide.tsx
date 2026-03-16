import { useState } from "react";
import { Plus, X, Trash2 } from "lucide-react";

interface SubVersion {
  id: string;
  version: string;
  description: string;
}

interface HistoryEntry {
  id: string;
  version: number;
  date: string;
  writer: string;
  subVersions: SubVersion[];
}

const initialEntries: HistoryEntry[] = [
  {
    id: "entry-1",
    version: 1,
    date: "2025.09.29",
    writer: "허호재",
    subVersions: [
      {
        id: "sv-1-1",
        version: "1.1",
        description: "Task flow / 메뉴구조도 / 핵심기능명세서",
      },
      { id: "sv-1-2", version: "1.2", description: "" },
    ],
  },
];

interface FormSubVersion {
  id: string;
  version: string;
  description: string;
}

interface FormState {
  date: string;
  writer: string;
  subVersions: FormSubVersion[];
}

export function ChangeHistorySlide() {
  const [entries, setEntries] = useState<HistoryEntry[]>(initialEntries);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<FormState>({
    date: "",
    writer: "",
    subVersions: [{ id: "new-sv-1", version: "", description: "" }],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const nextVersion =
    entries.length > 0 ? Math.max(...entries.map((e) => e.version)) + 1 : 1;

  const openModal = () => {
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, "0");
    const d = String(today.getDate()).padStart(2, "0");
    setForm({
      date: `${y}.${m}.${d}`,
      writer: "",
      subVersions: [
        {
          id: `new-sv-${Date.now()}`,
          version: `${nextVersion}.1`,
          description: "",
        },
      ],
    });
    setErrors({});
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  const addSubVersion = () => {
    const subCount = form.subVersions.length + 1;
    setForm((prev) => ({
      ...prev,
      subVersions: [
        ...prev.subVersions,
        {
          id: `new-sv-${Date.now()}`,
          version: `${nextVersion}.${subCount}`,
          description: "",
        },
      ],
    }));
  };

  const removeSubVersion = (id: string) => {
    if (form.subVersions.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      subVersions: prev.subVersions.filter((sv) => sv.id !== id),
    }));
  };

  const updateSubVersion = (
    id: string,
    field: "version" | "description",
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      subVersions: prev.subVersions.map((sv) =>
        sv.id === id ? { ...sv, [field]: value } : sv
      ),
    }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.date.trim()) newErrors.date = "날짜를 입력해주세요.";
    if (!form.writer.trim()) newErrors.writer = "작성자를 입력해주세요.";
    const validSubs = form.subVersions.filter((sv) => sv.version.trim());
    if (validSubs.length === 0)
      newErrors.subVersions = "최소 하나의 서브버전을 입력해주세요.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddEntry = () => {
    if (!validate()) return;
    const validSubs = form.subVersions.filter((sv) => sv.version.trim());
    const newEntry: HistoryEntry = {
      id: `entry-${Date.now()}`,
      version: nextVersion,
      date: form.date.trim(),
      writer: form.writer.trim(),
      subVersions: validSubs.map((sv) => ({
        id: `sv-${Date.now()}-${sv.id}`,
        version: sv.version.trim(),
        description: sv.description.trim(),
      })),
    };
    setEntries((prev) => [...prev, newEntry]);
    closeModal();
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div
      className="relative w-full h-full bg-white flex flex-col"
      style={{ fontFamily: "'Pretendard Variable', Pretendard, sans-serif" }}
      data-no-advance="true"
    >
      {/* Header */}
      <div
        className="flex items-center shrink-0"
        style={{
          height: 80,
          padding: "0 40px",
          borderBottom: "1px solid #e5e7eb",
          gap: 16,
        }}
      >
        <span style={{ fontSize: 22, fontWeight: 700, color: "#000" }}>
          Document history
        </span>
        <div
          style={{ width: 1, height: 24, background: "#d9d9d9" }}
        />
        <span style={{ fontSize: 22, fontWeight: 700, color: "#5e5e5e", flex: 1 }}>
          문서 히스토리
        </span>

        {/* Add Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            openModal();
          }}
          className="flex items-center gap-2 transition-all duration-200"
          style={{
            background: "#226bef",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 20px",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "#1a5cd4")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "#226bef")
          }
        >
          <Plus size={16} />
          변경이력 추가
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto" style={{ padding: "0 40px 40px" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            tableLayout: "fixed",
          }}
        >
          <colgroup>
            <col style={{ width: "9%" }} />
            <col style={{ width: "14%" }} />
            <col style={{ width: "11%" }} />
            <col style={{ width: "9%" }} />
            <col style={{ width: "auto" }} />
            <col style={{ width: "6%" }} />
          </colgroup>
          <thead>
            <tr>
              {[
                "Version",
                "최종 수정일",
                "Writer",
                "Version",
                "Description",
                "",
              ].map((h, i) => (
                <th
                  key={i}
                  style={{
                    background: "#272727",
                    color: "#fff",
                    fontSize: 16,
                    fontWeight: 700,
                    padding: "16px 12px",
                    textAlign: "center",
                    borderRight: i < 5 ? "1px solid #fff" : "none",
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {entries.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    textAlign: "center",
                    padding: "60px 0",
                    color: "#aaa",
                    fontSize: 15,
                    borderBottom: "1px solid #e4e6ea",
                  }}
                >
                  변경이력이 없습니다. 위의 버튼을 눌러 추가해주세요.
                </td>
              </tr>
            )}
            {entries.map((entry) =>
              entry.subVersions.map((sv, svIdx) => (
                <tr key={sv.id}>
                  {/* Version (main) - rowspan */}
                  {svIdx === 0 && (
                    <td
                      rowSpan={entry.subVersions.length}
                      style={{
                        textAlign: "center",
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#000",
                        borderRight: "1px solid #e4e6ea",
                        borderBottom: "1px solid #e4e6ea",
                        verticalAlign: "middle",
                        background: "#fff",
                      }}
                    >
                      {entry.version}
                    </td>
                  )}
                  {/* Date (main) - rowspan */}
                  {svIdx === 0 && (
                    <td
                      rowSpan={entry.subVersions.length}
                      style={{
                        textAlign: "center",
                        fontSize: 15,
                        fontWeight: 700,
                        color: "#000",
                        borderRight: "1px solid #e4e6ea",
                        borderBottom: "1px solid #e4e6ea",
                        verticalAlign: "middle",
                        background: "#fff",
                      }}
                    >
                      {entry.date}
                    </td>
                  )}
                  {/* Writer (main) - rowspan */}
                  {svIdx === 0 && (
                    <td
                      rowSpan={entry.subVersions.length}
                      style={{
                        textAlign: "center",
                        fontSize: 15,
                        fontWeight: 700,
                        color: "#000",
                        borderRight: "1px solid #e4e6ea",
                        borderBottom: "1px solid #e4e6ea",
                        verticalAlign: "middle",
                        background: "#fff",
                      }}
                    >
                      {entry.writer}
                    </td>
                  )}
                  {/* Sub-version */}
                  <td
                    style={{
                      textAlign: "center",
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#000",
                      padding: "14px 12px",
                      borderRight: "1px solid #e4e6ea",
                      borderBottom: "1px solid #e4e6ea",
                      background: "#fff",
                    }}
                  >
                    {sv.version}
                  </td>
                  {/* Description */}
                  <td
                    style={{
                      fontSize: 14,
                      fontWeight: 400,
                      color: "#000",
                      padding: "14px 20px",
                      borderBottom: "1px solid #e4e6ea",
                      background: "#fff",
                    }}
                  >
                    {sv.description && (
                      <ul style={{ listStyle: "disc", paddingLeft: 20 }}>
                        <li>{sv.description}</li>
                      </ul>
                    )}
                  </td>
                  {/* Delete (only on first sub-row) */}
                  {svIdx === 0 && (
                    <td
                      rowSpan={entry.subVersions.length}
                      style={{
                        textAlign: "center",
                        verticalAlign: "middle",
                        borderBottom: "1px solid #e4e6ea",
                        background: "#fff",
                      }}
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteEntry(entry.id);
                        }}
                        style={{
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                          color: "#ccc",
                          padding: 4,
                          borderRadius: 4,
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = "#ef4444")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = "#ccc")
                        }
                        title="삭제"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  )}
                  {svIdx > 0 && (
                    <td
                      style={{
                        borderBottom: "1px solid #e4e6ea",
                        background: "#fff",
                      }}
                    />
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Overlay */}
      {showModal && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.45)", zIndex: 50 }}
          onClick={(e) => {
            e.stopPropagation();
            closeModal();
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              width: 640,
              maxHeight: 680,
              boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
              display: "flex",
              flexDirection: "column",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "24px 28px 20px",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              <div>
                <p style={{ fontSize: 18, fontWeight: 700, color: "#000" }}>
                  변경이력 추가
                </p>
                <p style={{ fontSize: 13, color: "#888", marginTop: 2 }}>
                  Version {nextVersion} 항목이 추가됩니다
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeModal();
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "#999",
                  padding: 4,
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {/* Date */}
              <div>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#444",
                    display: "block",
                    marginBottom: 6,
                  }}
                >
                  최종 수정일 <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="예) 2025.10.01"
                  value={form.date}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, date: e.target.value }))
                  }
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    width: "100%",
                    border: `1px solid ${errors.date ? "#ef4444" : "#ddd"}`,
                    borderRadius: 8,
                    padding: "10px 14px",
                    fontSize: 14,
                    fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                    boxSizing: "border-box",
                    outline: "none",
                  }}
                />
                {errors.date && (
                  <p style={{ fontSize: 12, color: "#ef4444", marginTop: 4 }}>
                    {errors.date}
                  </p>
                )}
              </div>

              {/* Writer */}
              <div>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#444",
                    display: "block",
                    marginBottom: 6,
                  }}
                >
                  Writer <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="작성자 이름"
                  value={form.writer}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, writer: e.target.value }))
                  }
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    width: "100%",
                    border: `1px solid ${errors.writer ? "#ef4444" : "#ddd"}`,
                    borderRadius: 8,
                    padding: "10px 14px",
                    fontSize: 14,
                    fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                    boxSizing: "border-box",
                    outline: "none",
                  }}
                />
                {errors.writer && (
                  <p style={{ fontSize: 12, color: "#ef4444", marginTop: 4 }}>
                    {errors.writer}
                  </p>
                )}
              </div>

              {/* Sub-Versions */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 10,
                  }}
                >
                  <label
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#444",
                    }}
                  >
                    서브버전 & 설명 <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addSubVersion();
                    }}
                    style={{
                      background: "transparent",
                      border: "1px solid #226bef",
                      borderRadius: 6,
                      color: "#226bef",
                      fontSize: 12,
                      fontWeight: 600,
                      padding: "5px 10px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                    }}
                  >
                    <Plus size={12} />
                    서브버전 추가
                  </button>
                </div>
                {errors.subVersions && (
                  <p
                    style={{
                      fontSize: 12,
                      color: "#ef4444",
                      marginBottom: 8,
                    }}
                  >
                    {errors.subVersions}
                  </p>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {form.subVersions.map((sv, idx) => (
                    <div
                      key={sv.id}
                      style={{
                        display: "flex",
                        gap: 10,
                        alignItems: "flex-start",
                        background: "#f8f9fa",
                        borderRadius: 10,
                        padding: "12px 14px",
                      }}
                    >
                      <div style={{ flex: "0 0 100px" }}>
                        <p
                          style={{
                            fontSize: 11,
                            color: "#888",
                            marginBottom: 4,
                            fontWeight: 500,
                          }}
                        >
                          버전
                        </p>
                        <input
                          type="text"
                          value={sv.version}
                          onChange={(e) =>
                            updateSubVersion(sv.id, "version", e.target.value)
                          }
                          onClick={(e) => e.stopPropagation()}
                          placeholder={`${nextVersion}.${idx + 1}`}
                          style={{
                            width: "100%",
                            border: "1px solid #ddd",
                            borderRadius: 6,
                            padding: "8px 10px",
                            fontSize: 13,
                            fontFamily:
                              "'Pretendard Variable', Pretendard, sans-serif",
                            boxSizing: "border-box",
                            outline: "none",
                            background: "#fff",
                          }}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p
                          style={{
                            fontSize: 11,
                            color: "#888",
                            marginBottom: 4,
                            fontWeight: 500,
                          }}
                        >
                          설명
                        </p>
                        <input
                          type="text"
                          value={sv.description}
                          onChange={(e) =>
                            updateSubVersion(sv.id, "description", e.target.value)
                          }
                          onClick={(e) => e.stopPropagation()}
                          placeholder="변경 내용을 입력하세요"
                          style={{
                            width: "100%",
                            border: "1px solid #ddd",
                            borderRadius: 6,
                            padding: "8px 10px",
                            fontSize: 13,
                            fontFamily:
                              "'Pretendard Variable', Pretendard, sans-serif",
                            boxSizing: "border-box",
                            outline: "none",
                            background: "#fff",
                          }}
                        />
                      </div>
                      {form.subVersions.length > 1 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeSubVersion(sv.id);
                          }}
                          style={{
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            color: "#ccc",
                            padding: "4px 0",
                            marginTop: 20,
                            flexShrink: 0,
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.color = "#ef4444")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.color = "#ccc")
                          }
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div
              style={{
                padding: "16px 28px 24px",
                display: "flex",
                gap: 10,
                justifyContent: "flex-end",
                borderTop: "1px solid #f0f0f0",
              }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeModal();
                }}
                style={{
                  background: "#fff",
                  border: "1px solid #ddd",
                  borderRadius: 8,
                  padding: "10px 24px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  color: "#555",
                  fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                }}
              >
                취소
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddEntry();
                }}
                style={{
                  background: "#226bef",
                  border: "none",
                  borderRadius: 8,
                  padding: "10px 24px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  color: "#fff",
                  fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#1a5cd4")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#226bef")
                }
              >
                추가하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
