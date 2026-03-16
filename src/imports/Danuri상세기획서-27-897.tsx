import svgPaths from "./svg-x6f2pmp75s";
import imgImage from "figma:asset/29e77beaba28a32bad9b9f14892a12b171a509af.png";
import imgImage1 from "figma:asset/978a22f767541c15364aa4ebe2f69fb1abeac71b.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M4 2V10" id="Vector" stroke="var(--stroke-0, #C4B5FD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p34116ba0} id="Vector_2" stroke="var(--stroke-0, #C4B5FD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1fe50c00} id="Vector_3" stroke="var(--stroke-0, #C4B5FD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3c72c380} id="Vector_4" stroke="var(--stroke-0, #C4B5FD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[rgba(124,58,237,0.7)] relative rounded-[9px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[13.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[13.5px] left-0 text-[9px] text-[rgba(255,255,255,0.38)] top-[0.33px] tracking-[1.35px]">02</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex h-[14.396px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[14.4px] relative shrink-0 text-[12px] text-white">프로세스 정의서</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[27.896px] relative shrink-0 w-[75.375px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <Container5 />
    </div>
  );
}

function Container6() {
  return <div className="bg-[rgba(255,255,255,0.1)] h-px shrink-0 w-full" data-name="Container" />;
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[43px] items-start left-[14px] top-[28px] w-[212px]" data-name="Container">
      <Container3 />
      <Container6 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[12px] left-[10px] top-[8px] w-[190.667px]" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[#c4b5fd] text-[8px] top-[0.33px] tracking-[0.96px]">01</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute content-stretch flex h-[14.292px] items-start left-[10px] top-[22px] w-[190.667px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[14.3px] min-h-px min-w-px relative text-[11px] text-white whitespace-pre-wrap">프로세스 정의서 개요</p>
    </div>
  );
}

function Container8() {
  return <div className="absolute bg-[#a78bfa] h-[27px] left-0 rounded-br-[2px] rounded-tr-[2px] top-[8.86px] w-[3px]" data-name="Container" />;
}

function Button() {
  return (
    <div className="absolute bg-[rgba(124,58,237,0.35)] border-[0.667px] border-[rgba(167,139,250,0.4)] border-solid h-[45.625px] left-0 rounded-[9px] top-0 w-[212px]" data-name="Button">
      <Paragraph2 />
      <Paragraph3 />
      <Container8 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">02</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">프로세스 목록</p>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[49.63px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph4 />
      <Paragraph5 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">03</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.1.1. 기본 요청 등록</p>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[99.25px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph6 />
      <Paragraph7 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">04</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.1.2. 서비스 요청 접수</p>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[148.88px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph8 />
      <Paragraph9 />
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">05</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.1.3. 요청 유형 생성</p>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[198.5px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph10 />
      <Paragraph11 />
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">06</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.2.1. 기본 요청 처리</p>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[248.13px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph12 />
      <Paragraph13 />
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">07</p>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.2.2. 담당자 배정 및 이관</p>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[297.75px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph14 />
      <Paragraph15 />
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">08</p>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.2.3. 변경 영향도 분석 및 계획 수립</p>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[347.38px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph16 />
      <Paragraph17 />
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">09</p>
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.2.4. 작업 승인 결재</p>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[397px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph18 />
      <Paragraph19 />
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">10</p>
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.2.5. 처리 내역 및 메모 이력 관리</p>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[446.63px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph20 />
      <Paragraph21 />
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">11</p>
    </div>
  );
}

function Paragraph23() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.2.6. 진행 상태 변경 및 테스트 검증</p>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[496.25px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph22 />
      <Paragraph23 />
    </div>
  );
}

function Paragraph24() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[12px] left-0 text-[8px] text-[rgba(255,255,255,0.28)] top-[0.33px] tracking-[0.96px]">12</p>
    </div>
  );
}

function Paragraph25() {
  return (
    <div className="content-stretch flex h-[14.292px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[14.3px] min-h-px min-w-px relative text-[11px] text-[rgba(255,255,255,0.58)] whitespace-pre-wrap">1.2.7. 배포 계획 수립 및 배포</p>
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[2px] h-[45.625px] items-start left-0 pb-[0.667px] pt-[8.667px] px-[10.667px] rounded-[9px] top-[545.88px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(255,255,255,0.07)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Paragraph24 />
      <Paragraph25 />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[1037.333px] left-[14px] overflow-clip top-[87px] w-[212px]" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
      <Button7 />
      <Button8 />
      <Button9 />
      <Button10 />
      <Button11 />
    </div>
  );
}

function Container10() {
  return <div className="absolute bg-[rgba(255,255,255,0.1)] h-px left-0 top-0 w-[212px]" data-name="Container" />;
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.pd1f0180} id="Vector" stroke="var(--stroke-0, #C4B5FD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p1c197ec0} id="Vector_2" stroke="var(--stroke-0, #C4B5FD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 10.5V7" id="Vector_3" stroke="var(--stroke-0, #C4B5FD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M5.25 8.75L7 10.5L8.75 8.75" id="Vector_4" stroke="var(--stroke-0, #C4B5FD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="flex-[1_0_0] h-[18px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[18px] left-[33.5px] text-[#c4b5fd] text-[12px] text-center top-0">PDF 다운로드</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[18px] relative shrink-0 w-[88.823px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Icon1 />
        <Text />
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute bg-[rgba(124,58,237,0.18)] content-stretch flex flex-col h-[37.333px] items-center left-0 px-[0.667px] py-[9.667px] rounded-[9px] top-[11px] w-[212px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(167,139,250,0.35)] border-solid inset-0 pointer-events-none rounded-[9px]" />
      <Container11 />
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute h-[21px] left-[12px] top-[9px] w-[15.573px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[21px] left-[8px] text-[14px] text-[rgba(255,255,255,0.6)] text-center top-0">↩</p>
    </div>
  );
}

function Button13() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.06)] border-[0.667px] border-[rgba(255,255,255,0.1)] border-solid h-[40.333px] left-0 rounded-[9px] top-[56.33px] w-[212px]" data-name="Button">
      <Text1 />
      <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[18px] left-[73.57px] text-[12px] text-[rgba(255,255,255,0.6)] text-center top-[10.5px]">목차로 돌아가기</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute h-[96.667px] left-[14px] top-[1136.33px] w-[212px]" data-name="Container">
      <Container10 />
      <Button12 />
      <Button13 />
    </div>
  );
}

