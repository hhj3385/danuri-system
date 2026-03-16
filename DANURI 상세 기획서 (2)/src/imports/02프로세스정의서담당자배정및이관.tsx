import svgPaths from "./svg-vxqj7phqdu";

function Header() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[20px] h-[88px] items-center left-[326px] px-[32px] top-0 w-[2353px]" data-name="Header">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[1.7]">Menu Structure</p>
      </div>
      <div className="bg-[#d9d9d9] h-[25px] shrink-0 w-px" data-name="Header Divider" />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] min-h-px min-w-px relative text-[#5e5e5e] text-[24px]">
        <p className="leading-[1.5] whitespace-pre-wrap">1.2.2. 담당자 배정 및 이관</p>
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
          <p className="leading-[31.5px]">요청 상세 조회</p>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#eaeaea] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.2.1</p>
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
    <div className="absolute bg-[#226bef] content-stretch flex flex-col items-center justify-center left-[971px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[445px]" data-name="Background+Border+Shadow">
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
        <p className="leading-[42px] whitespace-pre-wrap">프로젝트 담당자</p>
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[18px] w-full">
        <p className="leading-[24px] whitespace-pre-wrap">1.0 - 2026.02.19</p>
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
    <div className="content-stretch flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] gap-[6px] items-start leading-[0] relative shrink-0 text-[18px] w-full" data-name="Container">
      <div className="flex flex-col justify-center relative shrink-0 text-[#9ca3af] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.1. 기본 요청 처리</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-black w-full" style={{ fontVariationSettings: "'wght' 400" }}>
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
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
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
    <div className="absolute bg-[rgba(249,250,251,0.3)] content-stretch flex flex-col inset-[32px_51px_1163px_2223px] items-start p-[24.8px] rounded-[6px]" data-name="Overlay+Border">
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
          <p className="leading-[31.5px]">이관/변경 사유 입력</p>
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.2.3</p>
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
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1300px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[844px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container39 />
      <Margin2 />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[9px] relative">
        <Container41 />
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">담당자 배정</p>
        </div>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.2.2</p>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container43 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[983px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[642px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin3 />
      <Container42 />
      <Margin4 />
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">담당자 배정</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="relative shrink-0 w-[244px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container45 />
        <Container46 />
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-[244px]">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[33.6px] mb-0 whitespace-pre-wrap">{`프로젝트 담당자 `}</p>
        <ul className="mb-0">
          <li className="list-disc ms-[31.5px] whitespace-pre-wrap">
            <span className="leading-[33.6px]">자신만 배정 가능</span>
          </li>
        </ul>
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[33.6px] mb-0 whitespace-pre-wrap">{`프로젝트 관리자 `}</p>
        <ul>
          <li className="list-disc ms-[31.5px] whitespace-pre-wrap">
            <span className="leading-[33.6px]">전체 배정 가능</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[43px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start relative">
        <Container48 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[18px] h-[240px] items-start left-[947px] pb-[44.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[1025px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container44 />
      <Container47 />
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">유효 상태</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="relative shrink-0 w-[244px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container50 />
        <Container51 />
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal h-[168px] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-[244px]">
        <ul className="list-disc whitespace-pre-wrap">
          <li className="mb-0 ms-[31.5px]">
            <span className="leading-[33.6px]">동일 담당자 중복 검사</span>
          </li>
          <li className="mb-0 ms-[31.5px]">
            <span className="leading-[33.6px]">요청의 현재 상태 검사</span>
          </li>
          <li className="mb-0 ms-[31.5px]">
            <span className="leading-[33.6px]">필수 입력값 검증 (이관)</span>
          </li>
          <li className="mb-0 ms-[31.5px]">
            <span className="leading-[33.6px]">대상자 계정 유효성 검사</span>
          </li>
          <li className="ms-[31.5px]">
            <span className="leading-[33.6px]">권한 검증</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="h-[43px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start relative">
        <Container53 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[18px] h-[282px] items-start left-[1611px] pb-[44.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[983px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container49 />
      <Container52 />
    </div>
  );
}

function Container54() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">최초 배정</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow5() {
  return (
    <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-center justify-center left-[1370px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[676px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container54 />
    </div>
  );
}

function Container55() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">유효 상태 검증</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow6() {
  return (
    <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-center justify-center left-[1660px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[676px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container55 />
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container56 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow7() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[1276px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[824px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin5 />
    </div>
  );
}

function Container57() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">요청 정보 업데이트</p>
        </div>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.2.4</p>
      </div>
    </div>
  );
}

function Margin6() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container58 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow8() {
  return (
    <div className="absolute bg-[#f0f0f0] content-stretch flex flex-col items-center justify-center left-[1938px] min-w-[210px] pl-[46.77px] pr-[46.755px] py-[20.4px] rounded-[75px] top-[667px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container57 />
      <Margin6 />
    </div>
  );
}

function Container59() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">담당자 배정 완료</p>
        </div>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.2.5</p>
      </div>
    </div>
  );
}

function Margin7() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container60 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow9() {
  return (
    <div className="absolute bg-[#f0f0f0] content-stretch flex flex-col items-center justify-center left-[1948px] min-w-[210px] pl-[46.77px] pr-[46.755px] py-[20.4px] rounded-[75px] top-[842px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container59 />
      <Margin7 />
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin8() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container61 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow10() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[2150px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[822px] w-[70px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin8 />
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-center text-white whitespace-nowrap">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Margin9() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[9px] relative">
        <Container62 />
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-center text-white whitespace-nowrap">
          <p className="leading-[31.5px]">담당자 확인</p>
        </div>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[16.5px] text-center text-white whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.2.6</p>
      </div>
    </div>
  );
}

function Margin10() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container64 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow11() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col items-center justify-center left-[1960px] min-w-[210px] pl-[56.43px] pr-[56.415px] py-[20.4px] rounded-[75px] top-[1019px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin9 />
      <Container63 />
      <Margin10 />
    </div>
  );
}

function BackgroundBorder9() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1642px] px-[9.8px] py-[3.8px] rounded-[6px] top-[699px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">T</p>
      </div>
    </div>
  );
}

function BackgroundBorder10() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1923px] px-[9.8px] py-[3.8px] rounded-[6px] top-[701px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">T</p>
      </div>
    </div>
  );
}

function BackgroundBorder11() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1436px] px-[9.8px] py-[3.8px] rounded-[6px] top-[822px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">F</p>
      </div>
    </div>
  );
}

function BackgroundBorder12() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1206px] px-[9.8px] py-[3.8px] rounded-[6px] top-[495px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">F</p>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">담당자 배정 정보</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="relative shrink-0 w-[238px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container66 />
        <Container67 />
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16px] w-[227px]">
        <p className="leading-[33.6px] whitespace-pre-wrap">*이 붙을 경우 자동 수집/처리</p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">담당자 정보</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.76px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">이관/변경 사유 (작업시)</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.76px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">*작업 일시</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.76px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">*요청 상태 → 처리중</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.76px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="relative shrink-0 w-full" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.7px] items-start relative w-full">
        <Item />
        <Item1 />
        <Item2 />
        <Item3 />
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-[248px]" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12.8px] relative w-full">
        <List />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[248px]" data-name="HorizontalBorder">
      <HorizontalBorder1 />
    </div>
  );
}

