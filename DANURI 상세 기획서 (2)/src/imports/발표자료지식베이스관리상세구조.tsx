import svgPaths from "./svg-i5q8iqpfs7";

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[21px] tracking-[2.1px] uppercase w-full">
        <p className="leading-[30px] whitespace-pre-wrap">Core Objective</p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[18px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[45px] text-black w-full whitespace-pre-wrap">
        <p className="mb-0">
          <span className="leading-[56.25px]">문제 해결 지식</span>
          <span className="font-['Noto_Sans_KR:Light',sans-serif] font-light leading-[56.25px]">의</span>
        </p>
        <p className="font-['Noto_Sans_KR:Light',sans-serif] font-light leading-[56.25px]">축적과 재사용 촉진</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[17.167px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[34.125px] relative shrink-0 text-[#4b5563] text-[21px] w-full whitespace-pre-wrap">
        <p className="mb-0">반복적으로 발생하는 문제의 해결 방법을 자산화하여 서비스 데스크</p>
        <p className="mb-0">의 효율성을 극대화하고, 사용자 스스로 문제를 해결할 수 있는 기반</p>
        <p>을 제공합니다.</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Heading1 />
      <div className="bg-black h-[6px] shrink-0 w-[72px]" data-name="Background" />
      <Container3 />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[48px] relative shrink-0 w-full" data-name="Margin">
      <Container1 />
    </div>
  );
}

function Container4() {
  return (
    <div className="relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#e5e7eb] text-[192px] whitespace-nowrap">
          <p className="leading-[192px]"></p>
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[72px] text-black text-center whitespace-nowrap">
        <p className="leading-[72px]">Knowledg</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[21px] text-center tracking-[0.525px] uppercase whitespace-nowrap">
        <p className="leading-[30px]">Base Optimization</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="min-w-[406.875px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start min-w-[inherit] relative">
        <Container6 />
        <Container7 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f9fafb] h-[379.125px] relative rounded-[12px] shrink-0 w-full" data-name="Background+Border">
      <div className="content-stretch flex items-center justify-center overflow-clip p-[1.5px] relative rounded-[inherit] size-full">
        <div className="absolute inset-[0.79px_0.81px_0.81px_0.8px] opacity-5" data-name="Gradient+Background" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 590.4 377.52\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(41.748 0 0 26.695 295.2 188.76)\\'><stop stop-color=\\'rgba(0,0,0,1)\\' offset=\\'0.035355\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.035355\\'/></radialGradient></defs></svg>'), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} />
        <div className="absolute bottom-[-43.55px] flex h-[232.713px] items-center justify-center right-[-40.81px] w-[251.199px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties}>
          <div className="flex-none rotate-12">
            <Container4 />
          </div>
        </div>
        <Container5 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0 w-[592.005px]" data-name="Container">
      <Margin />
      <BackgroundBorder />
    </div>
  );
}

function VerticalDivider() {
  return (
    <div className="bg-[#e5e7eb] flex-[1_0_0] min-h-px min-w-px relative w-[1.5px]" data-name="Vertical Divider">
      <div className="absolute bg-white h-[120px] left-0 opacity-0 right-0 top-0" data-name="Vertical Divider" />
      <div className="absolute bg-white bottom-0 h-[120px] left-0 opacity-0 right-0" data-name="Vertical Divider" />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center py-[24px] relative shrink-0 w-[1.5px]" data-name="Margin">
      <VerticalDivider />
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[21px] whitespace-nowrap">
          <p className="leading-[30px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex items-center justify-center p-[1.5px] relative rounded-[14998.5px] shrink-0 size-[60px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[14998.5px]" />
      <Container11 />
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[35.3px] right-[35.31px] top-[35.29px]" data-name="Container">
      <BackgroundBorder1 />
      <div className="flex flex-col font-['Monaco:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">01</p>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[35.3px] right-[35.31px] top-[119.29px]" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[42px]">FAQ/지식 항목 관리</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin2 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">Rich Text 에디터를 통한 문서 작성/수정</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin3 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">임시저장, 게시 승인 프로세스 지원</p>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin4 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">관련 태그(Tag) 설정 및 연관 문서 연결</p>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[35.3px] right-[35.31px] top-[179.29px]" data-name="List">
      <Item />
      <Item1 />
      <Item2 />
    </div>
  );
}

function Component1Faq() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-[1.5px] border-solid h-[331.605px] left-0 right-[513.24px] rounded-[12px] top-0" data-name="1: FAQ">
      <Container10 />
      <Heading2 />
      <List />
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[21px] whitespace-nowrap">
          <p className="leading-[30px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex items-center justify-center p-[1.5px] relative rounded-[14998.5px] shrink-0 size-[60px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[14998.5px]" />
      <Container13 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[35.31px] right-[35.29px] top-[35.29px]" data-name="Container">
      <BackgroundBorder3 />
      <div className="flex flex-col font-['Monaco:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">02</p>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[35.31px] right-[35.29px] top-[119.29px]" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[42px]">카테고리 관리</p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin5 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">다단계(Tree) 분류 체계 구성 및 관리</p>
      </div>
    </div>
  );
}

