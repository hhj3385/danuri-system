import svgPaths from "./svg-7goybi1uul";

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[14px] tracking-[1.4px] uppercase w-full">
        <p className="leading-[20px] whitespace-pre-wrap">Core Value</p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[12px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[30px] text-black w-full whitespace-pre-wrap">
        <p className="mb-0">
          <span className="leading-[37.5px]">공공 표준 준수</span>
          <span className="font-['Noto_Sans_KR:Light',sans-serif] font-light leading-[37.5px]">와</span>
        </p>
        <p>
          <span className="leading-[37.5px]">AI 기술 혁신</span>
          <span className="font-['Noto_Sans_KR:Light',sans-serif] font-light leading-[37.5px]">의 결합</span>
        </p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[11.455px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[22.75px] relative shrink-0 text-[#4b5563] text-[14px] w-full whitespace-pre-wrap">
        <p className="mb-0">범정부 표준을 준수하는 보수적이고 안정적인 기술 스택 위에 최신</p>
        <p className="mb-0">AI 기술을 접목하여, 공공기관에서도 안심하고 도입할 수 있는 차세</p>
        <p>대 ITSM 플랫폼을 구현합니다.</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Heading1 />
      <div className="bg-black h-[4px] shrink-0 w-[48px]" data-name="Background" />
      <Container2 />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[32px] relative shrink-0 w-full" data-name="Margin">
      <Container />
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[24px] whitespace-nowrap">
          <p className="leading-[32px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[64px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <Container5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid','Noto_Sans:Black',sans-serif] justify-center leading-[0] relative shrink-0 text-[#d1d5db] text-[20px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 900" }}>
        <p className="leading-[28px]">+</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap">
        <p className="leading-[32px]"></p>
      </div>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-black content-stretch flex items-center justify-center overflow-clip relative rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 size-[64px]" data-name="Background+Shadow">
      <Container7 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0" data-name="Container">
      <BackgroundBorderShadow />
      <Container6 />
      <BackgroundShadow />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0" data-name="Margin">
      <Container4 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2937] text-[14px] tracking-[0.35px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">Hybrid Value</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <Margin1 />
        <Container8 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f9fafb] h-[252.75px] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div className="content-stretch flex items-center justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <div className="absolute inset-[0.54px_0.54px_0.53px_0.53px] opacity-5" data-name="Gradient" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 393.6 251.68\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(27.832 0 0 17.796 196.8 125.84)\\'><stop stop-color=\\'rgba(0,0,0,1)\\' offset=\\'0.035355\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.035355\\'/></radialGradient></defs></svg>')" }} />
        <Container3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function CoreValue() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0 w-[394.67px]" data-name="Core Value">
      <Margin />
      <BackgroundBorder />
    </div>
  );
}

function VerticalDivider() {
  return (
    <div className="bg-[#e5e7eb] flex-[1_0_0] min-h-px min-w-px relative w-px" data-name="Vertical Divider">
      <div className="absolute bg-gradient-to-b from-white h-[80px] left-0 right-0 to-[rgba(255,255,255,0)] top-0" data-name="Vertical Divider" />
      <div className="absolute bg-gradient-to-t bottom-0 from-white h-[80px] left-0 right-0 to-[rgba(255,255,255,0)]" data-name="Vertical Divider" />
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center py-[16px] relative shrink-0 w-px" data-name="Margin">
      <VerticalDivider />
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] whitespace-nowrap">
          <p className="leading-[28px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-[#f9fafb] relative rounded-[9999px] shrink-0 size-[56px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Container10 />
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#f3f4f6] content-stretch flex flex-col items-start px-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[28px]">Cost Saving</p>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[28px]">운영 비용 절감</p>
      </div>
      <Background1 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[22.75px] relative shrink-0 text-[#4b5563] text-[14px] w-full whitespace-pre-wrap">
        <p className="mb-0">반복적인 단순 질문에 대한 자동 응답 처리로 운영 인력의 업무 부담을 획기적으로 줄이고, 고</p>
        <p>급 문제 해결에 집중할 수 있습니다.</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">
        <p className="leading-[12px]"></p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative self-stretch shrink-0" data-name="Container">
      <Container15 />
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">단순 문의 처리 시간 80% 단축</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex items-start pt-[4px] relative shrink-0 w-full" data-name="Container">
      <Container14 />
    </div>
  );
}