function Container12() {
  return <div className="absolute border-40 border-[rgba(255,255,255,0.04)] border-solid left-[90px] rounded-[110px] size-[220px] top-[933px]" data-name="Container" />;
}

function Container13() {
  return <div className="absolute border-24 border-[rgba(255,255,255,0.03)] border-solid left-[150px] rounded-[60px] size-[120px] top-[993px]" data-name="Container" />;
}

function Container1() {
  return (
    <div className="absolute h-[1253px] left-[11.11px] overflow-clip top-[0.17px] w-[240px]" data-name="Container" style={{ backgroundImage: "linear-gradient(117.756deg, rgb(26, 5, 51) 8.4861%, rgb(59, 26, 107) 91.514%)" }}>
      <Container2 />
      <Container7 />
      <Container9 />
      <Container12 />
      <Container13 />
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute h-[27.42px] left-[39.88px] top-[15.65px] w-[134.329px]" data-name="Text">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#111827] text-[22px] top-[-0.23px]">Menu Structure</p>
    </div>
  );
}

function Container18() {
  return <div className="absolute bg-[#d9d9d9] h-[18.28px] left-[189.17px] top-[20.22px] w-[0.831px]" data-name="Container" />;
}

function Text3() {
  return (
    <div className="absolute h-[27.42px] left-[204.96px] top-[15.65px] w-[150.636px]" data-name="Text">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#5e5e5e] text-[22px] top-[-0.23px]">프로세스 정의서 개요</p>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute bg-[#1f2937] h-[24.512px] left-[1766.13px] rounded-[4px] top-[17.1px] w-[149.104px]" data-name="Container">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[19.5px] left-[14.96px] text-[13px] text-white top-[4.26px] tracking-[2px] uppercase">SYSTEM PROCESS</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-white h-[59.825px] relative shrink-0 w-[1955.112px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[1.333px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text2 />
        <Container18 />
        <Text3 />
        <Container19 />
      </div>
    </div>
  );
}

function Paragraph26() {
  return (
    <div className="absolute h-[12.464px] left-0 top-0 w-[140.665px]" data-name="Paragraph">
      <p className="absolute font-['Monaco:Regular',sans-serif] leading-[15px] left-0 not-italic text-[#60a5fa] text-[10px] top-[0.55px] tracking-[2.2px] uppercase">DANURI</p>
    </div>
  );
}

function Paragraph27() {
  return (
    <div className="absolute h-[26.753px] left-0 top-[19.11px] w-[140.665px]" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:ExtraBold',sans-serif] font-extrabold leading-[32.2px] left-0 text-[28px] text-white top-[-0.55px] tracking-[-0.8px]">프로세스 정의서</p>
    </div>
  );
}

