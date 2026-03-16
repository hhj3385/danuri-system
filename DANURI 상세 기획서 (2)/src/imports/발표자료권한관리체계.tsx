import svgPaths from "./svg-wgktnifnoc";

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">LEVEL 1</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[16px] whitespace-nowrap">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] relative w-full">
          <Container3 />
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="content-stretch flex flex-col items-start pl-[12px] relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] w-full">
          <p className="leading-[28px] whitespace-pre-wrap">일반 사용자</p>
        </div>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">챗봇 위젯 이용</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin1 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">단순 문의 및 FAQ 조회</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin2 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">자동 응답 수신</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[7.8px] items-start pl-[12px] relative w-full">
        <Container6 />
        <Container7 />
        <Container8 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 w-[236.93px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative w-full">
        <Container2 />
        <Heading1 />
        <Container5 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] w-full">
          <p className="leading-[15px] whitespace-pre-wrap">BASIC ACCESS</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-solid border-t-[0.533px] inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pl-[12px] pt-[16.533px] relative w-full">
        <Container9 />
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="flex-[1_0_0] min-h-[31.530000686645508px] min-w-px relative w-[236.93px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-end min-h-[inherit] pt-[56.9px] relative size-full">
        <HorizontalBorder />
      </div>
    </div>
  );
}

function Level() {
  return (
    <div className="bg-white flex-[1_0_0] h-[280px] min-h-px min-w-px relative rounded-[8px]" data-name="Level 1">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-between pb-[20.54px] pt-[20.53px] px-[20.533px] relative size-full">
          <Container1 />
          <Margin3 />
          <div className="absolute bg-[#e5e7eb] bottom-[0.54px] left-[0.53px] top-[0.53px] w-[4px]" data-name="Background" />
          <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#060606] text-[10px] text-right tracking-[0.5px] uppercase w-[299px]">
            <p className="leading-[15px] whitespace-pre-wrap">연계 사이트 / 고객 페이지 이용자</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">LEVEL 2</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[16px] whitespace-nowrap">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] relative w-full">
          <Container12 />
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="content-stretch flex flex-col items-start pl-[12px] relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] w-full">
          <p className="leading-[28px] whitespace-pre-wrap">플랫폼 파트너</p>
        </div>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pt-[4px] top-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid','Noto_Sans:Black',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 900" }}>
        <p className="leading-[10px]">+</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <Margin4 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[20px] justify-center leading-[0] left-[16.75px] text-[#6b7280] text-[13px] top-[9.33px] w-[125.39px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">Level 1 기능 전체 포함</p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pt-[4px] top-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <Margin5 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[20px] justify-center leading-[0] left-[16.75px] text-[#4b5563] text-[13px] top-[9.33px] w-[139.598px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">운영 관련 문의 (기술지원)</p>
      </div>
    </div>
  );
}

function Margin6() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pt-[4px] top-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <Margin6 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[20px] justify-center leading-[0] left-[16.75px] text-[#4b5563] text-[13px] top-[9.33px] w-[144.282px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">운영자료(가이드라인) 요청</p>
      </div>
    </div>
  );
}

function Margin7() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pt-[4px] top-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <Margin7 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[20px] justify-center leading-[0] left-[16.75px] text-[#4b5563] text-[13px] top-[9.33px] w-[87.044px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">SR 생성 및 추적</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[8px] items-start pl-[12px] relative w-full">
        <Container15 />
        <Container16 />
        <Container17 />
        <Container18 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 w-[236.94px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative w-full">
        <Container11 />
        <Heading2 />
        <Container14 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] w-full">
          <p className="leading-[15px] whitespace-pre-wrap">OPERATIONAL ACCESS</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-solid border-t-[0.533px] inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pl-[12px] pt-[16.533px] relative w-full">
        <Container19 />
      </div>
    </div>
  );
}

function Margin8() {
  return (
    <div className="flex-[1_0_0] min-h-[31.530000686645508px] min-w-px relative w-[236.94px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-end min-h-[inherit] pt-[109.4px] relative size-full">
        <HorizontalBorder1 />
      </div>
    </div>
  );
}