function Container11() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative w-full">
        <Heading2 />
        <Container12 />
        <Container13 />
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-white h-[208px] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex gap-[20px] items-start p-[24.533px] relative size-full">
        <BackgroundBorder2 />
        <Container11 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] whitespace-nowrap">
          <p className="leading-[28px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-[#f9fafb] relative rounded-[9999px] shrink-0 size-[56px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Container16 />
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#f3f4f6] content-stretch flex flex-col items-start px-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[28px]">Speed Up</p>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[28px]">대응 속도 향상</p>
      </div>
      <Background2 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[22.75px] relative shrink-0 text-[#4b5563] text-[14px] w-full whitespace-pre-wrap">
        <p className="mb-0">24시간 365일 중단 없는 AI 챗봇 응대로 대기 시간을 없애고, 사용자 경험을 개선하여 서비스</p>
        <p>만족도를 높입니다.</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">
        <p className="leading-[12px]"></p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative self-stretch shrink-0" data-name="Container">
      <Container21 />
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">초기 응답 시간: 수 시간 → 수 초</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex items-start pt-[4px] relative shrink-0 w-full" data-name="Container">
      <Container20 />
    </div>
  );
}

function Container17() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative w-full">
        <Heading3 />
        <Container18 />
        <Container19 />
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-white h-[208px] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex gap-[20px] items-start p-[24.533px] relative size-full">
        <BackgroundBorder4 />
        <Container17 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] whitespace-nowrap">
          <p className="leading-[28px]"></p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder6() {
  return (
    <div className="bg-[#f9fafb] relative rounded-[9999px] shrink-0 size-[56px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Container22 />
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#f3f4f6] content-stretch flex flex-col items-start px-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4b5563] text-[10px] whitespace-nowrap">
        <p className="leading-[28px]">Technology</p>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[28px]">기술 경쟁력 확보</p>
      </div>
      <Background3 />
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[22.75px] relative shrink-0 text-[#4b5563] text-[14px] w-full whitespace-pre-wrap">
        <p className="mb-0">AI 기반의 차세대 공공 ITSM 선도 사례를 확보하고, 검증된 레퍼런스를 통해 타 기관으로의</p>
        <p>확산 가능성을 높입니다.</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">
        <p className="leading-[12px]"></p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative self-stretch shrink-0" data-name="Container">
      <Container27 />
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">범정부 표준 준수 인증</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex items-start pt-[4px] relative shrink-0 w-full" data-name="Container">
      <Container26 />
    </div>
  );
}

function Container23() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative w-full">
        <Heading4 />
        <Container24 />
        <Container25 />
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-white h-[208px] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex gap-[20px] items-start p-[24.533px] relative size-full">
        <BackgroundBorder6 />
        <Container23 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[732px] items-start justify-center relative shrink-0 w-[924px]" data-name="Container">
      <BackgroundBorder1 />
      <BackgroundBorder3 />
      <BackgroundBorder5 />
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[64px] inset-[80px_0_48px_0] items-center overflow-clip px-[48px] py-[40px]" data-name="Background">
      <CoreValue />
      <Margin2 />
      <Container9 />
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-0.5px] whitespace-nowrap">
          <p className="leading-[28px]">기대효과 및 핵심 강점</p>
        </div>
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-black content-stretch flex flex-col items-start px-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-white whitespace-nowrap">
        <p className="leading-[15px]">NEW</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">DANURI ITSM V2.0</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <Background4 />
      <Container29 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-[150.52999877929688px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end min-w-[inherit] pl-[857.075px] relative w-full">
          <Container28 />
        </div>
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[0.005px] h-[100px] items-center left-0 pb-[0.533px] px-[48px] right-0 top-0" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[0.533px] border-solid inset-0 pointer-events-none" />
      <Heading />
      <Margin3 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="relative shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-2px_rgba(0,0,0,0.05)] size-full" data-name="발표자료 - 기대효과 및 핵심 강점" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(240, 240, 240) 0%, rgb(240, 240, 240) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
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