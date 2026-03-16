import svgPaths from "./svg-wu3db997az";

function Header() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[20px] h-[88px] items-center left-[326px] px-[32px] top-0 w-[2353px]" data-name="Header">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[1.7]">Menu Structure</p>
      </div>
      <div className="bg-[#d9d9d9] h-[25px] shrink-0 w-px" data-name="Header Divider" />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] min-h-px min-w-px relative text-[#5e5e5e] text-[24px]">
        <p className="leading-[1.5] whitespace-pre-wrap">1.2.4. 작업 승인 결재</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-center text-white whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[9px] relative">
        <Container />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-center text-white whitespace-nowrap">
          <p className="leading-[31.5px]">변경/롤백 계획 수립 완료</p>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#eaeaea] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.1</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container2 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="absolute bg-[#226bef] content-stretch flex flex-col items-center justify-center left-[818px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[310px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#7bbafd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin />
      <Container1 />
      <Margin1 />
    </div>
  );
}

function SidebarSubsection() {
  return (
    <div className="h-[57px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#226bef] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">SR 요청관리</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSubsection1() {
  return (
    <div className="h-[52px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#8b8b8b] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">사이트 관리</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSubsection2() {
  return (
    <div className="h-[52px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#8b8b8b] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">파일 관리</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSection1() {
  return (
    <div className="content-stretch flex flex-col gap-[9px] items-start relative shrink-0" data-name="Sidebar Section">
      <SidebarSubsection />
      <SidebarSubsection1 />
      <SidebarSubsection2 />
    </div>
  );
}

function SidebarSection() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Sidebar Section">
      <SidebarSection1 />
    </div>
  );
}

function Sidebar1() {
  return (
    <div className="content-stretch flex flex-col gap-[52px] items-start relative shrink-0" data-name="Sidebar">
      <p className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[32px] text-black">프로세스 정의서</p>
      <SidebarSection />
      <div className="h-[31.333px] relative shrink-0 w-[34.5px]" data-name="Vector">
        <div className="absolute inset-[-7.98%_-7.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.5 36.3333">
            <path d={svgPaths.p1130e00} id="Vector" stroke="var(--stroke-0, #C4C4C4)" strokeLinejoin="round" strokeWidth="5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="absolute bg-[#eff1f4] content-stretch flex h-[1508px] items-start left-0 px-[32px] py-[60px] top-0" data-name="Sidebar">
      <Sidebar1 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[14.4px] relative shrink-0 w-full" data-name="Heading 3">
      <div aria-hidden="true" className="absolute border-b-[2.4px] border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black tracking-[1.5px] uppercase whitespace-nowrap">
        <p className="leading-[31.5px]">프로세스 개요</p>
      </div>
    </div>
  );
}

function Heading3Margin() {
  return (
    <div className="relative shrink-0 w-[367.395px]" data-name="Heading 3:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24px] relative w-full">
        <Heading />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full">
        <p className="leading-[24px] whitespace-pre-wrap">수행주체</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black w-full">
        <p className="leading-[42px] whitespace-pre-wrap">프로젝트 관리자</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="Container">
      <Container5 />
      <Container6 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[18px] w-full">
        <p className="leading-[24px] whitespace-pre-wrap">Version</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col font-['Monaco:Regular',sans-serif] items-start leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[18px] w-full" data-name="Container">
      <div className="flex flex-col justify-center relative shrink-0 w-full">
        <p className="leading-[24px] whitespace-pre-wrap">1.0 - 2026.02.20</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 w-full">
        <p className="leading-[24px] whitespace-pre-wrap">1.1 - 2026.02.24</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container10 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Container8 />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-[367.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[17px] items-start relative w-full">
        <Container4 />
        <Container7 />
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="absolute bg-[rgba(249,250,251,0.3)] content-stretch flex flex-col inset-[162px_1916px_781px_358px] items-start p-[24.8px] rounded-[6px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border-[#eee] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <Heading3Margin />
      <Container3 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">범례</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center relative">
        <Container12 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#226bef] content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[48px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-white h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">시작</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder />
        <Container14 />
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-black content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[48px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-white h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">끝</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder1 />
        <Container16 />
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-white content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[48px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-black h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">화면</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder2 />
        <Container18 />
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#f0f0f0] col-1 content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] row-1 shrink-0 w-[48px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-black h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container20() {
  return (
    <div className="col-2 content-stretch flex flex-col items-start justify-self-start relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">{` 백엔드`}</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[12px] gap-y-[12px] grid-cols-[repeat(2,fit-content(100%))] grid-rows-[repeat(1,minmax(0,1fr))] h-full inline-grid relative">
        <BackgroundBorder3 />
        <Container20 />
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-white content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[48px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-black h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">화면 분기</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder4 />
        <Container22 />
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[#f9f9f9] content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[48px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-black h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">프로그램 분기</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder5 />
        <Container24 />
      </div>
    </div>
  );
}

function BackgroundBorder6() {
  return (
    <div className="h-[24px] relative shrink-0 w-[48px]" data-name="Background+Border">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 24">
        <g id="Background+Border">
          <rect fill="var(--fill-0, white)" height="22.5" rx="5.25" width="46.5" x="0.75" y="0.75" />
          <rect height="22.5" rx="5.25" stroke="var(--stroke-0, #D1D5DB)" strokeWidth="1.5" width="46.5" x="0.75" y="0.75" />
          <path d={svgPaths.p3bbce00} id="Vector 5" stroke="var(--stroke-0, black)" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">액션 흐름</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder6 />
        <Container26 />
      </div>
    </div>
  );
}

function BackgroundBorder7() {
  return (
    <div className="h-[24px] relative shrink-0 w-[48px]" data-name="Background+Border">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 24">
        <g id="Background+Border">
          <rect fill="var(--fill-0, white)" height="22.5" rx="5.25" width="46.5" x="0.75" y="0.75" />
          <rect height="22.5" rx="5.25" stroke="var(--stroke-0, #D1D5DB)" strokeWidth="1.5" width="46.5" x="0.75" y="0.75" />
          <path d={svgPaths.p3d014b00} id="Vector 6" stroke="var(--stroke-0, black)" strokeDasharray="6 3" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">데이터 흐름</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder7 />
        <Container28 />
      </div>
    </div>
  );
}

function BackgroundBorder8() {
  return (
    <div className="bg-white content-stretch flex h-[24px] items-center justify-center p-[1.5px] relative rounded-[6px] shrink-0 w-[48px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#d1d5db] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-[#9ca3af] h-[1.5px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">구성요소</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder8 />
        <Container30 />
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur() {
  return (
    <div className="absolute backdrop-blur-[3px] bg-[rgba(255,255,255,0.9)] bottom-[135px] content-stretch flex flex-col gap-[36px] h-[607px] items-start p-[18.8px] right-[1916px] rounded-[6px] w-[405px]" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
      <Container11 />
      <Container13 />
      <Container15 />
      <Container17 />
      <Container19 />
      <Container21 />
      <Container23 />
      <Container25 />
      <Container27 />
      <Container29 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[14.4px] relative shrink-0 w-full" data-name="Heading 3">
      <div aria-hidden="true" className="absolute border-b-[2.4px] border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black tracking-[1.5px] uppercase whitespace-nowrap">
        <p className="leading-[31.5px]">1.2 요청 처리</p>
      </div>
    </div>
  );
}

function Heading3Margin1() {
  return (
    <div className="relative shrink-0 w-[367.395px]" data-name="Heading 3:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24px] relative w-full">
        <Heading1 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[18px] w-full">
        <p className="leading-[24px] whitespace-pre-wrap">목차</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] gap-[6px] items-start leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" data-name="Container">
      <div className="flex flex-col justify-center relative shrink-0 w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.1. 기본 요청 처리</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.2. 담당자 배정 및 이관</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.3. 변경 영향도 분석 및 계획 수립</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[18px] text-black w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.4. 작업 승인 결재</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] items-start leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" data-name="Container">
      <div className="flex flex-col justify-center relative shrink-0 w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.6. 진행 상태 변경 및 테스트 검증</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.7. 배포 계획 수립 및 배포</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] h-[198px] items-start relative shrink-0 w-full" data-name="Container">
      <Container34 />
      <Container35 />
      <Container36 />
      <Container37 />
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.5. 처리 내역 및 메모 이력 관리</p>
      </div>
      <Container38 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Container33 />
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 w-[367.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Container32 />
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="-translate-x-1/2 absolute bg-[rgba(249,250,251,0.3)] bottom-[1139px] content-stretch flex flex-col items-start left-[calc(50%+1086px)] p-[24.8px] rounded-[6px] top-[32px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border-[#eee] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <Heading3Margin1 />
      <Container31 />
    </div>
  );
}

function Container39() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">정규 CAB 검토</p>
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.5</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container40 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1147px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[982px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container39 />
      <Margin2 />
    </div>
  );
}

function Container41() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">긴급 ECAB 검토</p>
        </div>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.9</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container42 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1739px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[982px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container41 />
      <Margin3 />
    </div>
  );
}

function Container43() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">차상위자 승인</p>
        </div>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.8</p>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container44 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1437px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[1131px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container43 />
      <Margin4 />
    </div>
  );
}

function Container45() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[31.5px] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="mb-0">변경 유형 자동 분류</p>
          <p>(영향도/긴급도 기준)</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-center justify-center left-[859px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[484px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container45 />
    </div>
  );
}

function Container46() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">결재권자 부재</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow5() {
  return (
    <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-center justify-center left-[1462px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[871px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container46 />
    </div>
  );
}

function Container47() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[31.5px] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="mb-0">변경/롤백 계획</p>
          <p>승인</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow6() {
  return (
    <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-center justify-center left-[1456px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[1265px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container47 />
    </div>
  );
}

function BackgroundBorder9() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1861px] px-[9.8px] py-[3.8px] rounded-[6px] top-[962px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">F</p>
      </div>
    </div>
  );
}

function BackgroundBorder10() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[912px] px-[9.8px] py-[3.8px] rounded-[6px] top-[662px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">영향도/긴급도 ‘하’</p>
      </div>
    </div>
  );
}

function BackgroundBorder11() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1506px] px-[9.8px] py-[3.8px] rounded-[6px] top-[661px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">긴급도 ‘최상’</p>
      </div>
    </div>
  );
}

function BackgroundBorder12() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1188px] px-[9.8px] py-[3.8px] rounded-[6px] top-[662px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">영향도/긴급도 ‘중’, ‘상’</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#00c50d] text-[20px] text-center whitespace-nowrap">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[9px] relative shrink-0" data-name="Margin">
      <Container49 />
    </div>
  );
}

function Container48() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <Margin5 />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">일반 변경</p>
        </div>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.4</p>
      </div>
    </div>
  );
}

function Margin6() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container51 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow7() {
  return (
    <div className="absolute bg-[#f0f0f0] content-stretch flex flex-col items-center justify-center left-[1170px] min-w-[210px] pl-[46.77px] pr-[46.755px] py-[20.4px] rounded-[75px] top-[722px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container48 />
      <Container50 />
      <Margin6 />
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#006fff] text-[20px] text-center whitespace-nowrap">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Margin7() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[9px] relative">
        <Container52 />
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">표준 변경</p>
        </div>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.2</p>
      </div>
    </div>
  );
}

function Margin8() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container54 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow8() {
  return (
    <div className="absolute bg-[#f0f0f0] content-stretch flex flex-col items-center justify-center left-[884px] min-w-[210px] pl-[46.77px] pr-[46.755px] py-[20.4px] rounded-[75px] top-[722px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin7 />
      <Container53 />
      <Margin8 />
    </div>
  );
}

function Container55() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">시스템 자동 승인</p>
        </div>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.3</p>
      </div>
    </div>
  );
}

function Margin9() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container56 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow9() {
  return (
    <div className="absolute bg-[#f0f0f0] content-stretch flex flex-col items-center justify-center left-[870px] min-w-[210px] pl-[46.77px] pr-[46.755px] py-[20.4px] rounded-[75px] top-[982px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container55 />
      <Margin9 />
    </div>
  );
}

function Container57() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[31.5px] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="mb-0">우회 결제선 가동</p>
          <p>차상위자/총괄자</p>
        </div>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.7</p>
      </div>
    </div>
  );
}

