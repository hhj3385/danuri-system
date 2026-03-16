import svgPaths from "./svg-c61dpe54ti";

function Header() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[20px] h-[88px] items-center left-[326px] px-[32px] top-0 w-[2353px]" data-name="Header">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[1.7]">Menu Structure</p>
      </div>
      <div className="bg-[#d9d9d9] h-[25px] shrink-0 w-px" data-name="Header Divider" />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] min-h-px min-w-px relative text-[#5e5e5e] text-[24px]">
        <p className="leading-[1.5] whitespace-pre-wrap">위젯 전체 구조도</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">외부 웹사이트</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container1 />
        <Container2 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-full">
        <p className="leading-[33.6px] whitespace-pre-wrap">호스트 환경 (Host Environment)</p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="-translate-y-1/2 absolute flex flex-col h-[29.61px] justify-center left-0 text-black top-[14.81px] w-[7.403px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">스크립트 로드</p>
        </div>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="-translate-y-1/2 absolute flex flex-col h-[29.61px] justify-center left-0 text-black top-[14.81px] w-[7.403px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">초기화 파라미터 전달</p>
        </div>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="-translate-y-1/2 absolute flex flex-col h-[29.61px] justify-center left-0 text-black top-[14.81px] w-[7.403px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">Z-Index 레이어 관리</p>
        </div>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="List">
      <Item />
      <Item1 />
      <Item2 />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Container4 />
        <List />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="absolute bg-[#fafafa] content-stretch flex flex-col gap-[18px] items-start left-[476px] pb-[44.4px] pt-[38.4px] px-[38.4px] top-[325px] w-[390px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container />
      <Container3 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">DANURI 서비스데스크</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container6 />
        <Container7 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-full">
        <p className="leading-[33.6px] whitespace-pre-wrap">호스트 환경 (Host Environment)</p>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="-translate-y-1/2 absolute flex flex-col h-[29.61px] justify-center left-0 text-black top-[14.81px] w-[7.403px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">SR 티켓 대시보드</p>
        </div>
      </div>
    </div>
  );
}

function Item4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="-translate-y-1/2 absolute flex flex-col h-[29.61px] justify-center left-0 text-black top-[14.81px] w-[7.403px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#444] w-[189px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">SR 티켓 관리</p>
        </div>
      </div>
    </div>
  );
}

function Item5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="-translate-y-1/2 absolute flex flex-col h-[29.61px] justify-center left-0 text-black top-[14.81px] w-[7.403px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">사이트 관리</p>
        </div>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="List">
      <Item3 />
      <Item4 />
      <Item5 />
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Container9 />
        <List1 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="absolute bg-[#fafafa] content-stretch flex flex-col gap-[18px] items-start left-[476px] pb-[44.4px] pt-[38.4px] px-[38.4px] top-[970px] w-[390px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container5 />
      <Container8 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-white whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-white whitespace-nowrap">
        <p className="leading-[40.5px]">DANURI 위젯</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container11 />
        <Container12 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[21px] text-white w-full">
        <p className="leading-[33.6px] whitespace-pre-wrap">위젯 코어 (Widget Core)</p>
      </div>
    </div>
  );
}

function Item6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="-translate-y-1/2 absolute flex flex-col h-[29.61px] justify-center left-0 text-black top-[14.81px] w-[7.403px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#ccc] whitespace-nowrap">
          <p className="leading-[31.2px]">상태 관리 (State)</p>
        </div>
      </div>
    </div>
  );
}

function Item7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="-translate-y-1/2 absolute flex flex-col h-[29.61px] justify-center left-0 text-black top-[14.81px] w-[7.403px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#ccc] whitespace-nowrap">
          <p className="leading-[31.2px]">API 통신 (Socket/HTTP)</p>
        </div>
      </div>
    </div>
  );
}

