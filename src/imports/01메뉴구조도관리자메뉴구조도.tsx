import svgPaths from "./svg-ybgcocnu2h";

function Header() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[20px] h-[88px] items-center left-[326px] px-[32px] top-0 w-[2353px]" data-name="Header">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[1.7]">Menu Structure</p>
      </div>
      <div className="bg-[#d9d9d9] h-[25px] shrink-0 w-px" data-name="Header Divider" />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] min-h-px min-w-px relative text-[#5e5e5e] text-[24px]">
        <p className="leading-[1.5] whitespace-pre-wrap">관리자 메뉴 구조</p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col h-[18px] items-start pr-[12px] relative shrink-0 w-[30px]" data-name="Margin">
      <div className="bg-black rounded-[3px] shrink-0 size-[18px]" data-name="Background" />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">루트 노드</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center relative">
        <Margin />
        <Container1 />
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col h-[18px] items-start pr-[12px] relative shrink-0 w-[30px]" data-name="Margin">
      <div className="bg-white relative rounded-[3px] shrink-0 size-[18px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">1차 메뉴</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center relative">
        <Margin1 />
        <Container3 />
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col h-[18px] items-start pr-[12px] relative shrink-0 w-[30px]" data-name="Margin">
      <div className="bg-white relative rounded-[14998.5px] shrink-0 size-[18px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border-[#9ca3af] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[14998.5px]" />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[24px]">하위 기능</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center relative">
        <Margin2 />
        <Container5 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="absolute bg-white bottom-[25.49px] right-[25.09px] rounded-[9px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[9px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start p-[18.8px] relative">
        <Container />
        <Container2 />
        <Container4 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="absolute bg-[#f9fafb] inset-[242px_128px_118px_408px] rounded-[12px]" data-name="Background+Border">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[1.5px] relative rounded-[inherit] size-full">
        <BackgroundBorderShadow />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap">
          <p className="leading-[24px]"></p>
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-white tracking-[0.675px] whitespace-nowrap">
          <p className="leading-[42px]">DANURI 관리자 시스템</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-black relative rounded-[12px] self-stretch shrink-0" data-name="Background+Border+Shadow">
      <div className="content-stretch flex gap-[18px] h-full items-center overflow-clip px-[50.4px] py-[20.4px] relative rounded-[inherit]">
        <Container7 />
        <Container8 />
      </div>
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_15px_22.5px_-4.5px_rgba(0,0,0,0.1),0px_6px_9px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorderShadow1 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[48px] relative shrink-0 w-full" data-name="Margin">
      <Container6 />
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">대시보드</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container12 />
        <Container13 />
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col items-start pb-[24.81px] pt-[18.795px] px-[18.8px] relative w-full">
        <Container11 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[35.2px_1440px_307.4px_0] items-start" data-name="Container">
      <Margin4 />
      <BackgroundBorder1 />
    </div>
  );
}

function Margin5() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">SR 관리</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container15 />
        <Container16 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• SR 목록/상세</p>
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 담당자 배정</p>
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 해결 처리</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-l-[2.4px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pl-[14.4px] relative w-full">
        <Container17 />
        <Container18 />
        <Container19 />
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[18.8px] relative w-full">
        <Container14 />
        <VerticalBorder />
      </div>
    </div>
  );
}

function Component2Sr() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[35.2px_1080px_307.4px_360px] items-start" data-name="2. SR">
      <Margin5 />
      <BackgroundBorder2 />
    </div>
  );
}

function Margin6() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">사이트 관리</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container22 />
        <Container23 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 사이트 목록</p>
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• API 키 관리</p>
        </div>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 설정 관리</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder1() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-l-[2.4px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pl-[14.4px] relative w-full">
        <Container24 />
        <Container25 />
        <Container26 />
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[18.8px] relative w-full">
        <Container21 />
        <VerticalBorder1 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[35.2px_720px_307.4px_720px] items-start" data-name="Container">
      <Margin6 />
      <BackgroundBorder3 />
    </div>
  );
}