function Level1() {
  return (
    <div className="bg-white flex-[1_0_0] h-[360px] min-h-px min-w-px relative rounded-[8px]" data-name="Level 2">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-between pb-[20.53px] pt-[20.54px] px-[20.533px] relative size-full">
          <Container10 />
          <Margin8 />
          <div className="absolute bg-[#9ca3af] bottom-[0.53px] left-[0.53px] top-[0.54px] w-[4px]" data-name="Background" />
          <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#060606] text-[10px] text-right tracking-[0.5px] uppercase w-[299px]">
            <p className="leading-[15px] whitespace-pre-wrap">연계 플랫폼 담당자 / 사이트 별 거래처</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap">
        <p className="leading-[16px]">LEVEL 3</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-0 pl-[12px] pt-[8px] right-0 top-0" data-name="Container">
      <Container22 />
      <Container23 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pl-[12px] right-0 top-[40px]" data-name="Heading 3">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[20px] text-black whitespace-nowrap">
        <p className="leading-[28px]">플랫폼 관리자</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pl-[12px] right-0 top-[72px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[11px] whitespace-nowrap">
        <p className="leading-[16.5px]">독립된 사이트 관리 권한</p>
      </div>
    </div>
  );
}

function Margin9() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid','Noto_Sans:Black',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 900" }}>
        <p className="leading-[10px]">+</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin9 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">Level 1~2 기능 전체 포함</p>
      </div>
    </div>
  );
}

function Margin10() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 w-[197.73px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative w-full">
        <Margin10 />
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[13px] text-black whitespace-nowrap">
          <p className="leading-[19.5px]">자사 SR 관리자 페이지 접속</p>
        </div>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0 w-[181.73px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[12.5px] relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">
          <p className="mb-0">고객사별 독립된 대시보드 제공으로 자율적</p>
          <p>인 SR 관리 가능</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#72a1ff] border-solid inset-0 pointer-events-none rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col gap-[3.75px] items-end p-[12.533px] relative w-full">
          <Container27 />
          <Container28 />
        </div>
      </div>
    </div>
  );
}

function Margin11() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin11 />
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">통계 리포트 다운로드 (자사 데이터)</p>
      </div>
    </div>
  );
}

function Margin12() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin12 />
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">담당자 배정 및 처리 확인</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[11.8px] items-start left-0 pl-[12px] right-0 top-[108.49px]" data-name="Container">
      <Container26 />
      <BackgroundBorderShadow />
      <Container29 />
      <Container30 />
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[276.57px] relative shrink-0 w-[234.8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container21 />
        <Heading3 />
        <Container24 />
        <Container25 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-black w-full">
          <p className="leading-[15px] whitespace-pre-wrap">SITE ADMIN ACCESS</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t-[0.533px] inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pl-[12px] pt-[16.533px] relative w-full">
        <Container31 />
      </div>
    </div>
  );
}

function Margin13() {
  return (
    <div className="h-[101px] min-h-[31.530000686645508px] relative shrink-0 w-[234px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-end min-h-[inherit] pt-[70px] relative size-full">
        <HorizontalBorder2 />
      </div>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-black content-stretch flex h-[24px] items-start px-[8px] py-[1.7px] relative rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0" data-name="Background+Shadow">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-white tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">CORE FEATURE</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute h-[32px] left-[9.84%] right-[5.93%] top-[413.68px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[38px] items-start pb-[0.66px] pt-[4.94px] relative size-full">
        <BackgroundShadow />
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#060606] text-[10px] text-right tracking-[0.5px] uppercase w-[148px]">
          <p className="leading-[15px] whitespace-pre-wrap">NIA 담당자 / 운영사업단 직원</p>
        </div>
      </div>
    </div>
  );
}

function Level3Core() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] h-[467px] min-h-px min-w-px relative rounded-[8px]" data-name="Level 3: 고객사 관리자 (Core">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[21.61px] pt-[36px] px-[21.6px] relative size-full">
          <Container20 />
          <Margin13 />
          <Container32 />
          <div className="absolute bg-black bottom-[1.6px] left-[1.6px] top-[1.6px] w-[4px]" data-name="Background" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container33() {
  return <div className="absolute h-[32px] left-[7.67%] right-[5.79%] top-[0.68px]" data-name="Container" />;
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">LEVEL 4</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[16px] whitespace-nowrap">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] relative w-full">
          <Container36 />
          <Container37 />
        </div>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="content-stretch flex flex-col items-start pl-[12px] relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] w-full">
          <p className="leading-[28px] whitespace-pre-wrap">시스템 관리자</p>
        </div>
      </div>
    </div>
  );
}

function Margin14() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid','Noto_Sans:Black',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 900" }}>
        <p className="leading-[10px]">+</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin14 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">모든 기능 전체 포함</p>
      </div>
    </div>
  );
}

function Margin15() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin15 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">전체 사이트 SR 통합 관리</p>
      </div>
    </div>
  );
}

function Margin16() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin16 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">시스템 설정 및 권한 관리</p>
      </div>
    </div>
  );
}

function Margin17() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin17 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">감사 로그 조회 및 보안 관리</p>
      </div>
    </div>
  );
}