function Item8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="-translate-y-1/2 absolute flex flex-col h-[29.61px] justify-center left-0 text-black top-[14.81px] w-[7.403px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#ccc] whitespace-nowrap">
          <p className="leading-[31.2px]">컴포넌트 렌더링</p>
        </div>
      </div>
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="List">
      <Item6 />
      <Item7 />
      <Item8 />
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Container14 />
        <List2 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col gap-[18px] items-start left-[1012px] pb-[44.4px] pt-[38.4px] px-[38.4px] top-[660px] w-[390px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none shadow-[12px_12px_0px_0px_rgba(0,0,0,0.2)]" />
      <Container10 />
      <Container13 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">챗봇 창</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container16 />
        <Container17 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-full">
        <p className="leading-[33.6px] whitespace-pre-wrap">메인 인터페이스</p>
      </div>
    </div>
  );
}

function Item9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">헤더:</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.74px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">{` 제목, 닫기, 최소화`}</p>
        </div>
      </div>
    </div>
  );
}

function Item10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">메시지:</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.74px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">{` 대화 내역 표시`}</p>
        </div>
      </div>
    </div>
  );
}

function Item11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">입력:</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.74px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">{` 텍스트 필드, 전송`}</p>
        </div>
      </div>
    </div>
  );
}

function List3() {
  return (
    <div className="relative shrink-0 w-full" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.7px] items-start relative w-full">
        <Item9 />
        <Item10 />
        <Item11 />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[12.8px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <List3 />
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <Container19 />
        <HorizontalBorder />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[18px] h-[284px] items-start pb-[44.4px] pt-[38.4px] px-[38.4px] relative shrink-0 w-[390px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container15 />
      <Container18 />
    </div>
  );
}

function Margin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[1012px] pb-[30px] top-[326px] w-[390px]" data-name="Margin">
      <BackgroundBorderShadow3 />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">토글 버튼</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0 w-[313.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15px] items-center relative w-full">
        <Container21 />
        <Container22 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#444] text-[21px] w-full">
        <p className="leading-[33.6px] whitespace-pre-wrap">진입점 (Entry Point)</p>
      </div>
    </div>
  );
}

function Item12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">위치:</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.76px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">{` Bottom-Right/Left`}</p>
        </div>
      </div>
    </div>
  );
}

function Item13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">상태:</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.76px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">{` 열림/닫힘 (Toggle)`}</p>
        </div>
      </div>
    </div>
  );
}

function Item14() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[18px] relative text-[19.5px] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">동작:</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31.2px] justify-center left-0 text-black top-[15.76px] w-[7.202px]">
          <p className="leading-[31.2px] whitespace-pre-wrap">•</p>
        </div>
        <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">{` 클릭 시 창 제어`}</p>
        </div>
      </div>
    </div>
  );
}