function Margin10() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container58 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow10() {
  return (
    <div className="absolute bg-[#f0f0f0] content-stretch flex flex-col items-center justify-center left-[1442px] min-w-[210px] pl-[46.77px] pr-[46.755px] py-[20.4px] rounded-[75px] top-[966px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container57 />
      <Margin10 />
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a00] text-[20px] text-center whitespace-nowrap">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Margin11() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[9px] relative shrink-0" data-name="Margin">
      <Container60 />
    </div>
  );
}

function Container59() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <Margin11 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">긴급 변경</p>
        </div>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.6</p>
      </div>
    </div>
  );
}

function Margin12() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container62 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow11() {
  return (
    <div className="absolute bg-[#f0f0f0] content-stretch flex flex-col items-center justify-center left-[1456px] min-w-[210px] pl-[46.77px] pr-[46.755px] py-[20.4px] rounded-[75px] top-[722px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container59 />
      <Container61 />
      <Margin12 />
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-center text-white whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Margin13() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[9px] relative">
        <Container63 />
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-center text-white whitespace-nowrap">
          <p className="leading-[31.5px]">작업 승인 완료</p>
        </div>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[16.5px] text-center text-white whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.10</p>
      </div>
    </div>
  );
}

function Margin14() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container65 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow12() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col items-center justify-center left-[2145px] min-w-[210px] pl-[56.43px] pr-[56.415px] py-[20.4px] rounded-[75px] top-[1247px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin13 />
      <Container64 />
      <Margin14 />
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-center text-white whitespace-nowrap">
        <p className="leading-[30px]">X</p>
      </div>
    </div>
  );
}