function Paragraph28() {
  return (
    <div className="absolute h-[18.695px] left-0 top-[50.85px] w-[140.665px]" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#7ea8d8] text-[15px] top-[-1.34px]">시스템 프로세스 관리</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[69.545px] relative shrink-0 w-[140.665px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph26 />
        <Paragraph27 />
        <Paragraph28 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[18.28px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.2798 18.2798">
        <g id="Icon">
          <path d={svgPaths.p14a6d700} id="Vector" stroke="var(--stroke-0, #60A5FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.52332" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-[rgba(96,165,250,0.12)] relative shrink-0 size-[43.207px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[1.333px] border-[rgba(96,165,250,0.3)] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[1.333px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[106.104px] relative rounded-[14px] shrink-0 w-[607.112px]" data-name="Container" style={{ backgroundImage: "linear-gradient(170.087deg, rgb(15, 36, 68) 0%, rgb(26, 58, 107) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[24.927px] relative size-full">
        <Container23 />
        <Container24 />
      </div>
    </div>
  );
}

function Container27() {
  return <div className="bg-[#226bef] h-[21.603px] rounded-[3px] shrink-0 w-[3.324px]" data-name="Container" />;
}

function Text4() {
  return (
    <div className="h-[27.42px] relative shrink-0 w-[132.347px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#1f2937] text-[22px] top-[-0.23px] tracking-[-0.3px]">프로세스 구조 개요</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute content-stretch flex gap-[9.971px] h-[27.42px] items-center left-0 top-0 w-[607.112px]" data-name="Container">
      <Container27 />
      <Text4 />
    </div>
  );
}

function Paragraph29() {
  return (
    <div className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal h-[104.521px] leading-[31.45px] left-0 text-[#4b5563] text-[17px] top-[44.04px] w-[607.112px]" data-name="Paragraph">
      <p className="absolute left-0 top-[-1.57px]">DANURI 관리자 시스템은 사용자 페이지와 관리자 페이지 2가지로 크게 구분되며</p>
      <p className="absolute left-0 top-[24.56px]">그 안에서 4개의 권한 체계를 바탕으로 상호 작용한다.</p>
      <p className="absolute left-0 top-[50.69px]">데이터의 등록부터 처리 완료까지의 과정을 화면이나 데이터가 아닌</p>
      <p className="absolute left-0 top-[76.82px]">업무의 개념적 흐름을 바탕으로 정의한다.</p>
    </div>
  );
}

function Paragraph30() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[19.5px] left-0 text-[#1d4ed8] text-[13px] top-[0.11px]">작성 규칙</p>
    </div>
  );
}

function Paragraph31() {
  return (
    <div className="h-[19.942px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#374151] text-[15px] top-[-0.23px]">버전 관리는 각 프로세스 별로 진행되며 프로세스 개요란에 작성</p>
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute bg-[#f8faff] content-stretch flex flex-col gap-[3.324px] h-[61.071px] items-start left-0 pl-[19.942px] pr-[16.618px] pt-[10.802px] rounded-br-[8px] rounded-tr-[8px] top-[163.51px] w-[607.112px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#226bef] border-l-4 border-solid inset-0 pointer-events-none rounded-br-[8px] rounded-tr-[8px]" />
      <Paragraph30 />
      <Paragraph31 />
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[224.586px] relative shrink-0 w-[607.112px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container26 />
        <Paragraph29 />
        <Container28 />
      </div>
    </div>
  );
}

function Paragraph32() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[574.984px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[16.5px] left-0 text-[#9ca3af] text-[11px] top-[-0.89px] tracking-[1.1px] uppercase">제목 작성 가이드</p>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="h-[327.246px] relative shrink-0 w-[574.984px]" data-name="Image (제목 작성가이드)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Container30() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[574.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Image />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[607.112px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8.309px] items-start overflow-clip pl-[16.064px] pr-[1.333px] py-[12.74px] relative rounded-[inherit] size-full">
        <Paragraph32 />
        <Container30 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.333px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Paragraph33() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[574.984px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[16.5px] left-0 text-[#9ca3af] text-[11px] top-[-0.89px] tracking-[1.1px] uppercase">프로세스 요소 설명</p>
      </div>
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[327.245px] relative shrink-0 w-[574.984px]" data-name="Image (프로세스 요소 설명)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage1} />
    </div>
  );
}

function Container32() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[574.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Image1 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[607.112px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8.309px] items-start overflow-clip pl-[16.064px] pr-[1.333px] py-[12.74px] relative rounded-[inherit] size-full">
        <Paragraph33 />
        <Container32 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.333px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute bg-white h-[1193.175px] left-0 top-0 w-[681.34px]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[19.942px] items-start overflow-clip pb-[26.58px] pl-[39.883px] pr-[1.333px] pt-[26.589px] relative rounded-[inherit] size-full">
        <Container22 />
        <Container25 />
        <Container29 />
        <Container31 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r-[1.333px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container35() {
  return <div className="bg-[#226bef] h-[21.603px] rounded-[3px] shrink-0 w-[3.324px]" data-name="Container" />;
}

function Text5() {
  return (
    <div className="h-[27.42px] relative shrink-0 w-[81.723px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#1f2937] text-[22px] top-[-0.23px] tracking-[-0.3px]">사용자 권한</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[27.42px] relative shrink-0 w-[1200.653px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[9.971px] items-center relative size-full">
        <Container35 />
        <Text5 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="bg-[#ede9fe] h-[31.02px] relative rounded-[8px] shrink-0 w-[99.708px]" data-name="Text">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(124,58,237,0.19)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[24px] left-[50.35px] text-[#7c3aed] text-[16px] text-center top-[4.2px]">시스템 관리자</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[18.358px] relative shrink-0 w-[10.343px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[22.1px] left-0 text-[#d1d5db] text-[13px] top-[-0.78px]">—</p>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[22.599px] relative shrink-0 w-[226.836px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[27.2px] left-0 text-[#374151] text-[16px] top-[-1.23px]">이 프로그램을 수정 및 편집하는 별도의 권한</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[22.599px] relative shrink-0 w-[993.482px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.647px] items-start relative size-full">
        <Text7 />
        <Text8 />
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[18.28px] h-[63.149px] items-center left-[44.87px] pl-[23.265px] pr-[1.333px] py-[1.333px] rounded-br-[12px] rounded-tr-[12px] top-0 w-[1155.785px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#7c3aed] border-b-[1.333px] border-l-4 border-r-[1.333px] border-solid border-t-[1.333px] inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <Text6 />
      <Container39 />
    </div>
  );
}

function Text9() {
  return (
    <div className="bg-[#ede9fe] h-[54px] relative rounded-[6px] w-[23px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[15px] left-[-4.43px] text-[#7c3aed] text-[10px] top-[-3.99px] tracking-[1px]">System</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute content-stretch flex h-[63.149px] items-center justify-center left-0 top-0 w-[36.56px]" data-name="Container">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Text9 />
        </div>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="h-[63.149px] relative shrink-0 w-[1200.653px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container38 />
        <Container40 />
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="bg-[#dbeafe] h-[31.02px] relative rounded-[8px] shrink-0 w-[91.399px]" data-name="Text">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(29,78,216,0.19)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[24px] left-[45.93px] text-[#1d4ed8] text-[16px] text-center top-[4.2px]">총괄 관리자</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[18.358px] relative shrink-0 w-[10.343px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[22.1px] left-0 text-[#d1d5db] text-[13px] top-[-0.78px]">—</p>
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[22.599px] relative shrink-0 w-[203.857px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[27.2px] left-0 text-[#374151] text-[16px] top-[-1.23px]">각종 모니터링 및 기관 관리자 권한 처리</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[22.599px] items-start relative shrink-0 w-full" data-name="Container">
      <Text11 />
      <Text12 />
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[18.358px] relative shrink-0 w-[10.343px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[22.1px] left-0 text-[#d1d5db] text-[13px] top-[-0.78px]">—</p>
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[22.599px] relative shrink-0 w-[143.071px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[27.2px] left-0 text-[#374151] text-[16px] top-[-1.23px]">하위 모든 Admin 권한 포함</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[22.599px] items-start relative shrink-0 w-full" data-name="Container">
      <Text13 />
      <Text14 />
    </div>
  );
}

function Container43() {
  return (
    <div className="flex-[1_0_0] h-[49.352px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.154px] items-start relative size-full">
        <Container44 />
        <Container45 />
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[18.28px] h-[81.48px] items-center left-[44.87px] pl-[23.265px] pr-[21.049px] py-[1.333px] rounded-br-[12px] rounded-tr-[12px] top-0 w-[1155.785px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#1d4ed8] border-b-[1.333px] border-l-4 border-r-[1.333px] border-solid border-t-[1.333px] inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <Text10 />
      <Container43 />
    </div>
  );
}

function Text15() {
  return (
    <div className="bg-[#dbeafe] h-[47px] relative rounded-[6px] w-[23px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[15px] left-[-4.43px] text-[#1d4ed8] text-[10px] top-[-3.99px] tracking-[1px]">Admin</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="absolute content-stretch flex h-[81.48px] items-center justify-center left-0 top-0 w-[36.56px]" data-name="Container">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Text15 />
        </div>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[81.48px] relative shrink-0 w-[1200.653px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container42 />
        <Container46 />
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="bg-[#dbeafe] h-[31.02px] relative rounded-[8px] shrink-0 w-[91.399px]" data-name="Text">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(29,78,216,0.19)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[24px] left-[45.93px] text-[#1d4ed8] text-[16px] text-center top-[4.2px]">업무 담당자</p>
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[18.358px] relative shrink-0 w-[10.343px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[22.1px] left-0 text-[#d1d5db] text-[13px] top-[-0.78px]">—</p>
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[22.599px] relative shrink-0 w-[143.149px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[27.2px] left-0 text-[#374151] text-[16px] top-[-1.23px]">데이터 등록, 가공 업무 수행</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[22.599px] items-start relative shrink-0 w-full" data-name="Container">
      <Text17 />
      <Text18 />
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[18.358px] relative shrink-0 w-[10.343px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[22.1px] left-0 text-[#d1d5db] text-[13px] top-[-0.78px]">—</p>
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[22.599px] relative shrink-0 w-[118.092px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[27.2px] left-0 text-[#374151] text-[16px] top-[-1.23px]">담당 프로젝트 SR 관리</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[22.599px] items-start relative shrink-0 w-full" data-name="Container">
      <Text19 />
      <Text20 />
    </div>
  );
}

function Container49() {
  return (
    <div className="flex-[1_0_0] h-[49.352px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.154px] items-start relative size-full">
        <Container50 />
        <Container51 />
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[18.28px] h-[81.48px] items-center left-[44.87px] pl-[23.265px] pr-[21.049px] py-[1.333px] rounded-br-[12px] rounded-tr-[12px] top-0 w-[1155.785px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#1d4ed8] border-b-[1.333px] border-l-4 border-r-[1.333px] border-solid border-t-[1.333px] inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <Text16 />
      <Container49 />
    </div>
  );
}

function Container52() {
  return <div className="absolute h-[81.48px] left-0 top-0 w-[36.56px]" data-name="Container" />;
}

function Container47() {
  return (
    <div className="h-[81.48px] relative shrink-0 w-[1200.653px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container48 />
        <Container52 />
      </div>
    </div>
  );
}

function Text21() {
  return (
    <div className="bg-[#dcfce7] h-[31.02px] relative rounded-[8px] shrink-0 w-[91.399px]" data-name="Text">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(22,163,74,0.19)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[24px] left-[45.46px] text-[#16a34a] text-[16px] text-center top-[4.2px]">사용자</p>
      </div>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[18.358px] relative shrink-0 w-[10.343px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[22.1px] left-0 text-[#d1d5db] text-[13px] top-[-0.78px]">—</p>
      </div>
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[22.599px] relative shrink-0 w-[101.933px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[27.2px] left-0 text-[#374151] text-[16px] top-[-1.23px]">데이터 검색 및 활용</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[22.599px] items-start relative shrink-0 w-full" data-name="Container">
      <Text22 />
      <Text23 />
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[18.358px] relative shrink-0 w-[10.343px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[22.1px] left-0 text-[#d1d5db] text-[13px] top-[-0.78px]">—</p>
      </div>
    </div>
  );
}

function Text25() {
  return (
    <div className="h-[22.599px] relative shrink-0 w-[109.939px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[27.2px] left-0 text-[#374151] text-[16px] top-[-1.23px]">SR 요청 생성 및 추적</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[22.599px] items-start relative shrink-0 w-full" data-name="Container">
      <Text24 />
      <Text25 />
    </div>
  );
}

function Container55() {
  return (
    <div className="flex-[1_0_0] h-[49.352px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.155px] items-start relative size-full">
        <Container56 />
        <Container57 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[18.28px] h-[81.48px] items-center left-[44.87px] pl-[23.265px] pr-[21.049px] py-[1.333px] rounded-br-[12px] rounded-tr-[12px] top-0 w-[1155.785px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#16a34a] border-b-[1.333px] border-l-4 border-r-[1.333px] border-solid border-t-[1.333px] inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <Text21 />
      <Container55 />
    </div>
  );
}

function Text26() {
  return (
    <div className="bg-[#dcfce7] h-[38px] relative rounded-[6px] w-[23px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[15px] left-[-4.43px] text-[#16a34a] text-[10px] top-[-3.99px] tracking-[1px]">User</p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="absolute content-stretch flex h-[81.48px] items-center justify-center left-0 top-0 w-[36.56px]" data-name="Container">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Text26 />
        </div>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="h-[81.48px] relative shrink-0 w-[1200.653px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container54 />
        <Container58 />
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[1200.653px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.971px] items-start relative size-full">
        <Container37 />
        <Container41 />
        <Container47 />
        <Container53 />
      </div>
    </div>
  );
}

function Text27() {
  return (
    <div className="h-[24.927px] relative shrink-0 w-[22.824px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#0a0a0a] text-[20px] top-[-0.78px]">⚠️</p>
      </div>
    </div>
  );
}

function Paragraph34() {
  return (
    <div className="h-[19.942px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[24px] left-0 text-[#92400e] text-[16px] top-[-1.34px]">수행 주체를 작성할 때는 가장 낮은 권한을 기준으로 한다.</p>
    </div>
  );
}

function Paragraph35() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[19.5px] left-0 text-[#b45309] text-[13px] top-[0.11px]">(상위 권한은 하위 권한을 모두 수용한다는 조건)</p>
    </div>
  );
}

function Container60() {
  return (
    <div className="h-[38.637px] relative shrink-0 w-[292.581px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.493px] items-start relative size-full">
        <Paragraph34 />
        <Paragraph35 />
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="bg-[#fffbeb] h-[67.441px] relative rounded-[12px] shrink-0 w-[1200.653px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#fcd34d] border-[1.333px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.633px] items-center pl-[19.387px] pr-[1.333px] py-[1.333px] relative size-full">
        <Text27 />
        <Container60 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute bg-[#f5f6f8] content-stretch flex flex-col gap-[16.618px] h-[546px] items-start left-[680.89px] overflow-clip pl-[36.56px] py-[26.589px] top-[0.01px] w-[1274px]" data-name="Container">
      <Container34 />
      <Container36 />
      <Container59 />
    </div>
  );
}

function Container20() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[1955.112px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container21 />
        <Container33 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-[#f5f6f8] content-stretch flex flex-col h-[1264px] items-start overflow-clip relative shrink-0 w-[1515px]" data-name="Container">
      <Container17 />
      <Container20 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[1253px] items-start left-0 overflow-clip top-0 w-[1955.112px]" data-name="Container">
      <Container16 />
    </div>
  );
}

function Container61() {
  return (
    <div className="absolute h-[12.463px] left-[2311.72px] top-[1479px] w-[19.345px]" data-name="Container">
      <p className="absolute font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[15px] left-0 text-[10px] text-[rgba(0,0,0,0.18)] top-[0.11px]">1 / 12</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[1253px] left-[251.11px] overflow-clip rounded-[6px] shadow-[0px_28px_80px_0px_rgba(0,0,0,0.65)] top-[0.17px] w-[1955.112px]" data-name="Container">
      <Container15 />
      <Container61 />
    </div>
  );
}

function Container() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[2217.333px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container1 />
        <Container14 />
      </div>
    </div>
  );
}

function Tq() {
  return (
    <div className="absolute bg-[#0d1117] content-stretch flex flex-col h-[1305.333px] items-center justify-center left-0 overflow-clip top-0 w-[2217.333px]" data-name="TQ">
      <Container />
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[14px] size-[13px] top-[8.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="Icon">
          <path d={svgPaths.p133cf380} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" strokeWidth="1.08333" />
          <path d={svgPaths.p26ac9680} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" strokeWidth="1.08333" />
          <path d="M7.58333 2.16667H11.375" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" strokeWidth="1.08333" />
          <path d="M7.58333 4.875H11.375" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" strokeWidth="1.08333" />
          <path d="M7.58333 8.125H11.375" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" strokeWidth="1.08333" />
          <path d="M7.58333 10.8333H11.375" id="Vector_6" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" strokeWidth="1.08333" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.07)] border-[0.667px] border-[rgba(255,255,255,0.13)] border-solid h-[31.333px] left-[839.24px] rounded-[8px] top-[10.33px] w-[79.448px]" data-name="Button">
      <Icon3 />
      <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[18px] left-[49px] text-[12px] text-[rgba(255,255,255,0.75)] text-center top-[6px]">목차로</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 9.33333">
              <path d={svgPaths.p2ab2d800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.18" strokeWidth="1.33333" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-center left-[926.69px] px-[10px] top-[10px] w-[36px]" data-name="Button">
      <Icon4 />
    </div>
  );
}

function Container64() {
  return <div className="bg-[#7c3aed] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button16() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container64 />
      </div>
    </div>
  );
}

function Container65() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button17() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container65 />
      </div>
    </div>
  );
}

function Container66() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button18() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container66 />
      </div>
    </div>
  );
}

function Container67() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button19() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container67 />
      </div>
    </div>
  );
}

function Container68() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button20() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container68 />
      </div>
    </div>
  );
}

function Container69() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button21() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container69 />
      </div>
    </div>
  );
}

function Container70() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button22() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container70 />
      </div>
    </div>
  );
}

function Container71() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button23() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container71 />
      </div>
    </div>
  );
}

function Container72() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button24() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container72 />
      </div>
    </div>
  );
}

function Container73() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button25() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container73 />
      </div>
    </div>
  );
}

function Container74() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button26() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container74 />
      </div>
    </div>
  );
}

function Container75() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button27() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container75 />
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="absolute content-stretch flex gap-[5px] h-[14px] items-center left-[962.69px] px-[10px] top-[19px] w-[237px]" data-name="Container">
      <Button16 />
      <Button17 />
      <Button18 />
      <Button19 />
      <Button20 />
      <Button21 />
      <Button22 />
      <Button23 />
      <Button24 />
      <Button25 />
      <Button26 />
      <Button27 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-h-px min-w-px relative" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 9.33333">
              <path d={svgPaths.p3ec8f700} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.65" strokeWidth="1.33333" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Button28() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-center left-[1199.69px] px-[10px] top-[10px] w-[36px]" data-name="Button">
      <Icon5 />
    </div>
  );
}

function Container76() {
  return <div className="absolute bg-[rgba(255,255,255,0.1)] h-[24px] left-[1247.69px] top-[14px] w-px" data-name="Container" />;
}

function Text28() {
  return (
    <div className="h-[15px] relative shrink-0 w-[117.396px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[15px] left-0 text-[10px] text-[rgba(255,255,255,0.36)] top-[0.33px] tracking-[0.6px]">02 프로세스 정의서 1 / 12</p>
      </div>
    </div>
  );
}

function Text29() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[117.396px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[18px] left-0 text-[12px] text-[rgba(255,255,255,0.85)] top-0">프로세스 정의서 개요</p>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="absolute content-stretch flex flex-col gap-px h-[34px] items-start left-[1260.69px] top-[9px] w-[117.396px]" data-name="Container">
      <Text28 />
      <Text29 />
    </div>
  );
}

function Container78() {
  return (
    <div className="absolute h-[15px] left-[2134.01px] top-[18.5px] w-[63.323px]" data-name="Container">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[15px] left-0 text-[10px] text-[rgba(255,255,255,0.2)] top-[0.33px]">ESC · 목차 복귀</p>
    </div>
  );
}

function Container62() {
  return (
    <div className="absolute bg-[rgba(8,8,18,0.95)] h-[52px] left-0 top-[1253.33px] w-[2217.333px]" data-name="Container">
      <Button14 />
      <Button15 />
      <Container63 />
      <Button28 />
      <Container76 />
      <Container77 />
      <Container78 />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[20px] h-[41px] items-center left-[975px] px-[32px] top-[613px] w-[758px]" data-name="Header">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[13px] text-black whitespace-nowrap">
        <p className="leading-[1.7]">Menu Structure</p>
      </div>
      <div className="bg-[#d9d9d9] h-[25px] shrink-0 w-px" data-name="Header Divider" />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] min-h-px min-w-px relative text-[#5e5e5e] text-[12px]">
        <p className="leading-[1.5] whitespace-pre-wrap">프로세스 명</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[38px] mb-[-20px] relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start pb-[9px] relative">
        <Container79 />
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="mb-[-20px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">
          <p className="leading-[31.5px]">프로세스 완료</p>
        </div>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[41px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[7px] text-center text-white whitespace-nowrap">
        <p className="leading-[24.75px]">프로세스 ID</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="mb-[-20px] relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container81 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col h-[56px] items-center justify-center left-[1307px] min-w-[100px] pb-[40.4px] pt-[20.4px] px-[11.5px] rounded-[75px] top-[951px] w-[100px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin />
      <Container80 />
      <Margin1 />
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-center whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[38px] mb-[-20px] relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start pb-[9px] relative">
        <Container82 />
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="mb-[-20px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">프로세스</p>
        </div>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[41px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[7px] text-black text-center whitespace-nowrap">
        <p className="leading-[24.75px]">프로세스 ID</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="mb-[-20px] relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container84 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[56px] items-center justify-center left-[1307px] min-w-[100px] pb-[40.4px] pt-[20.4px] px-[11.5px] rounded-[75px] top-[876px] w-[100px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin2 />
      <Container83 />
      <Margin3 />
    </div>
  );
}

function Container85() {
  return (
    <div className="mb-[-20px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-black text-center whitespace-nowrap">
          <p className="leading-[31.5px]">프로세스 ID</p>
        </div>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[41px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[7px] text-black text-center whitespace-nowrap">
        <p className="leading-[24.75px]">세부 프로세스</p>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="mb-[-20px] relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container86 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[56px] items-center justify-center left-[1307px] min-w-[100px] pb-[40.4px] pt-[20.4px] px-[11.5px] rounded-[75px] top-[1026px] w-[100px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container85 />
      <Margin4 />
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[30px]"></p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="h-[38px] mb-[-20px] relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start pb-[9px] relative">
        <Container87 />
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="mb-[-20px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">
          <p className="leading-[31.5px]">프로세스 시작</p>
        </div>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[41px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[7px] text-center text-white whitespace-nowrap">
        <p className="leading-[24.75px]">프로세스 ID</p>
      </div>
    </div>
  );
}

function Margin6() {
  return (
    <div className="mb-[-20px] relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3px] relative">
        <Container89 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="absolute bg-[#226bef] content-stretch flex flex-col h-[56px] items-center justify-center left-[1307px] min-w-[100px] pb-[38.9px] pt-[18.9px] px-[10px] rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] top-[801px] w-[100px]" data-name="Background+Border+Shadow">
      <Margin5 />
      <Container88 />
      <Margin6 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-start pb-[14.4px] relative shrink-0 w-[95px]" data-name="Heading 3">
      <div aria-hidden="true" className="absolute border-b-[2.4px] border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[11px] text-black tracking-[1.5px] uppercase whitespace-nowrap">
        <p className="leading-[31.5px]">프로세스 개요</p>
      </div>
    </div>
  );
}

function Heading3Margin() {
  return (
    <div className="h-[38px] relative shrink-0 w-[367px]" data-name="Heading 3:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24px] relative size-full">
        <Heading />
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col h-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] w-full">
        <p className="leading-[24px] whitespace-pre-wrap">수행주체</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex flex-col h-[15px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[8px] relative shrink-0 text-[14px] text-black w-full whitespace-pre-wrap">수행 주체</p>
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col gap-[9px] items-start mb-[-5px] relative shrink-0 w-[124px]" data-name="Container">
      <Container92 />
      <Container93 />
    </div>
  );
}

function Container96() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-13px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium h-[33px] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[11px] w-full">
        <p className="leading-[24px] whitespace-pre-wrap">Version</p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-13px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">버전 - 작성 일자</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[13px] relative shrink-0 w-[135px]" data-name="Container">
      <Container96 />
      <Container97 />
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-5px] relative shrink-0 w-full" data-name="Container">
      <Container95 />
    </div>
  );
}

function Container90() {
  return (
    <div className="relative shrink-0 w-[111px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[5px] relative w-full">
        <Container91 />
        <Container94 />
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="absolute bg-[rgba(249,250,251,0.3)] content-stretch flex flex-col inset-[698px_1090px_453px_991px] items-start p-[24.8px] rounded-[6px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border-[#eee] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <Heading3Margin />
      <Container90 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[2.4px] relative shrink-0 w-[85px]" data-name="Heading 3">
      <div aria-hidden="true" className="absolute border-b-[2.4px] border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-black tracking-[1.5px] uppercase whitespace-nowrap">
        <p className="leading-[31.5px]">1.1 요청 등록</p>
      </div>
    </div>
  );
}

function Heading3Margin1() {
  return (
    <div className="relative shrink-0 w-[85px]" data-name="Heading 3:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Heading1 />
      </div>
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-7px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[10px] w-full">
        <p className="leading-[24px] whitespace-pre-wrap">목차</p>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-7px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[10px] text-black w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.1.1. 기본 요청 등록</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-7px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.1.2. 서비스 요청 접수</p>
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-7px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] w-full" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="leading-[24px] whitespace-pre-wrap">1.1.3. 요청 유형 생성</p>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7px] relative shrink-0 w-full" data-name="Container">
      <Container101 />
      <Container102 />
      <Container103 />
      <Container104 />
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Container100 />
    </div>
  );
}

function Container98() {
  return (
    <div className="relative shrink-0 w-[127px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Container99 />
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="absolute bg-[rgba(249,250,251,0.3)] content-stretch flex flex-col inset-[695px_484px_485px_1571px] items-start pb-[24.8px] pt-[7.5px] px-[24.8px] rounded-[6px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border-[#eee] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <Heading3Margin1 />
      <Container98 />
    </div>
  );
}

function Container106() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[24px]">범례</p>
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center relative">
        <Container106 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#226bef] content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[37px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-white h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[24px]">시작</p>
      </div>
    </div>
  );
}

function Container107() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder />
        <Container108 />
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-black content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[37px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-white h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container110() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[24px]">끝</p>
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder1 />
        <Container110 />
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-white content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[37px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-black h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container112() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[24px]">화면</p>
      </div>
    </div>
  );
}

function Container111() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder2 />
        <Container112 />
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#f0f0f0] col-1 content-stretch flex h-[24px] items-center justify-center justify-self-start p-[2.4px] relative rounded-[6px] row-1 self-start shrink-0 w-[37px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-black h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container114() {
  return (
    <div className="col-2 content-stretch flex flex-col items-start justify-self-start relative row-1 self-start shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[24px]">{` 백엔드`}</p>
      </div>
    </div>
  );
}

function Container113() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[12px] gap-y-[12px] grid-cols-[repeat(2,fit-content(100%))] grid-rows-[repeat(1,minmax(0,1fr))] h-full inline-grid relative">
        <BackgroundBorder3 />
        <Container114 />
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-white content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[37px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-black h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container116() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[24px]">화면 분기</p>
      </div>
    </div>
  );
}

function Container115() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder4 />
        <Container116 />
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[#f9f9f9] content-stretch flex h-[24px] items-center justify-center p-[2.4px] relative rounded-[6px] shrink-0 w-[37px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-black h-[3px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container118() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[10px] text-black whitespace-nowrap">
        <p className="leading-[24px]">프로그램 분기</p>
      </div>
    </div>
  );
}

function Container117() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder5 />
        <Container118 />
      </div>
    </div>
  );
}

function BackgroundBorder6() {
  return (
    <div className="h-[24px] relative shrink-0 w-[37px]" data-name="Background+Border">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37 24">
        <g id="Background+Border">
          <rect fill="var(--fill-0, white)" height="22.5" rx="5.25" width="35.5" x="0.75" y="0.75" />
          <rect height="22.5" rx="5.25" stroke="var(--stroke-0, #D1D5DB)" strokeWidth="1.5" width="35.5" x="0.75" y="0.75" />
          <path d="M2.75 14.7H31.25L26.75 8.7" id="Vector 5" stroke="var(--stroke-0, black)" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

function Container120() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">
        <p className="leading-[24px]">액션 흐름</p>
      </div>
    </div>
  );
}

function Container119() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder6 />
        <Container120 />
      </div>
    </div>
  );
}

function BackgroundBorder7() {
  return (
    <div className="h-[24px] relative shrink-0 w-[37px]" data-name="Background+Border">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37 24">
        <g id="Background+Border">
          <rect fill="var(--fill-0, white)" height="22.5" rx="5.25" width="35.5" x="0.75" y="0.75" />
          <rect height="22.5" rx="5.25" stroke="var(--stroke-0, #D1D5DB)" strokeWidth="1.5" width="35.5" x="0.75" y="0.75" />
          <path d="M2.75 14.7H31.25L26.75 8.7" id="Vector 6" stroke="var(--stroke-0, black)" strokeDasharray="6 3" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

function Container122() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">
        <p className="leading-[24px]">데이터 흐름</p>
      </div>
    </div>
  );
}

function Container121() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder7 />
        <Container122 />
      </div>
    </div>
  );
}

function BackgroundBorder8() {
  return (
    <div className="bg-white content-stretch flex h-[24px] items-center justify-center p-[1.5px] relative rounded-[6px] shrink-0 w-[37px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#d1d5db] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="bg-[#9ca3af] h-[1.5px] shrink-0 w-[12px]" data-name="Horizontal Divider" />
    </div>
  );
}

function Container124() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">
        <p className="leading-[24px]">구성요소</p>
      </div>
    </div>
  );
}

function Container123() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <BackgroundBorder8 />
        <Container124 />
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur() {
  return (
    <div className="absolute backdrop-blur-[3px] bg-[rgba(255,255,255,0.9)] bottom-[98px] content-stretch flex flex-col gap-[5px] h-[315px] items-start p-[18.8px] right-[1090px] rounded-[6px] w-[136px]" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1.5px_3px_0px_rgba(0,0,0,0.05)]" />
      <Container105 />
      <Container107 />
      <Container109 />
      <Container111 />
      <Container113 />
      <Container115 />
      <Container117 />
      <Container119 />
      <Container121 />
      <Container123 />
    </div>
  );
}

function Container126() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container127() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[11px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">세부 설명</p>
      </div>
    </div>
  );
}

function Container125() {
  return (
    <div className="h-[20px] mb-[-13px] relative shrink-0 w-[313px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[3px] items-center relative size-full">
        <Container126 />
        <Container127 />
      </div>
    </div>
  );
}

function Container129() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-8px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[33px] justify-center leading-[0] relative shrink-0 text-[#444] text-[10px] w-full">
        <p className="leading-[33.6px] whitespace-pre-wrap">*참고</p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="h-[26px] relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex items-start leading-[0] pl-[9px] relative size-full text-[10px]">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#444] whitespace-nowrap">
          <p className="leading-[31.2px]">요소 및 설명</p>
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
    <div className="h-[32px] relative shrink-0 w-full" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Item />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col h-[33px] items-start mb-[-8px] pt-[0.8px] relative shrink-0 w-[104px]" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <List />
    </div>
  );
}

function Container128() {
  return (
    <div className="h-[58px] mb-[-13px] relative shrink-0 w-[113px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Container129 />
        <HorizontalBorder />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[90px] items-start left-[1433px] pb-[57.4px] pl-[14.5px] pr-[38.4px] pt-[11.5px] rounded-[15px] top-[864px] w-[130px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[15px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container125 />
      <Container128 />
    </div>
  );
}

export default function Danuri() {
  return (
    <div className="bg-white relative size-full" data-name="DANURI 상세 기획서">
      <Tq />
      <div className="absolute h-[31px] left-[1359px] top-[842px] w-[4px]">
        <div className="absolute inset-[0_-29.56%_-14.06%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.68238 35.3591">
            <path d="M1.5 0V31L5.5 25.876" id="Vector 7" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[31px] left-[1359px] top-[916px] w-[4px]">
        <div className="absolute inset-[0_-29.56%_-14.06%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.68238 35.3591">
            <path d="M1.5 0V31L5.5 25.876" id="Vector 7" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[31px] left-[1359px] top-[993px] w-[4px]">
        <div className="absolute inset-[0_-29.56%_-14.06%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.68238 35.3591">
            <path d="M1.5 0V31L5.5 25.876" id="Vector 7" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <Container62 />
      <Header />
      <div className="-translate-y-full absolute flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[34px] justify-end leading-[0] left-[991px] text-[#555] text-[12px] top-[702px] tracking-[0.75px] w-[491px]">
        <p className="leading-[40.5px] whitespace-pre-wrap">프로세스의 간단한 설명</p>
      </div>
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
      <BackgroundBorderShadow3 />
      <OverlayBorder />
      <OverlayBorder1 />
      <OverlayBorderShadowOverlayBlur />
      <div className="absolute h-0 left-[1401px] top-[905px] w-[55px]">
        <div className="absolute inset-[-1.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 55 3">
            <path d="M0 1.5H55" id="Vector 10" stroke="var(--stroke-0, #E3E2E2)" strokeDasharray="6 6" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <BackgroundBorderShadow4 />
    </div>
  );
}