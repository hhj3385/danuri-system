import svgPaths from "./svg-t5rnd3o5h8";

function Header() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[20px] h-[88px] items-center left-[326px] px-[32px] top-0 w-[2353px]" data-name="Header">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[1.7]">Menu Structure</p>
      </div>
      <div className="bg-[#d9d9d9] h-[25px] shrink-0 w-px" data-name="Header Divider" />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] min-h-px min-w-px relative text-[#5e5e5e] text-[24px]">
        <p className="leading-[1.5] whitespace-pre-wrap">1.2.1. 기본 요청 처리</p>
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
          <p className="leading-[31.5px]">서비스 요청 저장</p>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#eaeaea] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.1.2.5</p>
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
    <div className="absolute bg-[#226bef] content-stretch flex flex-col items-center justify-center left-[831px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[230px]" data-name="Background+Border+Shadow">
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

function Container31() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">요청 분류 내용 확인</p>
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.2</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container32 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1192px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[242px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container31 />
      <Margin2 />
    </div>
  );
}

function Container33() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">반려 사유 작성</p>
        </div>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.4</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container34 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1528px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[469px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container33 />
      <Margin3 />
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">답변/자료 제공</p>
        </div>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.5</p>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container36 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1526px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[574px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container35 />
      <Margin4 />
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">요청 긴급도 선택</p>
        </div>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.6</p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container38 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1203px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[864px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container37 />
      <Margin5 />
    </div>
  );
}

function Container39() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">변경 작업</p>
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.7</p>
      </div>
    </div>
  );
}

function Margin6() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container40 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow5() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1817px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[830px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container39 />
      <Margin6 />
    </div>
  );
}

function Container41() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">변경 완료</p>
        </div>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.8</p>
      </div>
    </div>
  );
}

function Margin7() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container42 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow6() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1817px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[1108px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container41 />
      <Margin7 />
    </div>
  );
}

function Container43() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">변경 결과 작성</p>
        </div>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.9</p>
      </div>
    </div>
  );
}

function Margin8() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container44 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow7() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[2084px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[1297px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container43 />
      <Margin8 />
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

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[18px] w-full">
        <p className="leading-[24px] whitespace-pre-wrap">목차</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] gap-[6px] items-start leading-[0] relative shrink-0 text-[18px] w-full" data-name="Container">
      <div className="flex flex-col justify-center relative shrink-0 text-black w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.1. 기본 요청 처리</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#9ca3af] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.2. 담당자 배정 및 이관</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.3. 변경 영향도 분석 및 계획 수립</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.4. 작업 승인 결재</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.6. 진행 상태 변경 및 테스트 검증</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.7. 배포 계획 수립 및 배포</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="Container">
      <Container48 />
      <Container49 />
      <Container50 />
      <Container51 />
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.2.5. 처리 내역 및 메모 이력 관리</p>
      </div>
      <Container52 />
      <Container53 />
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Container47 />
    </div>
  );
}

function Container45() {
  return (
    <div className="relative shrink-0 w-[367.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Container46 />
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="absolute bg-[rgba(249,250,251,0.3)] content-stretch flex flex-col inset-[32px_51px_1130px_2223px] items-start p-[24.8px] rounded-[6px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border-[#eee] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <Heading3Margin1 />
      <Container45 />
    </div>
  );
}

function Container54() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">{`긴급도OR영향도 >= 상`}</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow8() {
  return (
    <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col items-center justify-center left-[1516px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[713px]" data-name="Background+Border+Shadow">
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
          <p className="leading-[31.5px]">승인 여부</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow9() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1574px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[965px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container55 />
    </div>
  );
}

function Container56() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">테스트 통과</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow10() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[2121px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[988px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container56 />
    </div>
  );
}

function Container57() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">단순 문의</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow11() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1261px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[588px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container57 />
    </div>
  );
}

function Container58() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">반려 여부</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow12() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1261px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[482px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container58 />
    </div>
  );
}

function Container59() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">유형 의견 불일치</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow13() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1229px] min-w-[150px] px-[38.4px] py-[20.4px] rounded-[75px] top-[373px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container59 />
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Margin9() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[9px] relative">
        <Container60 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">담당자 확인</p>
        </div>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.1</p>
      </div>
    </div>
  );
}