function Margin6() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item4() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin6 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">카테고리별 접근 권한 설정</p>
      </div>
    </div>
  );
}

function Margin7() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item5() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin7 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">{`Drag & Drop을 통한 직관적인 순서 변경`}</p>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[35.31px] right-[35.29px] top-[179.29px]" data-name="List">
      <Item3 />
      <Item4 />
      <Item5 />
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-[1.5px] border-solid h-[331.605px] left-[513.24px] right-0 rounded-[12px] top-0" data-name="Background+Border">
      <Container12 />
      <Heading3 />
      <List1 />
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[21px] whitespace-nowrap">
          <p className="leading-[30px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex items-center justify-center p-[1.5px] relative rounded-[14998.5px] shrink-0 size-[60px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[14998.5px]" />
      <Container15 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[35.3px] right-[35.31px] top-[35.29px]" data-name="Container">
      <BackgroundBorder5 />
      <div className="flex flex-col font-['Monaco:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">03</p>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[35.3px] right-[35.31px] top-[119.29px]" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[42px]">검색 키워드 관리</p>
      </div>
    </div>
  );
}

function Margin8() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item6() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin8 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">인기 검색어 및 추천 키워드 운영</p>
      </div>
    </div>
  );
}

function Margin9() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item7() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin9 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">유의어/동의어 사전 관리로 검색 품질 향상</p>
      </div>
    </div>
  );
}

function Margin10() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item8() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin10 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">검색 실패 키워드 분석 및 컨텐츠 보완</p>
      </div>
    </div>
  );
}

function List2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[35.3px] right-[35.31px] top-[179.29px]" data-name="List">
      <Item6 />
      <Item7 />
      <Item8 />
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-[1.5px] border-solid h-[361.605px] left-0 right-[513.24px] rounded-[12px] top-[367.6px]" data-name="Background+Border">
      <Container14 />
      <Heading4 />
      <List2 />
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[21px] whitespace-nowrap">
          <p className="leading-[30px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder7() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex items-center justify-center p-[1.5px] relative rounded-[14998.5px] shrink-0 size-[60px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[14998.5px]" />
      <Container17 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[35.31px] right-[35.29px] top-[35.29px]" data-name="Container">
      <BackgroundBorder7 />
      <div className="flex flex-col font-['Monaco:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">04</p>
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[35.31px] right-[35.29px] top-[119.29px]" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[42px]">조회 통계</p>
      </div>
    </div>
  );
}

function Margin11() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[6.495px] relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[30px] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="mb-0">문서별 조회수 및 사용자 피드백(좋아요) 집</p>
        <p>계</p>
      </div>
    </div>
  );
}

function Item9() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin11 />
      <Container18 />
    </div>
  );
}

function Margin12() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item10() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin12 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">문제 해결 기여도 추적 및 우수 문서 선정</p>
      </div>
    </div>
  );
}

function Margin13() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item11() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin13 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">기간별 지식 활용 현황 리포트 제공</p>
      </div>
    </div>
  );
}

function List3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[35.31px] right-[35.29px] top-[179.29px]" data-name="List">
      <Item9 />
      <Item10 />
      <Item11 />
    </div>
  );
}

function BackgroundBorder6() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-[1.5px] border-solid h-[361.605px] left-[513.5px] right-[-0.26px] rounded-[12px] top-[367.6px]" data-name="Background+Border">
      <Container16 />
      <Heading5 />
      <List3 />
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[729.195px] relative shrink-0 w-full" data-name="Container">
      <Component1Faq />
      <BackgroundBorder2 />
      <BackgroundBorder4 />
      <BackgroundBorder6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0 w-[990.495px]" data-name="Container">
      <Container9 />
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[96px] inset-[120px_0_72px_0] items-start overflow-clip px-[72px] py-[60px]" data-name="Background">
      <Container />
      <Margin1 />
      <Container8 />
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[30px] text-black tracking-[-0.75px] whitespace-nowrap">
          <p className="leading-[42px]">지식베이스 관리 상세 구조</p>
        </div>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-black content-stretch flex flex-col items-start px-[12px] py-[3px] relative rounded-[6px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[15px] text-white whitespace-nowrap">
        <p className="leading-[22.5px]">NEW</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">DANURI ITSM V2.0</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background1 />
      <Container20 />
    </div>
  );
}

function Margin14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-[225.7949981689453px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end min-w-[inherit] pl-[1231.913px] relative w-full">
          <Container19 />
        </div>
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[0.007px] h-[100px] items-center left-0 pb-[0.8px] px-[72px] right-0 top-0" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
      <Heading />
      <Margin14 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="relative shadow-[0px_15px_22.5px_-4.5px_rgba(0,0,0,0.1),0px_6px_9px_-3px_rgba(0,0,0,0.05)] size-full" data-name="발표자료 - 지식베이스 관리 상세 구조" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(240, 240, 240) 0%, rgb(240, 240, 240) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Background />
      <BackgroundHorizontalBorder />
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