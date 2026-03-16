import svgPaths from "./svg-vryqat30es";

function Container() {
  return (
    <div className="absolute content-stretch flex items-end justify-between left-[-360px] right-[360px] top-[696px]" data-name="Container">
      <div className="bg-[#f3f4f6] h-[12px] shrink-0 w-[1279.995px]" data-name="Background" />
      <div className="bg-black h-[24px] shrink-0 w-[640.005px]" data-name="Background" />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col h-[833.508px] items-start opacity-50 relative" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c1e0ff] text-[500px] whitespace-nowrap">
        <p className="leading-[900px]"></p>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start px-[26.4px] py-[11.4px] relative shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black tracking-[1.8px] uppercase whitespace-nowrap">
        <p className="leading-[24px]">Expansion Plan</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[18px] tracking-[0.9px] whitespace-nowrap">
        <p className="leading-[24px]">2026-01-29 • V 2.0</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder />
      <Container4 />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[60px] relative shrink-0 w-full" data-name="Margin">
      <Container3 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[36px] tracking-[-0.9px] w-full">
        <p className="leading-[48px] whitespace-pre-wrap">IT Service Management Platform</p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[36px] relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[118.8px] relative shrink-0 text-[108px] text-black tracking-[-2.7px] w-full whitespace-pre-wrap">
        <p className="mb-0">DANURI ITSM</p>
        <p>구현 계획</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container6 />
      <Heading />
      <div className="bg-black h-[18px] shrink-0 w-[192px]" data-name="Background" />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[96px] relative shrink-0 w-full" data-name="Margin">
      <Container5 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[21px] tracking-[0.525px] uppercase whitespace-nowrap">
        <p className="leading-[30px]">Summary</p>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="absolute border-b-[2.4px] border-black border-solid h-[46.395px] left-0 top-[50.36px] w-[336.6px]" data-name="HorizontalBorder">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold h-[49.5px] justify-center leading-[0] left-0 text-[#1f2937] text-[30px] top-[22px] w-[337.162px]">
        <p className="leading-[48.75px] whitespace-pre-wrap">10개 메뉴의 완전한 플랫폼</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[97.5px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium h-[49px] justify-center leading-[0] left-0 text-[#1f2937] text-[30px] top-[23.7px] w-[392px]">
        <p className="leading-[48.75px] whitespace-pre-wrap">기존의 관리자 페이지 기능에서</p>
      </div>
      <HorizontalBorder1 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium h-[49.5px] justify-center leading-[0] left-[336.6px] text-[#1f2937] text-[30px] top-[72.35px] w-[119.283px]">
        <p className="leading-[48.75px] whitespace-pre-wrap">으로 도약</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="min-w-[455.4000244140625px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start min-w-[inherit] relative">
        <Container8 />
        <Container9 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[18px] text-center whitespace-nowrap">
        <p className="leading-[24px]">AS-IS</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Thin',sans-serif] font-thin justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[72px] text-center whitespace-nowrap">
        <p className="leading-[72px]">03</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0" data-name="Container">
      <Container11 />
      <Container12 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[30px] pb-[4.597px] pt-[7.403px] relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-black whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black text-center whitespace-nowrap">
        <p className="leading-[24px]">TO-BE</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[72px] text-black text-center whitespace-nowrap">
        <p className="leading-[72px]">10</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0" data-name="Container">
      <Container15 />
      <Container16 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col h-[72px] items-start px-[12px] relative shrink-0 w-[25.5px]" data-name="Margin">
      <div className="bg-[#d1d5db] h-[72px] shrink-0 w-[1.5px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">SLA 관리</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">•</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">지식베이스</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">•</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">파일 관리</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container19 />
      <Container20 />
      <Container21 />
      <Container22 />
      <Container23 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">메일 관리</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">•</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">통계/리포트</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">•</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">시스템 설정</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container25 />
      <Container26 />
      <Container27 />
      <Container28 />
      <Container29 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0" data-name="Container">
      <Container18 />
      <Container24 />
    </div>
  );
}

function Component1() {
  return (
    <div className="bg-[#f9fafb] relative rounded-[12px] shrink-0" data-name="3 -> 10">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[60px] items-center px-[48px] py-[24px] relative">
        <Container10 />
        <Container13 />
        <Container14 />
        <Margin2 />
        <Container17 />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex gap-[96px] items-start pt-[60.8px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Container7 />
      <Component1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[18px_0_24px_0] items-start justify-center px-[144px] py-[72px]" data-name="Container">
      <div className="absolute flex h-[1025.805px] items-center justify-center min-w-[1012.50048828125px] right-[-437.67px] top-[-149px] w-[1163.671px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-12">
          <Container2 />
        </div>
      </div>
      <Margin />
      <Margin1 />
      <HorizontalBorder />
    </div>
  );
}

export default function Component() {
  return (
    <div className="relative shadow-[0px_15px_22.5px_-4.5px_rgba(0,0,0,0.1),0px_6px_9px_-3px_rgba(0,0,0,0.05)] size-full" data-name="발표자료 - 표지" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(240, 240, 240) 0%, rgb(240, 240, 240) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div className="absolute bg-black h-[18px] left-0 right-0 top-0" data-name="Background" />
      <Container />
      <Container1 />
      <div className="absolute inset-[0_98.2%_97.1%_0]" data-name="Vector">
        <div className="absolute inset-[-7.98%_-7.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.5 36.3333">
            <path d={svgPaths.p1130e00} id="Vector" stroke="var(--stroke-0, #C4C4C4)" strokeLinejoin="round" strokeWidth="5" />
          </svg>
        </div>
      </div>
    </div>
  );
}