function Margin10() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container62 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow14() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[854px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[588px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin9 />
      <Container61 />
      <Margin10 />
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-center text-white whitespace-nowrap">
        <p className="leading-[30px]">X</p>
      </div>
    </div>
  );
}

function Margin11() {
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
          <p className="leading-[31.5px]">요청 접수 반려</p>
        </div>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[16.5px] text-center text-white whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.11</p>
      </div>
    </div>
  );
}

function Margin12() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container65 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow15() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col items-center justify-center left-[2408px] min-w-[210px] pl-[56.43px] pr-[56.415px] py-[20.4px] rounded-[75px] top-[1106px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin11 />
      <Container64 />
      <Margin12 />
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-center text-white whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Margin13() {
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
          <p className="leading-[31.5px]">요청 처리 완료</p>
        </div>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[16.5px] text-center text-white whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.10</p>
      </div>
    </div>
  );
}

function Margin14() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container68 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow16() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col items-center justify-center left-[2408px] min-w-[210px] pl-[56.43px] pr-[56.415px] py-[20.4px] rounded-[75px] top-[1276px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin13 />
      <Container67 />
      <Margin14 />
    </div>
  );
}

function Container69() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">1.2.2</p>
        </div>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">담당자 배정 및 이관</p>
      </div>
    </div>
  );
}

function Margin15() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container70 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow17() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[852px] min-w-[210px] pl-[49.5px] pr-[47.5px] py-[20.4px] rounded-[75px] top-[428px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container69 />
      <Margin15 />
    </div>
  );
}

function Container71() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">1.2.4</p>
        </div>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">작업 승인 결재</p>
      </div>
    </div>
  );
}

function Margin16() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container72 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow18() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1549px] min-w-[210px] pl-[49.5px] pr-[47.5px] py-[20.4px] rounded-[75px] top-[827px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container71 />
      <Margin16 />
    </div>
  );
}

function Container73() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">1.2.5</p>
        </div>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[24px] relative shrink-0 text-[#9ca3af] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="mb-0">{`처리 내역 및 `}</p>
        <p>메모 이력 관리</p>
      </div>
    </div>
  );
}

function Margin17() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container74 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow19() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1814px] min-w-[210px] pl-[49.5px] pr-[47.5px] py-[20.4px] rounded-[75px] top-[958px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container73 />
      <Margin17 />
    </div>
  );
}

function Container75() {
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

function Container76() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[24px] relative shrink-0 text-[#9ca3af] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="mb-0">{`변경 영향도 분석 `}</p>
        <p>및 계획 수립</p>
      </div>
    </div>
  );
}

function Margin18() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container76 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow20() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1218px] min-w-[210px] pl-[49.5px] pr-[47.5px] py-[20.4px] rounded-[75px] top-[701px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container75 />
      <Margin18 />
    </div>
  );
}

function Container77() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">1.2.6</p>
        </div>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[24px] relative shrink-0 text-[#9ca3af] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="mb-0">{`진행 상태 변경 `}</p>
        <p>및 테스트 검증</p>
      </div>
    </div>
  );
}

function Margin19() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container78 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow21() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[2096px] min-w-[210px] pl-[49.5px] pr-[47.5px] py-[20.4px] rounded-[75px] top-[820px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container77 />
      <Margin19 />
    </div>
  );
}

function Container79() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">1.2.7</p>
        </div>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[24px] relative shrink-0 text-[#9ca3af] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="mb-0">배포 계획 수립</p>
        <p>및 배포</p>
      </div>
    </div>
  );
}

function Margin20() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container80 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow22() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[2101px] min-w-[210px] pl-[49.5px] pr-[47.5px] py-[20.4px] rounded-[75px] top-[1124px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container79 />
      <Margin20 />
    </div>
  );
}

function Container81() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">요청 유형 재할당</p>
        </div>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#666] text-[16.5px] text-center whitespace-nowrap">
        <p className="leading-[24.75px]">1.2.1.3</p>
      </div>
    </div>
  );
}

function Margin21() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container82 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow23() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-center justify-center left-[1518px] min-w-[210px] px-[63.42px] py-[20.4px] rounded-[75px] top-[362px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container81 />
      <Margin21 />
    </div>
  );
}

function BackgroundBorder9() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1511px] px-[9.8px] py-[3.8px] rounded-[6px] top-[503px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">T</p>
      </div>
    </div>
  );
}

