import img21 from "figma:asset/0bdc2cc3bdde598922aa4008aee59b4b8aa0fa54.png";

export function CoverSlide() {
  return (
    <div
      className="relative w-full h-full bg-white flex flex-col"
      style={{ fontFamily: "'Pretendard Variable', Pretendard, sans-serif" }}
    >
      {/* Logo */}
      <div className="absolute" style={{ top: 52, left: 76 }}>
        <img
          src={img21}
          alt="DATANURI Logo"
          style={{ height: 54, objectFit: "contain" }}
        />
      </div>

      {/* Center Title */}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="flex flex-col items-center gap-6">
          <p
            style={{
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.35,
              color: "#000",
            }}
          >
            DANURI(다누리)
            <br />
            데이터누리 요청 업무 관리 표준 툴(ITSM)
          </p>
          <p style={{ fontSize: 28, fontWeight: 700, color: "#000" }}>
            상세 기획서
          </p>
        </div>
      </div>

      {/* Click hint */}
      <div
        className="absolute left-0 right-0 flex items-center justify-center"
        style={{ bottom: 120 }}
      >
        <p
          style={{ fontSize: 13, color: "#bbb", letterSpacing: "0.03em" }}
          className="animate-pulse"
        >
          클릭하거나 아무 키나 누르면 다음으로 이동합니다
        </p>
      </div>

      {/* Footer */}
      <div
        className="absolute left-0 right-0 flex items-center"
        style={{
          bottom: 0,
          height: 100,
          borderTop: "1px solid #e5e7eb",
        }}
      >
        <div className="flex-1 flex flex-col items-center" style={{ gap: 10 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#5a5e6a" }}>
            Date
          </span>
          <span style={{ fontSize: 16, color: "#000" }}>2025.09.29</span>
        </div>
        <div style={{ width: 1, height: 60, background: "#bec1c7" }} />
        <div className="flex-1 flex flex-col items-center" style={{ gap: 10 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#5a5e6a" }}>
            Writer
          </span>
          <span style={{ fontSize: 16, color: "#000" }}>허 호 재</span>
        </div>
        <div style={{ width: 1, height: 60, background: "#bec1c7" }} />
        <div className="flex-1 flex flex-col items-center" style={{ gap: 10 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#5a5e6a" }}>
            Version
          </span>
          <span style={{ fontSize: 16, color: "#000" }}>1.0</span>
        </div>
      </div>
    </div>
  );
}
