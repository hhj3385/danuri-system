import svgPaths from "./svg-xqw5whd4hg";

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
          <span className="leading-[56.25px]">안내메일 표준화</span>
          <span className="font-['Noto_Sans_KR:Light',sans-serif] font-light leading-[56.25px]">와</span>
        </p>
        <p className="leading-[56.25px]">발송 품질 관리</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[34.125px] relative shrink-0 text-[#4b5563] text-[21px] w-full whitespace-pre-wrap">
        <p className="mb-0">시스템에서 발송되는 모든 메일 템플릿을 중앙에서 통합 관리하고,</p>
        <p>발송 이력 추적을 통해 알림 서비스의 신뢰성을 보장합니다.</p>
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
          <p className="leading-[192px]"></p>
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Black',sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[72px] text-black text-center whitespace-nowrap">
        <p className="leading-[72px]">100%</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[21px] text-center tracking-[0.525px] uppercase whitespace-nowrap">
        <p className="leading-[30px]">Delivery Rate</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative">
        <Container6 />
        <Container7 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f9fafb] h-[384px] relative rounded-[12px] shrink-0 w-full" data-name="Background+Border">
      <div className="content-stretch flex items-center justify-center overflow-clip p-[1.5px] relative rounded-[inherit] size-full">
        <div className="absolute inset-[0.79px_0.81px_0.81px_0.8px] opacity-5" data-name="Gradient" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 590.4 382.39\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(41.748 0 0 27.039 295.2 191.2)\\'><stop stop-color=\\'rgba(0,0,0,1)\\' offset=\\'0.035355\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.035355\\'/></radialGradient></defs></svg>')" }} />
        <div className="absolute bottom-[-41.06px] flex items-center justify-center right-[-41.06px] size-[227.723px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties}>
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

function Margin1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-[384px] min-w-px pt-[29.25px] relative w-full" data-name="Margin">
      <BackgroundBorder />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[592.005px]" data-name="Container">
      <Margin />
      <Margin1 />
    </div>
  );
}

function VerticalDivider() {
  return (
    <div className="bg-[#e5e7eb] flex-[1_0_0] min-h-px min-w-px relative w-[1.5px]" data-name="Vertical Divider">
      <div className="absolute bg-white h-[60px] left-0 opacity-90 right-0 top-0" data-name="solid color" />
      <div className="absolute bg-white bottom-0 h-[60px] left-0 opacity-90 right-0" data-name="Vertical Divider" />
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center py-[24px] relative shrink-0 w-[1.5px]" data-name="Margin">
      <VerticalDivider />
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[37.49px] right-[35.86px] top-[39.6px]" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[42px]">{`메일을 통한 사용자 소통 `}</p>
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

function Item() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin3 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p>
          <span className="leading-[30px]">{`SR 티켓 등록, 문의사항 접수, 문의 완료 등의 처리 과정의 안내를 `}</span>
          <span className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[30px]">메일 아웃바운드로 관리</span>
        </p>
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

function Item1() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin4 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p>
          <span className="leading-[30px]">{`사이트 별 서비스 안내용 메일 계정을 등록 및 관리하여 `}</span>
          <span className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[30px]">시스템 관리와 서비스 운영을 분리</span>
        </p>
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

function Item2() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin5 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p>
          <span className="leading-[30px]">{`각 파일은 관리 및 식별의 편의성을 위해서 `}</span>
          <span className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[30px]">버전 관리</span>
          <span className="leading-[30px]">를 기본으로 한다.</span>
        </p>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[48.49px] right-[24.86px] top-[111.6px]" data-name="List">
      <Item />
      <Item1 />
      <Item2 />
    </div>
  );
}

function Component1Sr() {
  return (
    <div className="bg-white h-[254px] relative rounded-[12px] shrink-0 w-[989px]" data-name="1: SR">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Heading2 />
      <List />
    </div>
  );
}