function Margin15() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[9px] relative">
        <Container66 />
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-center text-white whitespace-nowrap">
          <p className="leading-[31.5px]">변경 반려 및 보완</p>
        </div>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[16.5px] text-center text-white whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.4.11</p>
      </div>
    </div>
  );
}

function Margin16() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container68 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow13() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col items-center justify-center left-[2133px] min-w-[210px] pl-[56.43px] pr-[56.415px] py-[20.4px] rounded-[75px] top-[1071px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin15 />
      <Container67 />
      <Margin16 />
    </div>
  );
}

function BackgroundBorder13() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[2094px] px-[9.8px] py-[3.8px] rounded-[6px] top-[1125px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">반려</p>
      </div>
    </div>
  );
}

function BackgroundBorder14() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[2232px] px-[9.8px] py-[3.8px] rounded-[6px] top-[985px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">루프백</p>
      </div>
    </div>
  );
}

function BackgroundBorder15() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[2108px] px-[9.8px] py-[3.8px] rounded-[6px] top-[1297px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">승인</p>
      </div>
    </div>
  );
}

function BackgroundBorder16() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1544px] px-[9.8px] py-[3.8px] rounded-[6px] top-[954px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">T</p>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">1.2.3</p>
        </div>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[24px] relative shrink-0 text-[#9ca3af] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="mb-0">{`변경 영향도 분석 `}</p>
        <p>및 계획 수립</p>
      </div>
    </div>
  );
}