function BackgroundBorder10() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1498px] px-[9.8px] py-[3.8px] rounded-[6px] top-[396px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">T</p>
      </div>
    </div>
  );
}

function BackgroundBorder11() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1511px] px-[9.8px] py-[3.8px] rounded-[6px] top-[610px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">T</p>
      </div>
    </div>
  );
}

function BackgroundBorder12() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1639px] px-[9.8px] py-[3.8px] rounded-[6px] top-[814px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">T</p>
      </div>
    </div>
  );
}

function BackgroundBorder13() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1802px] px-[9.8px] py-[3.8px] rounded-[6px] top-[864px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">T</p>
      </div>
    </div>
  );
}

function BackgroundBorder14() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[2195px] px-[9.8px] py-[3.8px] rounded-[6px] top-[1102px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">T</p>
      </div>
    </div>
  );
}

function BackgroundBorder15() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1325px] px-[9.8px] py-[3.8px] rounded-[6px] top-[468px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">F</p>
      </div>
    </div>
  );
}

function BackgroundBorder16() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1240px] px-[9.8px] py-[3.8px] rounded-[6px] top-[500px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">F</p>
      </div>
    </div>
  );
}

function BackgroundBorder17() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1324px] px-[9.8px] py-[3.8px] rounded-[6px] top-[574px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">F</p>
      </div>
    </div>
  );
}

function BackgroundBorder18() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1907px] px-[9.8px] py-[3.8px] rounded-[6px] top-[814px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">F</p>
      </div>
    </div>
  );
}

function BackgroundBorder19() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1959px] px-[9.8px] py-[3.8px] rounded-[6px] top-[814px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">F</p>
      </div>
    </div>
  );
}