function Container11() {
  return (
    <div className="min-w-[30.375px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center min-w-[inherit] relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[21px] whitespace-nowrap">
          <p className="leading-[30px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex items-center justify-center p-[1.5px] relative rounded-[14998.5px] shrink-0 size-[72px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[14998.5px]" />
      <Container11 />
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 w-[892.905px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative w-full">
        <BackgroundBorder2 />
        <div className="flex flex-col font-['Monaco:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[21px] whitespace-nowrap">
          <p className="leading-[30px]">01</p>
        </div>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-[892.905px]" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[30px] text-black whitespace-nowrap">
          <p className="leading-[42px]">메일 템플릿 관리</p>
        </div>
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

function Item3() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin6 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">HTML 템플릿 생성 및 수정 에디터 제공</p>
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

function Item4() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin7 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">동적 데이터 바인딩을 위한 변수 프리셋</p>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-h-px min-w-px relative self-stretch" data-name="List">
      <Item3 />
      <Item4 />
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

function Item5() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin8 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">템플릿 활성화/비활성화 상태 관리</p>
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

function Item6() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin9 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">미리보기 및 테스트 발송 기능</p>
      </div>
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-h-px min-w-px relative self-stretch" data-name="List">
      <Item5 />
      <Item6 />
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 w-[892.905px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start justify-center relative w-full">
        <List1 />
        <List2 />
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[48.8px] relative w-full">
        <Container10 />
        <Heading3 />
        <Container12 />
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[21px] whitespace-nowrap">
          <p className="leading-[30px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex items-center justify-center p-[1.5px] relative rounded-[14998.5px] shrink-0 size-[60px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[14998.5px]" />
      <Container15 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[36.8px] right-[36.81px] top-[36.79px]" data-name="Container">
      <BackgroundBorder4 />
      <div className="flex flex-col font-['Monaco:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">02</p>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[36.8px] right-[36.81px] top-[120.79px]" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[42px]">메일 발송 이력</p>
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

function Item7() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin10 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">성공/실패/대기 등 발송 상태 추적</p>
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

function Item8() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin11 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">수신자, 발송 시간, 제목 등 상세 조회</p>
      </div>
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

function Item9() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin12 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">발송 실패 시 에러 로그 및 재발송 처리</p>
      </div>
    </div>
  );
}

function List3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[36.8px] right-[36.81px] top-[180.79px]" data-name="List">
      <Item7 />
      <Item8 />
      <Item9 />
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[12px] self-stretch" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Container14 />
      <Heading4 />
      <List3 />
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

function BackgroundBorder6() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex items-center justify-center p-[1.5px] relative rounded-[14998.5px] shrink-0 size-[60px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[14998.5px]" />
      <Container17 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[36.81px] right-[36.79px] top-[36.79px]" data-name="Container">
      <BackgroundBorder6 />
      <div className="flex flex-col font-['Monaco:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">03</p>
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[36.81px] right-[36.79px] top-[120.79px]" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[27px] text-black whitespace-nowrap">
        <p className="leading-[42px]">메일 발송 통계</p>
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

function Item10() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin13 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">기간별, 템플릿별 발송량 분석</p>
      </div>
    </div>
  );
}

function Margin14() {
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
      <Margin14 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">발송 성공률 및 오픈율 모니터링</p>
      </div>
    </div>
  );
}

function Margin15() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">
        <p className="leading-[15px]"></p>
      </div>
    </div>
  );
}

function Item12() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Item">
      <Margin15 />
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[21px] whitespace-nowrap">
        <p className="leading-[30px]">일간/주간/월간 트렌드 차트</p>
      </div>
    </div>
  );
}

function List4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[36.81px] right-[36.79px] top-[180.79px]" data-name="List">
      <Item10 />
      <Item11 />
      <Item12 />
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[12px] self-stretch" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Container16 />
      <Heading5 />
      <List4 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex gap-[35.985px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder3 />
      <BackgroundBorder5 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col gap-[36px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder1 />
      <Container13 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[62px] h-full items-start justify-center relative shrink-0 w-[990.495px]" data-name="Container">
      <Component1Sr />
      <Container9 />
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[96px] inset-[120px_0_72px_0] items-start overflow-clip px-[72px] py-[60px]" data-name="Background">
      <Container />
      <Margin2 />
      <Container8 />
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[30px] text-black tracking-[-0.75px] whitespace-nowrap">
          <p className="leading-[42px]">메일 관리 상세 구조</p>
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

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">DANURI ITSM V2.0</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background1 />
      <Container19 />
    </div>
  );
}

function Margin16() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-[225.7949981689453px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end min-w-[inherit] pl-[1312.462px] relative w-full">
          <Container18 />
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
      <Margin16 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="relative shadow-[0px_15px_22.5px_-4.5px_rgba(0,0,0,0.1),0px_6px_9px_-3px_rgba(0,0,0,0.05)] size-full" data-name="발표자료 - 메일 관리 상세 구조" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(240, 240, 240) 0%, rgb(240, 240, 240) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Background />
      <BackgroundHorizontalBorder />
      <div className="absolute inset-[0_98.2%_97.88%_0]" data-name="Vector">
        <div className="absolute inset-[-7.98%_-7.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.5 36.3333">
            <path d={svgPaths.p1130e00} id="Vector" stroke="var(--stroke-0, #C4C4C4)" strokeLinejoin="round" strokeWidth="5" />
          </svg>
        </div>
      </div>
    </div>
  );
}