function Margin7() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">SLA 관리</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container28 />
        <Container29 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 정책 관리</p>
        </div>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 사이트별 설정</p>
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 준수율 모니터링</p>
        </div>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• SLA 리포트</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder2() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l-[2.4px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pl-[14.4px] relative w-full">
        <Container30 />
        <Container31 />
        <Container32 />
        <Container33 />
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-black content-stretch flex items-start px-[9px] py-[2.55px] relative rounded-bl-[6px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[15px] text-white tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[22.5px]">NEW</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute right-[0.48px] top-[0.79px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.005px] pt-[7.395px] relative">
        <Background1 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start pb-[18.81px] pt-[24.795px] px-[18.8px] relative w-full">
          <Container27 />
          <VerticalBorder2 />
          <Container34 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Component4SlaNew() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[35.2px_360px_307.4px_1080px] items-start" data-name="4. SLA 관리 (NEW">
      <Margin7 />
      <BackgroundBorderShadow2 />
    </div>
  );
}

function Margin8() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">지식베이스</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container36 />
        <Container37 />
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 항목 관리</p>
        </div>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 카테고리</p>
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 검색 키워드</p>
        </div>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 조회 통계</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder3() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l-[2.4px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pl-[14.4px] relative w-full">
        <Container38 />
        <Container39 />
        <Container40 />
        <Container41 />
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-black content-stretch flex items-start px-[9px] py-[2.55px] relative rounded-bl-[6px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[15px] text-white tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[22.5px]">NEW</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="absolute right-[0.48px] top-[0.79px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.005px] pt-[7.395px] relative">
        <Background2 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start pb-[18.81px] pt-[24.795px] px-[18.8px] relative w-full">
          <Container35 />
          <VerticalBorder3 />
          <Container42 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Component5New() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[35.2px_0_307.4px_1440px] items-start" data-name="5. 지식베이스 (NEW">
      <Margin8 />
      <BackgroundBorderShadow3 />
    </div>
  );
}

function Margin9() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">파일 관리</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container44 />
        <Container45 />
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• SR 첨부파일</p>
        </div>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 지식베이스 파일</p>
        </div>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 공통 라이브러리</p>
        </div>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 버전 관리</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder4() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l-[2.4px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pl-[14.4px] relative w-full">
        <Container46 />
        <Container47 />
        <Container48 />
        <Container49 />
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-black content-stretch flex items-start px-[9px] py-[2.55px] relative rounded-bl-[6px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[15px] text-white tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[22.5px]">NEW</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="absolute right-[0.48px] top-[0.79px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.005px] pt-[7.395px] relative">
        <Background3 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start pb-[18.81px] pt-[24.795px] px-[18.8px] relative w-full">
          <Container43 />
          <VerticalBorder4 />
          <Container50 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Component6New() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[331.2px_1440px_11.4px_0] items-start" data-name="6. 파일 관리 (NEW">
      <Margin9 />
      <BackgroundBorderShadow4 />
    </div>
  );
}

function Margin10() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">메일 관리</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container52 />
        <Container53 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 템플릿 관리</p>
        </div>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 발송 이력</p>
        </div>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 발송 통계</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder5() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l-[2.4px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pl-[14.4px] relative w-full">
        <Container54 />
        <Container55 />
        <Container56 />
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-black content-stretch flex items-start px-[9px] py-[2.55px] relative rounded-bl-[6px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[15px] text-white tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[22.5px]">NEW</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="absolute right-[0.48px] top-[0.79px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.005px] pt-[7.395px] relative">
        <Background4 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow5() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start pb-[18.81px] pt-[24.795px] px-[18.8px] relative w-full">
          <Container51 />
          <VerticalBorder5 />
          <Container57 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Component7New() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[331.2px_-7px_11.4px_1447px] items-start" data-name="7. 메일 관리 (NEW">
      <Margin10 />
      <BackgroundBorderShadow5 />
    </div>
  );
}

function Margin11() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">통계/리포트</p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container59 />
        <Container60 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• SR 처리 통계</p>
        </div>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 담당자 성과</p>
        </div>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 사이트별 통계</p>
        </div>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 기간별 리포트</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder6() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l-[2.4px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pl-[14.4px] relative w-full">
        <Container61 />
        <Container62 />
        <Container63 />
        <Container64 />
      </div>
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-black content-stretch flex items-start px-[9px] py-[2.55px] relative rounded-bl-[6px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[15px] text-white tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[22.5px]">NEW</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="absolute right-[0.48px] top-[0.79px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.005px] pt-[7.395px] relative">
        <Background5 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow6() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start pb-[18.81px] pt-[24.795px] px-[18.8px] relative w-full">
          <Container58 />
          <VerticalBorder6 />
          <Container65 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Component8New() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[331.2px_361px_11.4px_1079px] items-start" data-name="8. 통계/리포트 (NEW">
      <Margin11 />
      <BackgroundBorderShadow6 />
    </div>
  );
}

function Margin12() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">마이페이지</p>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container67 />
        <Container68 />
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 프로필/비밀번호</p>
        </div>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 알림 설정</p>
        </div>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 활동 내역</p>
        </div>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 개인 설정</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder7() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l-[2.4px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pl-[14.4px] relative w-full">
        <Container69 />
        <Container70 />
        <Container71 />
        <Container72 />
      </div>
    </div>
  );
}

function Background6() {
  return (
    <div className="bg-black content-stretch flex items-start px-[9px] py-[2.55px] relative rounded-bl-[6px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[15px] text-white tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[22.5px]">NEW</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="absolute right-[0.48px] top-[0.79px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.005px] pt-[7.395px] relative">
        <Background6 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow7() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start pb-[18.81px] pt-[24.795px] px-[18.8px] relative w-full">
          <Container66 />
          <VerticalBorder7 />
          <Container73 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Component9New() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[331.2px_721px_11.4px_719px] items-start" data-name="9. 마이페이지 (NEW">
      <Margin12 />
      <BackgroundBorderShadow7 />
    </div>
  );
}

function Margin13() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-center px-[167.25px] relative shrink-0 w-[336px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[36px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[21px] text-black whitespace-nowrap">
        <p className="leading-[30px]">시스템 설정</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container75 />
        <Container76 />
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 기본 설정</p>
        </div>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 권한 관리</p>
        </div>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 사용자 관리</p>
        </div>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="relative shrink-0 w-[283.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[15px] whitespace-nowrap">
          <p className="leading-[22.5px]">• 감사 로그</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder8() {
  return (
    <div className="relative shrink-0 w-[298.395px]" data-name="VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l-[2.4px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pl-[14.4px] relative w-full">
        <Container77 />
        <Container78 />
        <Container79 />
        <Container80 />
      </div>
    </div>
  );
}

function Background7() {
  return (
    <div className="bg-black content-stretch flex items-start px-[9px] py-[2.55px] relative rounded-bl-[6px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[15px] text-white tracking-[0.75px] whitespace-nowrap">
        <p className="leading-[22.5px]">NEW</p>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="absolute right-[0.48px] top-[0.79px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.005px] pt-[7.395px] relative">
        <Background7 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow8() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start pb-[18.81px] pt-[24.795px] px-[18.8px] relative w-full">
          <Container74 />
          <VerticalBorder8 />
          <Container81 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Component10New() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] inset-[331.2px_1089px_11.4px_351px] items-start" data-name="10. 시스템 설정 (NEW">
      <Margin13 />
      <BackgroundBorderShadow8 />
    </div>
  );
}

function Container9() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <Container10 />
      <Component2Sr />
      <Container20 />
      <Component4SlaNew />
      <Component5New />
      <Component6New />
      <Component7New />
      <Component8New />
      <Component9New />
      <Component10New />
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[865px] items-center justify-center left-[543px] overflow-clip px-[72px] py-[48px] top-[342px] w-[1920px]" data-name="Background">
      <div className="absolute inset-[-360px_360px_360px_-360px] opacity-3" data-name="Gradient" style={{ backgroundImage: "linear-gradient(rgb(0, 0, 0) 2.5%, rgba(0, 0, 0, 0) 2.5%), linear-gradient(90deg, rgb(0, 0, 0) 2.5%, rgba(0, 0, 0, 0) 2.5%)" }} />
      <div className="-translate-x-1/2 absolute bg-[#d1d5db] h-[48px] left-1/2 top-[162px] w-[1.5px]" data-name="Vertical Divider" />
      <div className="absolute bg-[#d1d5db] h-[1.5px] left-[96px] right-[96px] top-[210px]" data-name="Horizontal Divider" />
      <Margin3 />
      <Container9 />
    </div>
  );
}

function SidebarSubsection() {
  return (
    <div className="h-[57px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#a4a5a5] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">챗봇 위젯</p>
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
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#226bef] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">관리자 메뉴</p>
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

function Sidebar() {
  return (
    <div className="content-stretch flex flex-col gap-[52px] items-start relative shrink-0" data-name="Sidebar">
      <p className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[32px] text-black">메뉴구조도</p>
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

function Sidebar1({ className }: { className?: string }) {
  return (
    <div className={className || "absolute bg-[#eff1f4] content-stretch flex h-[1508px] items-start left-0 px-[32px] py-[60px] top-0"} data-name="Sidebar/베리언트2">
      <Sidebar />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="01 메뉴 구조도 - 관리자메뉴 구조도">
      <Header />
      <div className="-translate-y-full absolute flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] left-[358px] text-[0px] text-black top-[130px] whitespace-nowrap">
        <p className="text-[21px]">
          <span className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[1.5] text-[#226bef]">Tip</span>
          <span className="font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[1.5]">{`  피그잼파일에서 작업한 메뉴구조도를 PNG로 복사하여 붙여 넣습니다. `}</span>
        </p>
      </div>
      <BackgroundBorder />
      <Background />
      <Sidebar1 />
    </div>
  );
}