function List4() {
  return (
    <div className="relative shrink-0 w-full" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.7px] items-start relative w-full">
        <Item12 />
        <Item13 />
        <Item14 />
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[12.8px] relative shrink-0 w-[248px]" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <List4 />
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[167px] relative shrink-0 w-[314px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
        <Container24 />
        <HorizontalBorder1 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[18px] h-[275px] items-start pb-[44.4px] pt-[21.5px] px-[38.4px] relative rounded-[30px] shrink-0 w-[300px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[30px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container20 />
      <Container23 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[276px] items-start left-[1482px] pt-[30px] top-[305px] w-[300px]" data-name="Margin">
      <BackgroundBorderShadow4 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-[rgba(0,111,255,0.7)] h-[104px] left-[2120px] overflow-clip rounded-[50px] top-[326px] w-[451px]">
      <div className="absolute flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold inset-[21.15%_23.28%_21.15%_12.2%] justify-center leading-[0] text-[36px] text-white">
        <p className="leading-[normal] whitespace-pre-wrap">관리자 메뉴 구조도</p>
      </div>
      <div className="absolute inset-[34.62%_12.97%_35.26%_79.38%]" data-name="Vector">
        <div className="absolute inset-[-7.98%_-7.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.5 36.3333">
            <path d={svgPaths.p1130e00} id="Vector" stroke="var(--stroke-0, white)" strokeLinejoin="round" strokeWidth="5" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[34.62%_12.97%_35.26%_79.38%]" data-name="Vector">
        <div className="absolute inset-[-7.98%_-7.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.5 36.3333">
            <path d={svgPaths.p1130e00} id="Vector" stroke="var(--stroke-0, white)" strokeLinejoin="round" strokeWidth="5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function SidebarSubsection() {
  return (
    <div className="bg-[#226bef] h-[57px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[20px] text-white whitespace-nowrap">
            <p className="leading-[1.7]">메뉴구조도</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSubsection1() {
  return (
    <div className="bg-[#eff1f4] h-[52px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#8b8b8b] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">프로세스 정의서</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSubsection2() {
  return (
    <div className="bg-[#eff1f4] h-[52px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#8b8b8b] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">화면정의서</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSubsection3() {
  return (
    <div className="bg-[#eff1f4] h-[52px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#8b8b8b] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">시스템 정의서</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSubsection4() {
  return (
    <div className="bg-[#eff1f4] h-[52px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#8b8b8b] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">DB 정의서</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSubsection5() {
  return (
    <div className="bg-[#eff1f4] h-[52px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#8b8b8b] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">기능명세서</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSubsection6() {
  return (
    <div className="bg-[#eff1f4] h-[52px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#8b8b8b] text-[20px] whitespace-nowrap">
            <p className="leading-[1.7]">이용정책</p>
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
      <SidebarSubsection3 />
      <SidebarSubsection4 />
      <SidebarSubsection5 />
      <SidebarSubsection6 />
    </div>
  );
}

function SidebarSection() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0" data-name="Sidebar Section">
      <p className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[26px] text-black">DANURI</p>
      <SidebarSection1 />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="content-stretch flex flex-col gap-[52px] items-start relative shrink-0" data-name="Sidebar">
      <div className="h-[31.333px] relative shrink-0 w-[34.5px]" data-name="Vector">
        <div className="absolute inset-[-7.98%_-7.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.5 36.3333">
            <path d={svgPaths.p1130e00} id="Vector" stroke="var(--stroke-0, #C4C4C4)" strokeLinejoin="round" strokeWidth="5" />
          </svg>
        </div>
      </div>
      <p className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[32px] text-black">Index</p>
      <SidebarSection />
    </div>
  );
}

function SidebarSidebar({ className }: { className?: string }) {
  return (
    <div className={className || "absolute bg-[#eff1f4] content-stretch flex gap-[10px] h-[1508px] items-start left-0 px-[32px] py-[60px] top-0"} data-name="Sidebar/메뉴구조도/Sidebar/메뉴구조도/베리언트2">
      <Sidebar />
      <div className="-translate-x-1/2 -translate-y-full absolute flex flex-col font-['Pretendard_Variable:Medium',sans-serif] font-medium justify-end leading-[0] left-[163.5px] text-[20px] text-black text-center top-[1474px] whitespace-nowrap">
        <p className="leading-[1.7]">-n-</p>
      </div>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="01 메뉴 구조도 - 위젯 전체 구조도">
      <Header />
      <div className="-translate-y-full absolute flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] left-[358px] text-[0px] text-black top-[130px] whitespace-nowrap">
        <p className="text-[21px]">
          <span className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[1.5] text-[#226bef]">Tip</span>
          <span className="font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[1.5]">{`  피그잼파일에서 작업한 메뉴구조도를 PNG로 복사하여 붙여 넣습니다. `}</span>
        </p>
      </div>
      <div className="absolute inset-[30.97%_61.56%_69.03%_32.33%]" data-name="Vector">
        <div className="absolute inset-[-1.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 163.929 3">
            <path d="M0 1.5H163.929" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[73.74%_55.28%_26.26%_44.42%]" data-name="Vector">
        <div className="absolute inset-[-1.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 3">
            <path d="M0 1.5H8" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute flex inset-[40.38%_55.28%_48.54%_44.72%] items-center justify-center">
        <div className="flex-none h-px rotate-90 w-[167px]">
          <div className="relative size-full" data-name="Vector">
            <div className="absolute inset-[-1.5px_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 167 3">
                <path d="M0 1.5H167" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-[23.41%_34.15%_68.97%_52.33%]" data-name="Vector">
        <div className="absolute inset-[-1.3%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 362 118">
            <path d="M0 116.5H181V1.5H362" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[53.18%_47.67%_26.26%_31.21%]" data-name="Vector">
        <div className="absolute inset-[-0.48%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 566 313">
            <path d="M0 311.5H367V1.5H566" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
      <Margin />
      <Margin1 />
      <Frame />
      <SidebarSidebar />
    </div>
  );
}