function Margin18() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[10px]"></p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Margin18 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[13px] whitespace-nowrap">
        <p className="leading-[19.5px]">전체 통계 및 리포팅</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[7.7px] items-start pl-[12px] relative w-full">
        <Container39 />
        <Container40 />
        <Container41 />
        <Container42 />
        <Container43 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0 w-[236.93px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start pt-[12px] relative w-full">
        <Container35 />
        <Heading4 />
        <Container38 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] w-full">
          <p className="leading-[15px] whitespace-pre-wrap">SUPER ADMIN ACCESS</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-solid border-t-[0.533px] inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pl-[12px] pt-[16.533px] relative w-full">
        <Container44 />
      </div>
    </div>
  );
}

function Margin19() {
  return (
    <div className="flex-[1_0_0] min-h-[31.530000686645508px] min-w-px relative w-[236.93px]" data-name="Margin">
      <div className="flex flex-col justify-end min-h-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-end min-h-[inherit] pt-[241.9px] relative size-full">
          <HorizontalBorder3 />
        </div>
      </div>
    </div>
  );
}

function Level2() {
  return (
    <div className="bg-white flex-[1_0_0] h-[520px] min-h-px min-w-px relative rounded-[8px]" data-name="Level 4">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-between pb-[20.54px] pt-[20.53px] px-[20.533px] relative size-full">
          <Container33 />
          <Container34 />
          <Margin19 />
          <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#060606] text-[10px] text-right tracking-[0.5px] uppercase w-[299px]">
            <p className="leading-[15px] whitespace-pre-wrap">시스템개발자 / 운영사업단 PM</p>
          </div>
          <div className="absolute bg-[#ef4444] bottom-[0.54px] left-[0.53px] top-[0.53px] w-[4px]" data-name="Background" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex gap-[24px] h-[663px] items-end justify-center relative shrink-0 w-full z-[2]" data-name="Container">
      <Level />
      <Level1 />
      <Level3Core />
      <Level2 />
    </div>
  );
}

function Container46() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-black uppercase whitespace-nowrap">
          <p className="leading-[16px]">Key Value</p>
        </div>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[0px] whitespace-nowrap">
          <p className="text-[24px]">
            <span className="leading-[16px]">{`고객사별로 독립된 `}</span>
            <span className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[16px] text-black">관리자 페이지 권한</span>
            <span className="leading-[16px]">을 부여하여, 자율적인 SR 관리와 데이터 접근성을 보장합니다.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex gap-[16px] items-center px-[24.533px] py-[8.533px] relative rounded-[9999px] self-stretch shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container46 />
      <div className="bg-[#d1d5db] h-[12px] shrink-0 w-px" data-name="Vertical Divider" />
      <Container47 />
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder />
    </div>
  );
}

function Margin20() {
  return (
    <div className="content-stretch flex flex-col h-[90px] items-start pt-[32px] relative shrink-0 w-full z-[1]" data-name="Margin">
      <Container45 />
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col inset-[44.28px_0_26.65px_0] isolate items-start justify-center px-[48px] py-[32px]" data-name="Background">
      <Container />
      <Margin20 />
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-0.5px] whitespace-nowrap">
          <p className="leading-[28px]">권한 관리 체계</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[3.6px] relative shrink-0" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-b-[1.6px] border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap">
        <p className="leading-[16px]">4-LEVEL ACCESS CONTROL</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">{`SECURITY & EFFICIENCY`}</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <HorizontalBorder4 />
      <Container49 />
    </div>
  );
}

function Margin21() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-[305.95001220703125px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end min-w-[inherit] pl-[760.45px] relative w-full">
          <Container48 />
        </div>
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder() {
  return (
    <div className="absolute bg-white content-stretch flex h-[100px] items-center left-0 pb-[0.533px] px-[48px] right-0 top-0" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[0.533px] border-solid inset-0 pointer-events-none" />
      <Heading />
      <Margin21 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="relative shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-2px_rgba(0,0,0,0.05)] size-full" data-name="발표자료 - 권한 관리 체계" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(240, 240, 240) 0%, rgb(240, 240, 240) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Background />
      <BackgroundHorizontalBorder />
      <div className="absolute inset-[0_97.77%_97.1%_0]" data-name="Vector">
        <div className="absolute inset-[-7.98%_-7.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.5 36.3333">
            <path d={svgPaths.p1130e00} id="Vector" stroke="var(--stroke-0, #C4C4C4)" strokeLinejoin="round" strokeWidth="5" />
          </svg>
        </div>
      </div>
    </div>
  );
}