function BackgroundBorder20() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[1324px] px-[9.8px] py-[3.8px] rounded-[6px] top-[687px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[16.5px] whitespace-nowrap">
        <p className="leading-[24.75px]">F</p>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">변경 영향도</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="relative shrink-0 w-[244px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container84 />
        <Container85 />
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-[244px]">
        <p className="leading-[33.6px] mb-0 whitespace-pre-wrap">기본값 : 하(low)</p>
        <ul>
          <li className="list-disc ms-[31.5px] whitespace-pre-wrap">
            <span className="leading-[33.6px]">서버 중단/핵심 코드 수정이 없을 때</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="h-[43px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start relative">
        <Container87 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow24() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[18px] h-[200px] items-start left-[817px] pb-[44.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[893px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container83 />
      <Container86 />
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">요청 긴급도</p>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="relative shrink-0 w-[244px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container89 />
        <Container90 />
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-[244px]">
        <p className="leading-[33.6px] mb-0 whitespace-pre-wrap">기본값 : 하(low)</p>
        <ul>
          <li className="list-disc ms-[31.5px] whitespace-pre-wrap">
            <span className="leading-[33.6px]">
              선택할 때 영향도와 함께
              <br aria-hidden="true" />
              복합적인 요소 고려.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="h-[43px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start relative">
        <Container92 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow25() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[18px] h-[200px] items-start left-[817px] pb-[44.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[1124px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container88 />
      <Container91 />
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">CAB 승인</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="relative shrink-0 w-[244px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container94 />
        <Container95 />
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-[244px]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[33.6px]">{`권한상 `}</span>
          <span className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[33.6px]">프로젝트 관리자</span>
          <span className="leading-[33.6px]">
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

function Container96() {
  return (
    <div className="h-[43px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start relative">
        <Container97 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow26() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[18px] h-[234px] items-start left-[1405px] pb-[44.4px] pt-[21.5px] px-[38.4px] rounded-[30px] top-[1107px] w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container93 />
      <Container96 />
    </div>
  );
}

function Container98() {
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
        <Container98 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow27() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[2572px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[1254px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin22 />
    </div>
  );
}

function Container99() {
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
        <Container99 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow28() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[66px] items-center justify-center left-[2579px] min-w-[10px] pl-[22.5px] pr-[21.5px] py-[20.4px] rounded-[75px] top-[1084px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin23 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="02 프로세스 정의서 - 기본 요청 처리">
      <Header />
      <div className="-translate-y-full absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-end leading-[0] left-[358px] text-[#555] text-[27px] top-[130px] tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[40.5px]">기본적인 SR 요청을 처리하기 위한 전체적인 프로세스</p>
      </div>
      <div className="-translate-y-full absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-end leading-[0] left-[358px] text-[#555] text-[16px] top-[1463px] tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[40.5px]">참고 : 기본 프로세스에는 가독성을 위해 알람 및 기록 등을 표시하지 않음. 세부 프로세스 참고</p>
      </div>
      <BackgroundBorderShadow />
      <Sidebar />
      <OverlayBorder />
      <OverlayBorderShadowOverlayBlur />
      <div className="absolute h-[56px] left-[967px] top-[370px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-7.2%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 60.0295">
            <path d="M1.5 0V56L9.5 46.7438" id="Vector 7" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[39.5px] left-[1340px] top-[442.5px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-10.2%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 43.5295">
            <path d="M1.5 0V39.5L9.5 30.2438" id="Vector 10" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[39.5px] left-[1340px] top-[333px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-10.2%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 43.5295">
            <path d="M1.5 0V39.5L9.5 30.2438" id="Vector 10" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[86.5px] left-[1488.5px] top-[273px] w-[165.5px]">
        <div className="absolute inset-[-0.46%_-0.3%_0_-0.91%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 167.5 86.9">
            <path d="M15.5 0.4L1.5 10.9H167V86.9" id="Vector 16" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[1448px] top-[412.5px] w-[70px]">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 1">
            <path d="M0 0.5H70" id="Vector 29" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[1420px] top-[518px] w-[98px]">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 98 1">
            <path d="M0 0.5H98" id="Vector 30" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[1420px] top-[626px] w-[98px]">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 98 1">
            <path d="M0 0.5H98" id="Vector 30" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[39.5px] left-[1340px] top-[545px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-10.2%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 43.5295">
            <path d="M1.5 0V39.5L9.5 30.2438" id="Vector 10" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[39.5px] left-[1340px] top-[661px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-10.2%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 43.5295">
            <path d="M1.5 0V39.5L9.5 30.2438" id="Vector 10" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[61px] left-[2210px] top-[1053.5px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-6.61%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 65.0295">
            <path d="M1.5 0V61L9.5 51.7438" id="Vector 37" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[61px] left-[2210px] top-[924px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-6.61%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 65.0295">
            <path d="M1.5 0V61L9.5 51.7438" id="Vector 37" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[61px] left-[2210px] top-[1233px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-6.61%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 65.0295">
            <path d="M1.5 0V61L9.5 51.7438" id="Vector 37" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[8px] items-center justify-center left-[2334px] top-[1335px] w-[74px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[74px] relative w-[8px]">
            <div className="absolute inset-[0_-14.19%_-5.45%_-18.75%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 78.0295">
                <path d={svgPaths.p230ccfe0} id="Vector 44" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[39.5px] left-[1923px] top-[914px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-10.2%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 43.5295">
            <path d="M1.5 0V39.5L9.5 30.2438" id="Vector 10" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[39.5px] left-[1923px] top-[1064px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-10.2%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 43.5295">
            <path d="M1.5 0V39.5L9.5 30.2438" id="Vector 10" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[39.5px] left-[1654px] top-[786px] w-[8px]">
        <div className="absolute inset-[0_-4.73%_-3.4%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.87829 40.8432">
            <path d="M0.5 0V39.5L8.5 30.2438" id="Vector 32" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[39.5px] left-[1654px] top-[925px] w-[8px]">
        <div className="absolute inset-[0_-4.73%_-3.4%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.87829 40.8432">
            <path d="M0.5 0V39.5L8.5 30.2438" id="Vector 32" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[128px] items-center justify-center left-[1731px] top-[872px] w-[85.5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[85.5px] relative w-[128px]">
            <div className="absolute inset-[0_-0.3%_-1.57%_-0.39%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 128.878 86.8432">
                <path d={svgPaths.pca08b00} id="Vector 34" stroke="var(--stroke-0, black)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[255.5px] items-center justify-center left-[1967px] top-[769.5px] w-[384px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[384px] relative w-[255.5px]">
            <div className="absolute inset-[-0.1%_-0.2%_-0.13%_-0.2%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 256.5 384.9">
                <path d={svgPaths.p3b8c5c0} id="Vector 42" stroke="var(--stroke-0, black)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[501.5px] items-center justify-center left-[1187.5px] top-[502.5px] w-[387.498px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[387.498px] relative w-[501.5px]">
            <div className="absolute inset-[-0.13%_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 502.354 387.998">
                <path d={svgPaths.p2566ace0} id="Vector 41" stroke="var(--stroke-0, black)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[292px] items-center justify-center left-[2029px] top-[866.5px] w-[67px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[67px] relative w-[292px]">
            <div className="absolute inset-[0_-0.33%_-4.75%_-0.51%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 294.455 70.1848">
                <path d={svgPaths.pcb95c00} id="Vector 36" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[67px] left-[1748px] top-[758.5px] w-[182px]">
        <div className="absolute inset-[-2.24%_-0.62%_-6.01%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 183.135 72.5295">
            <path d="M0 1.5H174V68.5L182 59.2438" id="Vector 33" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[60px] left-[1341px] top-[802px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-6.72%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 64.0295">
            <path d="M1.5 0V60L9.5 50.7438" id="Vector 14" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[56px] left-[969px] top-[529px] w-[8px]">
        <div className="absolute inset-[0_-14.19%_-7.2%_-18.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6349 60.0295">
            <path d="M1.5 0V56L9.5 46.7438" id="Vector 7" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[391px] left-[1081.5px] top-[269px] w-[109.5px]">
        <div className="absolute inset-[-0.23%_-2.72%_-0.38%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 112.483 393.395">
            <path d={svgPaths.p3418d00} id="Vector 9" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[169.5px] left-[1476px] top-[745.5px] w-[40px]">
        <div className="absolute inset-[-0.5%_-7.13%_-0.88%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.8515 171.85">
            <path d={svgPaths.p1ba9d770} id="Vector 28" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
      <BackgroundBorderShadow3 />
      <BackgroundBorderShadow4 />
      <BackgroundBorderShadow5 />
      <BackgroundBorderShadow6 />
      <BackgroundBorderShadow7 />
      <OverlayBorder1 />
      <BackgroundBorderShadow8 />
      <BackgroundBorderShadow9 />
      <BackgroundBorderShadow10 />
      <BackgroundBorderShadow11 />
      <BackgroundBorderShadow12 />
      <BackgroundBorderShadow13 />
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
      <BackgroundBorder9 />
      <BackgroundBorder10 />
      <BackgroundBorder11 />
      <BackgroundBorder12 />
      <BackgroundBorder13 />
      <BackgroundBorder14 />
      <BackgroundBorder15 />
      <BackgroundBorder16 />
      <BackgroundBorder17 />
      <BackgroundBorder18 />
      <BackgroundBorder19 />
      <BackgroundBorder20 />
      <div className="absolute h-[129.5px] left-[968.5px] top-[761.5px] w-[249.5px]">
        <div className="absolute inset-[-1.16%_0_0_-0.6%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 251 131">
            <path d="M1.5 131V1.5H251" id="Vector 24" stroke="var(--stroke-0, #E3E2E2)" strokeDasharray="6 6" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[256px] left-[1115.5px] top-[970px] w-[227px]">
        <div className="absolute inset-[0_-0.66%_-0.59%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 228.5 257.5">
            <path d="M0 256H227V0" id="Vector 25" stroke="var(--stroke-0, #E3E2E2)" strokeDasharray="6 6" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[314px] left-[1560px] top-[909.5px] w-0">
        <div className="absolute inset-[0_-1.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 314">
            <path d="M1.5 314V308.5V0" id="Vector 27" stroke="var(--stroke-0, #E3E2E2)" strokeDasharray="6 6" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <BackgroundBorderShadow24 />
      <BackgroundBorderShadow25 />
      <BackgroundBorderShadow26 />
      <div className="absolute h-[697.5px] left-[1780px] top-[622px] w-[634.5px]">
        <div className="absolute inset-[0_-0.2%_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 635.755 698.5">
            <path d="M0 0.5H602V698H634.5L625 689" id="Vector 17" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[582px] left-[1779px] top-[522px] w-[751px]">
        <div className="absolute inset-[0_0_-0.3%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 751.5 584.217">
            <path d="M0 0.5H751V582.5L740.5 566" id="Vector 26" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <BackgroundBorderShadow27 />
      <BackgroundBorderShadow28 />
    </div>
  );
}