function Margin17() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container70 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow14() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[2141px] min-w-[210px] pl-[49.5px] pr-[47.5px] py-[20.4px] rounded-[75px] top-[815px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container69 />
      <Margin17 />
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">CAB</p>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="mb-[-18px] relative shrink-0 w-[244px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container72 />
        <Container73 />
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal h-[168px] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-[244px]">
        <p className="whitespace-pre-wrap">
          <span className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[33.6px]">{`권한상 `}</span>
          <span className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[33.6px]">프로젝트 관리자</span>
          <span className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[33.6px]">
            에<br aria-hidden="true" />
            해당하는 사람.
            <br aria-hidden="true" />
            {`운영에서는 해당 프로젝트 PM 또는 책임자 `}
          </span>
        </p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="h-[43px] mb-[-18px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start relative">
        <Container75 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow15() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[226px] items-start left-[1214px] pb-[62.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[307px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container71 />
      <Container74 />
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">정규 CAB</p>
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="mb-[-18px] relative shrink-0 w-[244px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container77 />
        <Container78 />
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[168px] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-[244px]">
        <p className="leading-[33.6px] whitespace-pre-wrap">미리 설정된 결재 라인을 따르며 최종 승인이 완료 되어야 ‘변경 이력’이 활성화 됨.</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="h-[43px] mb-[-18px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start relative">
        <Container80 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow16() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[226px] items-start left-[1531px] pb-[62.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[307px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container76 />
      <Container79 />
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">긴급 ECAB</p>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="mb-[-18px] relative shrink-0 w-[244px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container82 />
        <Container83 />
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[168px] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-[244px]">
        <p className="leading-[33.6px] whitespace-pre-wrap">중간 결재를 제외 하고 바로 최종 결재 라인으로 이동.</p>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="h-[43px] mb-[-18px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start relative">
        <Container85 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow17() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[226px] items-start left-[1848px] pb-[62.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[307px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container81 />
      <Container84 />
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin18() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container86 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow18() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[2343px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[1051px] w-[70px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin18 />
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin19() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container87 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow19() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[2116px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[1051px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin19 />
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin20() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container88 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow20() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[2343px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[1051px] w-[70px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin20 />
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin21() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container89 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow21() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[1328px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[709px] w-[70px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin21 />
    </div>
  );
}

function Container90() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin22() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container90 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow22() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[1611px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[709px] w-[70px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin22 />
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin23() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container91 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow23() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[1635px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[945px] w-[70px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin23 />
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin24() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container92 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow24() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[2116px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[1051px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin24 />
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin25() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container93 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow25() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[2343px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[1227px] w-[70px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin25 />
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin26() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container94 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow26() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[2116px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[1227px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin26 />
    </div>
  );
}

function Container96() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">상태 : 처리중</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container96 />
        <Container97 />
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-full">
        <p className="leading-[33.6px] whitespace-pre-wrap">계획 승인 시</p>
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="h-[167px] relative shrink-0 w-[314px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container99 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow27() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[18px] h-[144px] items-start left-[2311px] pb-[44.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[634px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container95 />
      <Container98 />
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">상태 : 검토중</p>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container101 />
        <Container102 />
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-full">
        <p className="leading-[33.6px] whitespace-pre-wrap">변경 계획 수립 완료 시</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="h-[167px] relative shrink-0 w-[314px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container104 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow28() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[18px] h-[144px] items-start left-[1741px] pb-[44.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[634px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container100 />
      <Container103 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="02 프로세스 정의서 - 작업 승인 결재">
      <div className="absolute h-[43px] left-[1559px] top-[828px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-9.37%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 47.0295">
            <path d="M1.5 0V43L9.5 33.7438" id="Vector 63" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[139.5px] items-center justify-center left-[2257px] top-[940px] w-[8px]">
        <div className="flex-none rotate-180">
          <div className="h-[139.5px] relative w-[8px]">
            <div className="absolute inset-[0_-14.19%_-2.89%_-18.75%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 143.529">
                <path d={svgPaths.p174e0a00} id="Vector 69" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[43px] left-[1559px] top-[920px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-9.37%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 47.0295">
            <path d="M1.5 0V43L9.5 33.7438" id="Vector 63" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[43px] left-[1559px] top-[1086px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-9.37%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 47.0295">
            <path d="M1.5 0V43L9.5 33.7438" id="Vector 63" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[206.5px] items-center justify-center left-[1658px] top-[1082.5px] w-[218px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 -scale-y-100 flex-none">
          <div className="h-[218px] relative w-[206.5px]">
            <div className="absolute inset-[-0.69%_0_-1.85%_-0.73%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 208 223.53">
                <path d={svgPaths.p1f6b8800} id="Vector 68" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[43px] left-[1559px] top-[1222px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-9.37%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 47.0295">
            <path d="M1.5 0V43L9.5 33.7438" id="Vector 63" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[8px] items-center justify-center left-[1658px] top-[1309px] w-[487px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[487px] relative w-[8px]">
            <div className="absolute inset-[0_-14.19%_-0.83%_-18.75%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 491.029">
                <path d={svgPaths.p461aa00} id="Vector 51" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[183.5px] items-center justify-center left-[2038.5px] top-[1134px] w-[92px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[92px] relative w-[183.5px]">
            <div className="absolute inset-[-1.63%_-0.62%_-4.38%_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 184.635 97.5294">
                <path d={svgPaths.p141f3880} id="Vector 62" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[91.5px] left-[985px] top-[388px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-4.4%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 95.5295">
            <path d="M1.5 0V91.5L9.5 82.2438" id="Vector 46" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[91.5px] left-[985px] top-[627px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-4.4%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 95.5295">
            <path d="M1.5 0V91.5L9.5 82.2438" id="Vector 46" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[137px] left-[985px] top-[844.5px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-2.94%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 141.029">
            <path d="M1.5 0V137L9.5 127.744" id="Vector 58" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[137px] left-[1275px] top-[844.5px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-2.94%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 141.029">
            <path d="M1.5 0V137L9.5 127.744" id="Vector 58" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[233px] items-center justify-center left-[1275.5px] top-[1084px] w-[180.5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[180.5px] relative w-[233px]">
            <div className="absolute inset-[-0.83%_0_-2.23%_-0.64%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 234.5 186.029">
                <path d={svgPaths.p2b2c0b00} id="Vector 61" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[344px] items-center justify-center left-[988.5px] top-[1080px] w-[1277.5px]">
        <div className="flex-none rotate-180">
          <div className="h-[344px] relative w-[1277.5px]">
            <div className="absolute inset-[-0.44%_-0.12%_0_-0.12%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1280.5 345.5">
                <path d={svgPaths.p8811980} id="Vector 59" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[99px] left-[985px] top-[620px] w-[299px]">
        <div className="absolute inset-[0_-0.38%_-4.09%_-0.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 301.637 103.045">
            <path d={svgPaths.pcf37380} id="Vector 55" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[132.5px] left-[985px] top-[586.5px] w-[585.96px]">
        <div className="absolute inset-[0_-0.19%_-3.05%_-0.26%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 588.597 136.545">
            <path d={svgPaths.p233a7a00} id="Vector 56" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[95px] left-[1560px] top-[884px] w-[326px]">
        <div className="absolute inset-[0_-0.34%_-4.06%_-0.46%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 328.605 98.8536">
            <path d={svgPaths.p3077400} id="Vector 67" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <Header />
      <div className="-translate-y-full absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-end leading-[0] left-[358px] text-[#555] text-[27px] top-[130px] tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[40.5px]">분석된 위험도 및 긴급도를 바탕으로 시스템 변경에 대한 관리자 승인 또는 대체 승인(ECAB)을 진행하는 프로세스입니다.</p>
      </div>
      <BackgroundBorderShadow />
      <Sidebar />
      <OverlayBorder />
      <OverlayBorderShadowOverlayBlur />
      <OverlayBorder1 />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
      <BackgroundBorderShadow3 />
      <BackgroundBorderShadow4 />
      <BackgroundBorderShadow5 />
      <BackgroundBorderShadow6 />
      <BackgroundBorder9 />
      <BackgroundBorder10 />
      <BackgroundBorder11 />
      <BackgroundBorder12 />
      <BackgroundBorderShadow7 />
      <BackgroundBorderShadow8 />
      <BackgroundBorderShadow9 />
      <BackgroundBorderShadow10 />
      <BackgroundBorderShadow11 />
      <BackgroundBorderShadow12 />
      <BackgroundBorderShadow13 />
      <BackgroundBorder13 />
      <BackgroundBorder14 />
      <BackgroundBorder15 />
      <BackgroundBorder16 />
      <BackgroundBorderShadow14 />
      <BackgroundBorderShadow15 />
      <BackgroundBorderShadow16 />
      <BackgroundBorderShadow17 />
      <BackgroundBorderShadow18 />
      <BackgroundBorderShadow19 />
      <BackgroundBorderShadow20 />
      <BackgroundBorderShadow21 />
      <BackgroundBorderShadow22 />
      <BackgroundBorderShadow23 />
      <BackgroundBorderShadow24 />
      <BackgroundBorderShadow25 />
      <BackgroundBorderShadow26 />
      <div className="absolute flex h-[648px] items-center justify-center left-[2383px] top-[673px] w-[152px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-[152px] relative w-[648px]">
            <div className="absolute inset-[-0.99%_-0.23%_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 649.5 153.5">
                <path d="M0 1.5H648V153.5" id="Vector 24" stroke="var(--stroke-0, #E3E2E2)" strokeDasharray="6 6" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <BackgroundBorderShadow27 />
      <BackgroundBorderShadow28 />
    </div>
  );
}