function Container68() {
  return (
    <div className="h-[34px] relative shrink-0 w-[248px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
        <Container69 />
        <HorizontalBorder />
      </div>
    </div>
  );
}

function BackgroundBorderShadow12() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[18px] h-[309px] items-start left-[2276px] pb-[44.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[750px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container65 />
      <Container68 />
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]"></p>
      </div>
    </div>
  );
}

function Margin11() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container70 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow13() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[1917px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[821px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin11 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="02 프로세스 정의서 - 담당자 배정 및 이관">
      <div className="absolute h-[282px] left-[1798px] top-[747px] w-0">
        <div className="absolute inset-[0_-1.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 282">
            <path d="M1.5 282V0" id="Vector 52" stroke="var(--stroke-0, #E3E2E2)" strokeDasharray="6 6" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[2150px] top-[901px] w-[205px]">
        <div className="absolute inset-[-1.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 205 3">
            <path d="M0 1.5H205" id="Vector 24" stroke="var(--stroke-0, #E3E2E2)" strokeDasharray="6 6" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <Header />
      <div className="-translate-y-full absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-end leading-[0] left-[358px] text-[#555] text-[27px] top-[130px] tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[40.5px]">담당자 배정 또는 이관이 이루어지는 프로세스</p>
      </div>
      <BackgroundBorderShadow />
      <Sidebar />
      <OverlayBorder />
      <OverlayBorderShadowOverlayBlur />
      <div className="absolute h-[56px] left-[1097px] top-[585px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-7.2%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 60.0295">
            <path d="M1.5 0V56L9.5 46.7438" id="Vector 7" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[85px] left-[1450px] top-[754px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-4.74%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 89.0295">
            <path d="M1.5 0V85L9.5 75.7438" id="Vector 45" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[91.5px] left-[2067px] top-[747px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-4.4%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 95.5295">
            <path d="M1.5 0V91.5L9.5 82.2438" id="Vector 46" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[91.5px] left-[2067px] top-[927px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-4.4%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 95.5295">
            <path d="M1.5 0V91.5L9.5 82.2438" id="Vector 46" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[8px] items-center justify-center left-[1210.5px] top-[708px] w-[159.5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[159.5px] relative w-[8px]">
            <div className="absolute inset-[0_-14.19%_-2.53%_-18.75%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 163.529">
                <path d={svgPaths.p2eddef80} id="Vector 8" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[8px] items-center justify-center left-[1496px] top-[708px] w-[159.5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[159.5px] relative w-[8px]">
            <div className="absolute inset-[0_-14.19%_-2.53%_-18.75%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 163.529">
                <path d={svgPaths.p2eddef80} id="Vector 8" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[143px] items-center justify-center left-[1597.5px] top-[750px] w-[163.5px]">
        <div className="flex-none rotate-180">
          <div className="h-[143px] relative w-[163.5px]">
            <div className="absolute inset-[-1.05%_0_-2.78%_-0.92%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 165 148.478">
                <path d={svgPaths.p2221da00} id="Vector 50" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[163.5px] items-center justify-center left-[1221.5px] top-[516px] w-[539.5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-[539.5px] relative w-[163.5px]">
            <div className="absolute inset-[-0.28%_0_0_-0.92%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 165 541">
                <path d={svgPaths.p1da9ce80} id="Vector 51" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[8px] items-center justify-center left-[1830px] top-[712px] w-[112.5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[112.5px] relative w-[8px]">
            <div className="absolute inset-[0_-14.19%_-3.58%_-18.75%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 116.529">
                <path d={svgPaths.p9486a80} id="Vector 48" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <OverlayBorder1 />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
      <BackgroundBorderShadow3 />
      <BackgroundBorderShadow4 />
      <BackgroundBorderShadow5 />
      <BackgroundBorderShadow6 />
      <BackgroundBorderShadow7 />
      <BackgroundBorderShadow8 />
      <BackgroundBorderShadow9 />
      <BackgroundBorderShadow10 />
      <BackgroundBorderShadow11 />
      <div className="absolute h-[247px] left-[1097px] top-[782px] w-0">
        <div className="absolute inset-[0_-1.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 247">
            <path d="M1.5 247V0" id="Vector 27" stroke="var(--stroke-0, #E3E2E2)" strokeDasharray="6 6" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <BackgroundBorder9 />
      <BackgroundBorder10 />
      <BackgroundBorder11 />
      <BackgroundBorder12 />
      <BackgroundBorderShadow12 />
      <BackgroundBorderShadow13 />
    </div>
  );
}