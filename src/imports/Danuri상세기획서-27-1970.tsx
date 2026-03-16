import svgPaths from "./svg-khvk77ia7u";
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

function Paragraph26() {
  return (
    <div className="absolute h-[11.84px] left-0 top-0 w-[130.235px]" data-name="Paragraph">
      <p className="absolute font-['Monaco:Regular',sans-serif] leading-[14.25px] left-0 not-italic text-[#60a5fa] text-[9.5px] top-[1.11px] tracking-[2px] uppercase">DANURI</p>
    </div>
  );
}

function Paragraph27() {
  return (
    <div className="absolute content-stretch flex h-[25.922px] items-start left-0 top-[18.49px] w-[130.235px]" data-name="Paragraph">
      <p className="font-['Pretendard_Variable:ExtraBold',sans-serif] font-extrabold leading-[31.2px] relative shrink-0 text-[26px] text-white tracking-[-0.8px]">프로세스 정의서</p>
    </div>
  );
}

function Paragraph28() {
  return (
    <div className="absolute h-[17.449px] left-0 top-[48.56px] w-[130.235px]" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#7ea8d8] text-[14px] top-[-0.34px]">시스템 프로세스 관리</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[66.013px] relative shrink-0 w-[130.235px]" data-name="Container">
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
    <div className="relative shrink-0 size-[14.956px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9563 14.9562">
        <g clipPath="url(#clip0_27_1978)" id="Icon">
          <path d={svgPaths.p6a0d460} id="Vector" stroke="var(--stroke-0, #60A5FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24635" />
        </g>
        <defs>
          <clipPath id="clip0_27_1978">
            <rect fill="white" height="14.9562" width="14.9563" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-[rgba(96,165,250,0.12)] relative shrink-0 size-[36.56px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(96,165,250,0.3)] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[102.573px] relative rounded-[14px] shrink-0 w-[632.213px]" data-name="Container" style={{ backgroundImage: "linear-gradient(176.62deg, rgb(15, 36, 68) 8.4861%, rgb(26, 58, 107) 91.514%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pl-[21.603px] pr-[21.604px] relative size-full">
        <Container20 />
        <Container21 />
      </div>
    </div>
  );
}

function Container24() {
  return <div className="bg-[#226bef] h-[21.603px] rounded-[3px] shrink-0 w-[2.908px]" data-name="Container" />;
}

function Text2() {
  return (
    <div className="h-[27.42px] relative shrink-0 w-[132.347px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#1f2937] text-[22px] top-[-0.23px] tracking-[-0.3px]">프로세스 구조 개요</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[8.309px] h-[27.42px] items-center relative shrink-0 w-full" data-name="Container">
      <Container24 />
      <Text2 />
    </div>
  );
}

function Paragraph29() {
  return (
    <div className="h-[24.927px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#4b5563] text-[16px] top-[-1.57px]">DANURI 관리자 시스템은 사용자 페이지와 관리자 페이지 2가지로 크게 구분되며</p>
    </div>
  );
}

function Paragraph30() {
  return (
    <div className="h-[24.927px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#4b5563] text-[16px] top-[-1.57px]">그 안에서 4개의 권한 체계를 바탕으로 상호 작용한다.</p>
    </div>
  );
}

function Paragraph31() {
  return (
    <div className="h-[24.927px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#4b5563] text-[16px] top-[-1.57px]">데이터의 등록부터 처리 완료까지의 과정을 화면이나 데이터가 아닌</p>
    </div>
  );
}

function Paragraph32() {
  return (
    <div className="h-[24.927px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#4b5563] text-[16px] top-[-1.57px]">업무의 개념적 흐름을 바탕으로 정의한다.</p>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col h-[99.708px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph29 />
      <Paragraph30 />
      <Paragraph31 />
      <Paragraph32 />
    </div>
  );
}

function Paragraph33() {
  return (
    <div className="h-[15.579px] relative shrink-0 w-[598.976px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[18.75px] left-0 text-[#1d4ed8] text-[12.5px] top-[-0.89px]">작성 규칙</p>
      </div>
    </div>
  );
}

function Paragraph34() {
  return (
    <div className="h-[17.449px] relative shrink-0 w-[598.976px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#374151] text-[14px] top-[-0.34px]">버전 관리는 각 프로세스 별로 진행되며 프로세스 개요란에 작성</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-[#f0f5ff] h-[53.801px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#226bef] border-l-4 border-solid inset-0 pointer-events-none rounded-br-[8px] rounded-tr-[8px]" />
      <div className="content-stretch flex flex-col gap-[2.493px] items-start pl-[18.28px] pt-[9.14px] relative size-full">
        <Paragraph33 />
        <Paragraph34 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[204.194px] relative shrink-0 w-[632.213px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[11.633px] items-start relative size-full">
        <Container23 />
        <Container25 />
        <Container26 />
      </div>
    </div>
  );
}

function Paragraph35() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[607.839px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[15.75px] left-0 text-[#9ca3af] text-[10.5px] top-[-0.89px] tracking-[1px] uppercase">제목 작성 가이드</p>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="h-[358.387px] relative shrink-0 w-[607.839px]" data-name="Image (제목 작성가이드)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Container28() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[607.839px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Image />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[632.213px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6.647px] items-start overflow-clip pb-[8.863px] pl-[13.849px] pr-[0.667px] pt-[10.525px] relative rounded-[inherit] size-full">
        <Paragraph35 />
        <Container28 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Paragraph36() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[607.839px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[15.75px] left-0 text-[#9ca3af] text-[10.5px] top-[-0.89px] tracking-[1px] uppercase">프로세스 요소 설명</p>
      </div>
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[358.387px] relative shrink-0 w-[607.839px]" data-name="Image (프로세스 요소 설명)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage1} />
    </div>
  );
}

function Container30() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[607.839px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Image1 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[632.213px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6.647px] items-start overflow-clip pb-[8.863px] pl-[13.849px] pr-[0.667px] pt-[10.525px] relative rounded-[inherit] size-full">
        <Paragraph36 />
        <Container30 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute bg-white h-[1203.146px] left-0 top-0 w-[684.282px]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[18.28px] items-start overflow-clip pb-[23.257px] pl-[33.236px] pr-[0.667px] pt-[23.265px] relative rounded-[inherit] size-full">
        <Container19 />
        <Container22 />
        <Container27 />
        <Container29 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r-[0.667px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container33() {
  return <div className="bg-[#226bef] h-[21.603px] rounded-[3px] shrink-0 w-[2.908px]" data-name="Container" />;
}

function Text3() {
  return (
    <div className="h-[27.42px] relative shrink-0 w-[81.723px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#1f2937] text-[22px] top-[-0.23px] tracking-[-0.3px]">사용자 권한</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[27.42px] relative shrink-0 w-[1211.005px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8.309px] items-center relative size-full">
        <Container33 />
        <Text3 />
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="bg-[#ede9fe] h-[49px] relative rounded-[6px] w-[21px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[14.25px] left-[-4.02px] text-[#7c3aed] text-[9.5px] top-[-2.15px] tracking-[0.8px]">System</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[51.516px] relative shrink-0 w-[31.574px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-180">
            <Text4 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[18.695px] relative shrink-0 w-[67.511px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[22.5px] left-0 text-[#7c3aed] text-[15px] top-[-1.34px]">시스템 관리자</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-[#ede9fe] h-[26.589px] relative rounded-[8px] shrink-0 w-[91.884px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(124,58,237,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Text5 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[9.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#d1d5db] text-[12px] top-[-1.01px]">—</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[212.659px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#374151] text-[15px] top-[-0.68px]">이 프로그램을 수정 및 편집하는 별도의 권한</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[1028.83px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.647px] items-start relative size-full">
        <Text6 />
        <Text7 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="bg-white flex-[1_0_0] h-[51.516px] min-h-px min-w-px relative rounded-br-[12px] rounded-tr-[12px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[1.333px] border-[rgba(124,58,237,0.13)] border-solid inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16.618px] items-center pl-[21.049px] pr-[1.333px] py-[1.333px] relative size-full">
          <Container38 />
          <Container39 />
        </div>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[51.516px] relative shrink-0 w-[1211.005px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container36 />
        <Container37 />
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="bg-[#dbeafe] h-[43px] relative rounded-[6px] w-[21px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[14.25px] left-[-4.02px] text-[#1d4ed8] text-[9.5px] top-[-2.15px] tracking-[0.8px]">Admin</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[66.472px] relative shrink-0 w-[31.574px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-180">
            <Text8 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[18.695px] relative shrink-0 w-[56.744px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[22.5px] left-0 text-[#1d4ed8] text-[15px] top-[-1.34px]">총괄 관리자</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="bg-[#dbeafe] h-[26.589px] relative rounded-[8px] shrink-0 w-[83.09px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(29,78,216,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Text9 />
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[9.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#d1d5db] text-[12px] top-[-1.01px]">—</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[191.116px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#374151] text-[15px] top-[-0.68px]">각종 모니터링 및 기관 관리자 권한 처리</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
      <Text10 />
      <Text11 />
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[9.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#d1d5db] text-[12px] top-[-1.01px]">—</p>
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[134.13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#374151] text-[15px] top-[-0.68px]">하위 모든 Admin 권한 포함</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
      <Text12 />
      <Text13 />
    </div>
  );
}

function Container44() {
  return (
    <div className="flex-[1_0_0] h-[43.207px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container45 />
        <Container46 />
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="bg-white flex-[1_0_0] h-[66.472px] min-h-px min-w-px relative rounded-br-[12px] rounded-tr-[12px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[1.333px] border-[rgba(29,78,216,0.13)] border-solid inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16.618px] items-center px-[21.049px] py-[1.333px] relative size-full">
          <Container43 />
          <Container44 />
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[66.472px] relative shrink-0 w-[1211.005px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container41 />
        <Container42 />
      </div>
    </div>
  );
}

function Container48() {
  return <div className="h-[66.472px] shrink-0 w-[31.574px]" data-name="Container" />;
}

function Text14() {
  return (
    <div className="h-[18.695px] relative shrink-0 w-[56.744px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[22.5px] left-0 text-[#1d4ed8] text-[15px] top-[-1.34px]">업무 담당자</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="bg-[#dbeafe] h-[26.589px] relative rounded-[8px] shrink-0 w-[83.09px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(29,78,216,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Text14 />
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[9.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#d1d5db] text-[12px] top-[-1.01px]">—</p>
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[134.199px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#374151] text-[15px] top-[-0.68px]">데이터 등록, 가공 업무 수행</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
      <Text15 />
      <Text16 />
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[9.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#d1d5db] text-[12px] top-[-1.01px]">—</p>
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[110.718px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#374151] text-[15px] top-[-0.68px]">담당 프로젝트 SR 관리</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
      <Text17 />
      <Text18 />
    </div>
  );
}

function Container51() {
  return (
    <div className="flex-[1_0_0] h-[43.207px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container52 />
        <Container53 />
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="bg-white flex-[1_0_0] h-[66.472px] min-h-px min-w-px relative rounded-br-[12px] rounded-tr-[12px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[1.333px] border-[rgba(29,78,216,0.13)] border-solid inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16.618px] items-center px-[21.049px] py-[1.333px] relative size-full">
          <Container50 />
          <Container51 />
        </div>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[66.472px] relative shrink-0 w-[1211.005px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container48 />
        <Container49 />
      </div>
    </div>
  );
}

function Text19() {
  return (
    <div className="bg-[#dcfce7] h-[34px] relative rounded-[6px] w-[21px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[14.25px] left-[-4.02px] text-[#16a34a] text-[9.5px] top-[-2.15px] tracking-[0.8px]">User</p>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="h-[66.472px] relative shrink-0 w-[31.574px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-180">
            <Text19 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[18.695px] relative shrink-0 w-[32.319px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[22.5px] left-0 text-[#16a34a] text-[15px] top-[-1.34px]">사용자</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="bg-[#dcfce7] h-[26.589px] relative rounded-[8px] shrink-0 w-[83.09px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(22,163,74,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Text20 />
      </div>
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[9.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#d1d5db] text-[12px] top-[-1.01px]">—</p>
      </div>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[95.562px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#374151] text-[15px] top-[-0.68px]">데이터 검색 및 활용</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
      <Text21 />
      <Text22 />
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[9.547px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#d1d5db] text-[12px] top-[-1.01px]">—</p>
      </div>
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[103.075px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#374151] text-[15px] top-[-0.68px]">SR 요청 생성 및 추적</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex gap-[6.647px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
      <Text23 />
      <Text24 />
    </div>
  );
}

function Container58() {
  return (
    <div className="flex-[1_0_0] h-[43.207px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container59 />
        <Container60 />
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="bg-white flex-[1_0_0] h-[66.472px] min-h-px min-w-px relative rounded-br-[12px] rounded-tr-[12px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[1.333px] border-[rgba(22,163,74,0.13)] border-solid inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16.618px] items-center px-[21.049px] py-[1.333px] relative size-full">
          <Container57 />
          <Container58 />
        </div>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="h-[66.472px] relative shrink-0 w-[1211.005px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container55 />
        <Container56 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[275.859px] relative shrink-0 w-[1211.005px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8.309px] items-start relative size-full">
        <Container35 />
        <Container40 />
        <Container47 />
        <Container54 />
      </div>
    </div>
  );
}

function Text25() {
  return (
    <div className="h-[22.434px] relative shrink-0 w-[20.539px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[27px] left-0 text-[#0a0a0a] text-[18px] top-[-1.34px]">⚠️</p>
      </div>
    </div>
  );
}

function Paragraph37() {
  return (
    <div className="h-[18.695px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[22.5px] left-0 text-[#92400e] text-[15px] top-[-1.34px]">수행 주체를 작성할 때는 가장 낮은 권한을 기준으로 한다.</p>
    </div>
  );
}

function Paragraph38() {
  return (
    <div className="h-[14.956px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[18px] left-0 text-[#b45309] text-[12px] top-[-0.34px]">(상위 권한은 하위 권한을 모두 수용한다는 조건)</p>
    </div>
  );
}

function Container62() {
  return (
    <div className="h-[35.313px] relative shrink-0 w-[274.301px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[1.662px] items-start relative size-full">
        <Paragraph37 />
        <Paragraph38 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="bg-[#fffbeb] h-[59.686px] relative rounded-[12px] shrink-0 w-[1211.005px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#fcd34d] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.633px] items-center pl-[17.172px] pr-[0.667px] py-[0.667px] relative size-full">
        <Text25 />
        <Container62 />
      </div>
    </div>
  );
}

function Container65() {
  return <div className="bg-[#226bef] h-[19.111px] rounded-[3px] shrink-0 w-[2.908px]" data-name="Container" />;
}

function Text26() {
  return (
    <div className="h-[23.681px] relative shrink-0 w-[127.353px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[28.5px] left-0 text-[#1f2937] text-[19px] top-[-0.78px] tracking-[-0.3px]">프로세스 정의서 예시</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="h-[23.681px] relative shrink-0 w-[1211.005px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8.309px] items-center relative size-full">
        <Container65 />
        <Text26 />
      </div>
    </div>
  );
}

function Text27() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[64.109px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[15.75px] left-0 text-[#111] text-[10.5px] top-[-0.89px]">Menu Structure</p>
      </div>
    </div>
  );
}

function Container68() {
  return <div className="bg-[#d9d9d9] h-[9.971px] shrink-0 w-[0.831px]" data-name="Container" />;
}

function Text28() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[39.719px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[15.75px] left-0 text-[#5e5e5e] text-[10.5px] top-[-0.89px]">프로세스 명</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="bg-white h-[26.935px] relative shrink-0 w-[1208.789px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.667px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8.309px] items-center pb-[0.667px] pl-[13.294px] relative size-full">
        <Text27 />
        <Container68 />
        <Text28 />
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="bg-[#fafafa] h-[28.805px] relative shrink-0 w-[1208.789px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b-[0.667px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[13.5px] left-[13.29px] text-[#888] text-[9px] top-[6.69px] tracking-[0.3px]">프로세스의 간단한 설명</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="h-[24.096px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#111] border-b-2 border-solid inset-0 pointer-events-none" />
      <p className="absolute font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[12px] left-0 text-[#0a0a0a] text-[8px] top-[3.65px] tracking-[1.2px] uppercase">프로세스 개요</p>
    </div>
  );
}

function Paragraph39() {
  return (
    <div className="content-stretch flex h-[9.348px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] min-h-px min-w-px relative text-[#9ca3af] text-[7.5px] whitespace-pre-wrap">수행주체</p>
    </div>
  );
}

function Paragraph40() {
  return (
    <div className="content-stretch flex h-[12.464px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[15px] min-h-px min-w-px relative text-[#111] text-[10px] whitespace-pre-wrap">업무 담당자</p>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex flex-col gap-[2.493px] h-[24.304px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph39 />
      <Paragraph40 />
    </div>
  );
}

function Paragraph41() {
  return (
    <div className="content-stretch flex h-[9.348px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] min-h-px min-w-px relative text-[#6b7280] text-[7.5px] whitespace-pre-wrap">Version</p>
    </div>
  );
}

function Paragraph42() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Monaco:Regular',sans-serif] leading-[11.25px] left-0 not-italic text-[#9ca3af] text-[7.5px] top-[0.55px]">v1.0 - 2025.01.10</p>
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex flex-col gap-[1.662px] h-[20.357px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph41 />
      <Paragraph42 />
    </div>
  );
}

function Paragraph43() {
  return (
    <div className="content-stretch flex h-[9.348px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] min-h-px min-w-px relative text-[#6b7280] text-[7.5px] whitespace-pre-wrap">관련 화면</p>
    </div>
  );
}

function Paragraph44() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] leading-[11.25px] left-0 text-[#9ca3af] text-[7.5px] top-[0.55px]" style={{ fontVariationSettings: "'wght' 400" }}>
        SR 요청 목록 화면
      </p>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col gap-[1.662px] h-[20.357px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph43 />
      <Paragraph44 />
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute bg-[rgba(249,250,251,0.5)] content-stretch flex flex-col gap-[8.309px] h-[132.875px] items-start left-0 pb-[0.667px] pt-[9.971px] px-[10.802px] top-0 w-[122.42px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e8e8e8] border-b-[0.667px] border-solid inset-0 pointer-events-none" />
      <Container73 />
      <Container74 />
      <Container75 />
      <Container76 />
    </div>
  );
}

function Paragraph45() {
  return (
    <div className="h-[9.971px] relative shrink-0 w-[100.816px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[12px] min-h-px min-w-px relative text-[#374151] text-[8px] whitespace-pre-wrap">범례</p>
      </div>
    </div>
  );
}

function Container81() {
  return <div className="bg-[rgba(255,255,255,0.7)] h-[1.662px] rounded-[1px] shrink-0 w-[8.309px]" data-name="Container" />;
}

function Container80() {
  return (
    <div className="bg-[#226bef] h-[12.464px] relative rounded-[4px] shrink-0 w-[23.265px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-solid border-white inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Container81 />
      </div>
    </div>
  );
}

function Text29() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-[11.468px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] relative shrink-0 text-[#4b5563] text-[7.5px]">시작</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="absolute content-stretch flex gap-[6.647px] h-[12.464px] items-center left-0 top-0 w-[100.816px]" data-name="Container">
      <Container80 />
      <Text29 />
    </div>
  );
}

function Container84() {
  return <div className="bg-[rgba(255,255,255,0.7)] h-[1.662px] rounded-[1px] shrink-0 w-[8.309px]" data-name="Container" />;
}

function Container83() {
  return (
    <div className="bg-black h-[12.463px] relative rounded-[4px] shrink-0 w-[23.265px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-solid border-white inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Container84 />
      </div>
    </div>
  );
}

function Text30() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-[5.738px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] relative shrink-0 text-[#4b5563] text-[7.5px]">끝</p>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="absolute content-stretch flex gap-[6.647px] h-[12.463px] items-center left-0 top-[17.45px] w-[100.816px]" data-name="Container">
      <Container83 />
      <Text30 />
    </div>
  );
}

function Container87() {
  return <div className="bg-[#555] h-[1.662px] rounded-[1px] shrink-0 w-[8.309px]" data-name="Container" />;
}

function Container86() {
  return (
    <div className="bg-white h-[12.464px] relative rounded-[4px] shrink-0 w-[23.265px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#555] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Container87 />
      </div>
    </div>
  );
}

function Text31() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-[34.63px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] relative shrink-0 text-[#4b5563] text-[7.5px]">화면 (프론트)</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="absolute content-stretch flex gap-[6.647px] h-[12.464px] items-center left-0 top-[34.9px] w-[100.816px]" data-name="Container">
      <Container86 />
      <Text31 />
    </div>
  );
}

function Container90() {
  return <div className="bg-[#555] h-[1.662px] rounded-[1px] shrink-0 w-[8.309px]" data-name="Container" />;
}

function Container89() {
  return (
    <div className="bg-[#f0f0f0] h-[12.464px] relative rounded-[4px] shrink-0 w-[23.265px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#555] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Container90 />
      </div>
    </div>
  );
}

function Text32() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-[17.207px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] relative shrink-0 text-[#4b5563] text-[7.5px]">백엔드</p>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="absolute content-stretch flex gap-[6.647px] h-[12.464px] items-center left-0 top-[52.35px] w-[100.816px]" data-name="Container">
      <Container89 />
      <Text32 />
    </div>
  );
}

function Container93() {
  return <div className="bg-[#555] h-[1.662px] rounded-[1px] shrink-0 w-[8.309px]" data-name="Container" />;
}

function Container92() {
  return (
    <div className="bg-white h-[12.464px] relative rounded-[4px] shrink-0 w-[23.265px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#555] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Container93 />
      </div>
    </div>
  );
}

function Text33() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-[24.685px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] relative shrink-0 text-[#4b5563] text-[7.5px]">화면 분기</p>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="absolute content-stretch flex gap-[6.647px] h-[12.464px] items-center left-0 top-[69.8px] w-[100.816px]" data-name="Container">
      <Container92 />
      <Text33 />
    </div>
  );
}

function Container96() {
  return <div className="bg-[#555] h-[1.662px] rounded-[1px] shrink-0 w-[8.309px]" data-name="Container" />;
}

function Container95() {
  return (
    <div className="bg-[#f9f9f9] h-[12.464px] relative rounded-[4px] shrink-0 w-[23.265px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#555] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Container96 />
      </div>
    </div>
  );
}

function Text34() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-[36.144px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] relative shrink-0 text-[#4b5563] text-[7.5px]">프로그램 분기</p>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="absolute content-stretch flex gap-[6.647px] h-[12.464px] items-center left-0 top-[87.24px] w-[100.816px]" data-name="Container">
      <Container95 />
      <Text34 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[6.647px] relative shrink-0 w-[21.603px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.6034 6.64722">
        <g clipPath="url(#clip0_27_1981)" id="Icon">
          <path d="M-2.38419e-07 3.32361H16.618" id="Vector" stroke="var(--stroke-0, #374151)" strokeWidth="1.24635" />
          <path d={svgPaths.p3f092772} fill="var(--fill-0, #374151)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_27_1981">
            <rect fill="white" height="6.64722" width="21.6034" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container98() {
  return (
    <div className="h-[6.647px] relative shrink-0 w-[23.265px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Text35() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-[24.685px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] relative shrink-0 text-[#6b7280] text-[7.5px]">액션 흐름</p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="absolute content-stretch flex gap-[6.647px] h-[9.348px] items-center left-0 top-[106.36px] w-[100.816px]" data-name="Container">
      <Container98 />
      <Text35 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[6.647px] relative shrink-0 w-[21.603px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.6034 6.64722">
        <g clipPath="url(#clip0_27_1974)" id="Icon">
          <path d="M-2.38419e-07 3.32361H16.618" id="Vector" stroke="var(--stroke-0, #9CA3AF)" strokeDasharray="2.49 1.66" strokeWidth="1.24635" />
          <path d={svgPaths.p3f092772} fill="var(--fill-0, #9CA3AF)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_27_1974">
            <rect fill="white" height="6.64722" width="21.6034" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container100() {
  return (
    <div className="h-[6.647px] relative shrink-0 w-[23.265px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Text36() {
  return (
    <div className="h-[9.348px] relative shrink-0 w-[30.414px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[11.25px] relative shrink-0 text-[#6b7280] text-[7.5px]">데이터 흐름</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="absolute content-stretch flex gap-[6.647px] h-[9.348px] items-center left-0 top-[120.69px] w-[100.816px]" data-name="Container">
      <Container100 />
      <Text36 />
    </div>
  );
}

function Container78() {
  return (
    <div className="h-[130.036px] relative shrink-0 w-[100.816px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container79 />
        <Container82 />
        <Container85 />
        <Container88 />
        <Container91 />
        <Container94 />
        <Container97 />
        <Container99 />
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[6.647px] h-[529.285px] items-start left-0 pl-[10.802px] pt-[8.309px] top-[132.88px] w-[122.42px]" data-name="Container">
      <Paragraph45 />
      <Container78 />
    </div>
  );
}

function Container71() {
  return (
    <div className="h-[662px] relative shrink-0 w-[189px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e8e8e8] border-r-[0.667px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container72 />
        <Container77 />
      </div>
    </div>
  );
}

function Container102() {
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
        <Container102 />
      </div>
    </div>
  );
}

function Container103() {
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

function Container104() {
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
        <Container104 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-black col-1 content-stretch flex flex-col h-[56px] items-center justify-center min-w-[100px] ml-0 mt-[150px] pb-[40.4px] pt-[20.4px] px-[11.5px] relative rounded-[75px] row-1 w-[100px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin />
      <Container103 />
      <Margin1 />
    </div>
  );
}

function Container105() {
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
        <Container105 />
      </div>
    </div>
  );
}

function Container106() {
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

function Container107() {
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
        <Container107 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white col-1 content-stretch flex flex-col h-[56px] items-center justify-center min-w-[100px] ml-0 mt-[75px] pb-[40.4px] pt-[20.4px] px-[11.5px] relative rounded-[75px] row-1 w-[100px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Margin2 />
      <Container106 />
      <Margin3 />
    </div>
  );
}

function Container108() {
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

function Container109() {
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
        <Container109 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="bg-white col-1 content-stretch flex flex-col h-[56px] items-center justify-center min-w-[100px] ml-0 mt-[225px] pb-[40.4px] pt-[20.4px] px-[11.5px] relative rounded-[75px] row-1 w-[100px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container108 />
      <Margin4 />
    </div>
  );
}

function Container110() {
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
        <Container110 />
      </div>
    </div>
  );
}

function Container111() {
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

function Container112() {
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
        <Container112 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="bg-[#226bef] col-1 content-stretch flex flex-col h-[56px] items-center justify-center min-w-[100px] ml-0 mt-0 pb-[38.9px] pt-[18.9px] px-[10px] relative rounded-[75px] row-1 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] w-[100px]" data-name="Background+Border+Shadow">
      <Margin5 />
      <Container111 />
      <Margin6 />
    </div>
  );
}

function Container114() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-black whitespace-nowrap">
        <p className="leading-[27px]"></p>
      </div>
    </div>
  );
}

function Container115() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[11px] text-black whitespace-nowrap">
        <p className="leading-[40.5px]">세부 설명</p>
      </div>
    </div>
  );
}

function Container113() {
  return (
    <div className="h-[20px] mb-[-13px] relative shrink-0 w-[313px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[3px] items-center relative size-full">
        <Container114 />
        <Container115 />
      </div>
    </div>
  );
}

function Container117() {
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

function Container116() {
  return (
    <div className="h-[58px] mb-[-13px] relative shrink-0 w-[113px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Container117 />
        <HorizontalBorder />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="bg-white col-1 content-stretch flex flex-col h-[90px] items-start ml-[126px] mt-[63px] pb-[57.4px] pl-[14.5px] pr-[38.4px] pt-[11.5px] relative rounded-[15px] row-1 w-[130px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[15px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container113 />
      <Container116 />
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 h-[31px] ml-[52px] mt-[41px] relative row-1 w-[4px]">
        <div className="absolute inset-[0_-29.56%_-14.06%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.68238 35.3591">
            <path d="M1.5 0V31L5.5 25.876" id="Vector 7" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="col-1 h-[31px] ml-[52px] mt-[115px] relative row-1 w-[4px]">
        <div className="absolute inset-[0_-29.56%_-14.06%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.68238 35.3591">
            <path d="M1.5 0V31L5.5 25.876" id="Vector 7" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="col-1 h-[31px] ml-[52px] mt-[192px] relative row-1 w-[4px]">
        <div className="absolute inset-[0_-29.56%_-14.06%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.68238 35.3591">
            <path d="M1.5 0V31L5.5 25.876" id="Vector 7" stroke="var(--stroke-0, black)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
      <BackgroundBorderShadow3 />
      <div className="col-1 h-0 ml-[94px] mt-[104px] relative row-1 w-[55px]">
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

function Container101() {
  return (
    <div className="bg-[#fdfdfd] flex-[1_0_0] h-[580px] min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e8e8e8] border-r-[0.667px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[0.113px] pr-[0.667px] relative size-full">
          <Group />
        </div>
      </div>
    </div>
  );
}

function Container119() {
  return (
    <div className="absolute border-[#111] border-b-2 border-solid h-[24.927px] left-[10.8px] top-[9.97px] w-[117.988px]" data-name="Container">
      <p className="absolute font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[12px] left-0 text-[#0a0a0a] text-[8px] top-[3.65px] tracking-[1px] uppercase">1.1 SR 요청 관리</p>
    </div>
  );
}

function Paragraph46() {
  return (
    <div className="absolute content-stretch flex h-[9.348px] items-start left-[10.8px] top-[43.21px] w-[117.988px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Medium',sans-serif] font-medium leading-[11.25px] min-h-px min-w-px relative text-[#6b7280] text-[7.5px] whitespace-pre-wrap">목차</p>
    </div>
  );
}

function Text37() {
  return (
    <div className="h-[9.971px] relative shrink-0 w-[23.94px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[12px] left-0 not-italic text-[#226bef] text-[8px] top-[0.55px]">1.1.1.</p>
      </div>
    </div>
  );
}

function Text38() {
  return (
    <div className="h-[10.594px] relative shrink-0 w-[42.947px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[12.75px] relative shrink-0 text-[#111] text-[8.5px]">기본 요청 등록</p>
      </div>
    </div>
  );
}

function Container121() {
  return (
    <div className="bg-[rgba(34,107,239,0.08)] h-[17.241px] relative rounded-[4px] shrink-0 w-[117.988px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#226bef] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.986px] items-center pl-[7.478px] relative size-full">
        <Text37 />
        <Text38 />
      </div>
    </div>
  );
}

function Text39() {
  return (
    <div className="h-[9.971px] relative shrink-0 w-[23.94px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[12px] left-0 not-italic text-[#9ca3af] text-[8px] top-[0.55px]">1.1.2.</p>
      </div>
    </div>
  );
}

function Text40() {
  return (
    <div className="h-[10.594px] relative shrink-0 w-[49.439px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[12.75px] relative shrink-0 text-[#9ca3af] text-[8.5px]">서비스 요청 접수</p>
      </div>
    </div>
  );
}

function Container122() {
  return (
    <div className="h-[17.241px] relative rounded-[4px] shrink-0 w-[117.988px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.986px] items-center pl-[7.478px] relative size-full">
        <Text39 />
        <Text40 />
      </div>
    </div>
  );
}

function Text41() {
  return (
    <div className="h-[9.971px] relative shrink-0 w-[23.94px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[12px] left-0 not-italic text-[#9ca3af] text-[8px] top-[0.55px]">1.1.3.</p>
      </div>
    </div>
  );
}

function Text42() {
  return (
    <div className="h-[10.594px] relative shrink-0 w-[42.947px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[12.75px] relative shrink-0 text-[#9ca3af] text-[8.5px]">요청 유형 생성</p>
      </div>
    </div>
  );
}

function Container123() {
  return (
    <div className="h-[17.241px] relative rounded-[4px] shrink-0 w-[117.988px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.986px] items-center pl-[7.478px] relative size-full">
        <Text41 />
        <Text42 />
      </div>
    </div>
  );
}

function Text43() {
  return (
    <div className="h-[9.971px] relative shrink-0 w-[23.94px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[12px] left-0 not-italic text-[#9ca3af] text-[8px] top-[0.55px]">1.2.1.</p>
      </div>
    </div>
  );
}

function Text44() {
  return (
    <div className="h-[10.594px] relative shrink-0 w-[42.947px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[12.75px] relative shrink-0 text-[#9ca3af] text-[8.5px]">기본 요청 처리</p>
      </div>
    </div>
  );
}

function Container124() {
  return (
    <div className="h-[17.241px] relative rounded-[4px] shrink-0 w-[117.988px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.986px] items-center pl-[7.478px] relative size-full">
        <Text43 />
        <Text44 />
      </div>
    </div>
  );
}

function Text45() {
  return (
    <div className="h-[9.971px] relative shrink-0 w-[23.94px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[12px] left-0 not-italic text-[#9ca3af] text-[8px] top-[0.55px]">1.2.2.</p>
      </div>
    </div>
  );
}

function Text46() {
  return (
    <div className="h-[10.594px] relative shrink-0 w-[57.921px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[12.75px] relative shrink-0 text-[#9ca3af] text-[8.5px]">담당자 배정 및 이관</p>
      </div>
    </div>
  );
}

function Container125() {
  return (
    <div className="h-[17.241px] relative rounded-[4px] shrink-0 w-[117.988px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.986px] items-center pl-[7.478px] relative size-full">
        <Text45 />
        <Text46 />
      </div>
    </div>
  );
}

function Text47() {
  return (
    <div className="h-[9.971px] relative shrink-0 w-[23.94px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[12px] left-0 not-italic text-[#9ca3af] text-[8px] top-[0.55px]">1.2.3.</p>
      </div>
    </div>
  );
}

function Text48() {
  return (
    <div className="h-[10.594px] relative shrink-0 w-[49.439px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[12.75px] relative shrink-0 text-[#9ca3af] text-[8.5px]">변경 영향도 분석</p>
      </div>
    </div>
  );
}

function Container126() {
  return (
    <div className="h-[17.241px] relative rounded-[4px] shrink-0 w-[117.988px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.986px] items-center pl-[7.478px] relative size-full">
        <Text47 />
        <Text48 />
      </div>
    </div>
  );
}

function Text49() {
  return (
    <div className="h-[9.971px] relative shrink-0 w-[23.94px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[12px] left-0 not-italic text-[#9ca3af] text-[8px] top-[0.55px]">1.2.4.</p>
      </div>
    </div>
  );
}

function Text50() {
  return (
    <div className="h-[10.594px] relative shrink-0 w-[42.947px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[12.75px] relative shrink-0 text-[#9ca3af] text-[8.5px]">작업 승인 결재</p>
      </div>
    </div>
  );
}

function Container127() {
  return (
    <div className="h-[17.241px] relative rounded-[4px] shrink-0 w-[117.988px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.986px] items-center pl-[7.478px] relative size-full">
        <Text49 />
        <Text50 />
      </div>
    </div>
  );
}

function Text51() {
  return (
    <div className="h-[9.971px] relative shrink-0 w-[23.94px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[12px] left-0 not-italic text-[#9ca3af] text-[8px] top-[0.55px]">1.2.5.</p>
      </div>
    </div>
  );
}

function Text52() {
  return (
    <div className="h-[10.594px] relative shrink-0 w-[57.921px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[12.75px] relative shrink-0 text-[#9ca3af] text-[8.5px]">처리 내역 이력 관리</p>
      </div>
    </div>
  );
}

function Container128() {
  return (
    <div className="h-[17.241px] relative rounded-[4px] shrink-0 w-[117.988px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.986px] items-center pl-[7.478px] relative size-full">
        <Text51 />
        <Text52 />
      </div>
    </div>
  );
}

function Container120() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[0.831px] h-[143.746px] items-start left-[10.8px] top-[57.54px] w-[117.988px]" data-name="Container">
      <Container121 />
      <Container122 />
      <Container123 />
      <Container124 />
      <Container125 />
      <Container126 />
      <Container127 />
      <Container128 />
    </div>
  );
}

function Container129() {
  return <div className="absolute bg-[#e8e8e8] h-[0.831px] left-[10.8px] top-[209.59px] w-[117.988px]" data-name="Container" />;
}

function Paragraph47() {
  return (
    <div className="absolute content-stretch flex h-[9.348px] items-start left-[10.8px] top-[218.73px] w-[117.988px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Medium',sans-serif] font-medium leading-[11.25px] min-h-px min-w-px relative text-[#6b7280] text-[7.5px] whitespace-pre-wrap">관련 프로세스</p>
    </div>
  );
}

function Paragraph48() {
  return (
    <div className="absolute h-[9.971px] left-[10.8px] top-[232.24px] w-[117.988px]" data-name="Paragraph">
      <p className="absolute font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] leading-[12px] left-0 text-[#9ca3af] text-[7.5px] top-[1.11px]" style={{ fontVariationSettings: "'wght' 400" }}>
        1.2 요청 처리
      </p>
    </div>
  );
}

function Paragraph49() {
  return (
    <div className="absolute h-[9.971px] left-[10.8px] top-[242.21px] w-[117.988px]" data-name="Paragraph">
      <p className="absolute font-['Monaco:Regular','Noto_Sans_KR:Regular',sans-serif] leading-[12px] left-0 text-[#9ca3af] text-[7.5px] top-[1.11px]" style={{ fontVariationSettings: "'wght' 400" }}>
        1.3 상태 관리
      </p>
    </div>
  );
}

function Container118() {
  return (
    <div className="bg-[rgba(249,250,251,0.5)] h-[662.16px] relative shrink-0 w-[139.592px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container119 />
        <Paragraph46 />
        <Container120 />
        <Container129 />
        <Paragraph47 />
        <Paragraph48 />
        <Paragraph49 />
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[1208.789px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container71 />
        <Container101 />
        <Container118 />
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="bg-white h-[638px] relative rounded-[10px] shrink-0 w-[1211px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip pl-[1.108px] pr-[1.333px] py-[1.108px] relative rounded-[inherit] size-full">
        <Container67 />
        <Container69 />
        <Container70 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.333px] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.07)]" />
    </div>
  );
}

function Container63() {
  return (
    <div className="h-[672px] relative shrink-0 w-[1211px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.971px] items-start relative size-full">
        <Container64 />
        <Container66 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute bg-[#f5f6f8] content-stretch flex flex-col gap-[13.294px] h-[1203.146px] items-start left-[684.28px] overflow-clip pl-[29.912px] py-[23.265px] top-0 w-[1270.83px]" data-name="Container">
      <Container32 />
      <Container34 />
      <Container61 />
      <Container63 />
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute h-[1203.146px] left-0 overflow-clip top-[49.85px] w-[1955.112px]" data-name="Container">
      <Container18 />
      <Container31 />
    </div>
  );
}

function Text53() {
  return (
    <div className="absolute h-[27.42px] left-[29.91px] top-[10.94px] w-[134.329px]" data-name="Text">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#111827] text-[22px] top-[-0.23px]">Menu Structure</p>
    </div>
  );
}

function Container131() {
  return <div className="absolute bg-[#d9d9d9] h-[14.956px] left-[177.54px] top-[17.17px] w-[0.831px]" data-name="Container" />;
}

function Text54() {
  return (
    <div className="absolute h-[27.42px] left-[191.66px] top-[10.94px] w-[150.636px]" data-name="Text">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#5e5e5e] text-[22px] top-[-0.23px]">프로세스 정의서 개요</p>
    </div>
  );
}

function Container132() {
  return (
    <div className="absolute bg-[#1f2937] h-[28.251px] left-[1779.42px] rounded-[4px] top-[10.52px] w-[145.78px]" data-name="Container">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[19.5px] left-[13.29px] text-[13px] text-white top-[5.03px] tracking-[2px]">SYSTEM PROCESS</p>
    </div>
  );
}

function Container130() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-b-[0.667px] border-solid h-[49.854px] left-0 top-0 w-[1955.112px]" data-name="Container">
      <Text53 />
      <Container131 />
      <Text54 />
      <Container132 />
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-[#f5f6f8] h-[1253px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container17 />
      <Container130 />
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

function Container133() {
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
      <Container133 />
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

function Icon5() {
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
      <Icon5 />
      <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[18px] left-[49px] text-[12px] text-[rgba(255,255,255,0.75)] text-center top-[6px]">목차로</p>
    </div>
  );
}

function Icon6() {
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
      <Icon6 />
    </div>
  );
}

function Container136() {
  return <div className="bg-[#7c3aed] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button16() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container136 />
      </div>
    </div>
  );
}

function Container137() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button17() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container137 />
      </div>
    </div>
  );
}

function Container138() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button18() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container138 />
      </div>
    </div>
  );
}

function Container139() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button19() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container139 />
      </div>
    </div>
  );
}

function Container140() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button20() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container140 />
      </div>
    </div>
  );
}

function Container141() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button21() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container141 />
      </div>
    </div>
  );
}

function Container142() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button22() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container142 />
      </div>
    </div>
  );
}

function Container143() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button23() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container143 />
      </div>
    </div>
  );
}

function Container144() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button24() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container144 />
      </div>
    </div>
  );
}

function Container145() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button25() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container145 />
      </div>
    </div>
  );
}

function Container146() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button26() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container146 />
      </div>
    </div>
  );
}

function Container147() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button27() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container147 />
      </div>
    </div>
  );
}

function Container135() {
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

function Icon7() {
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
      <Icon7 />
    </div>
  );
}

function Container148() {
  return <div className="absolute bg-[rgba(255,255,255,0.1)] h-[24px] left-[1247.69px] top-[14px] w-px" data-name="Container" />;
}

function Text55() {
  return (
    <div className="h-[15px] relative shrink-0 w-[117.396px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[15px] left-0 text-[10px] text-[rgba(255,255,255,0.36)] top-[0.33px] tracking-[0.6px]">02 프로세스 정의서 1 / 12</p>
      </div>
    </div>
  );
}

function Text56() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[117.396px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[18px] left-0 text-[12px] text-[rgba(255,255,255,0.85)] top-0">프로세스 정의서 개요</p>
      </div>
    </div>
  );
}

function Container149() {
  return (
    <div className="absolute content-stretch flex flex-col gap-px h-[34px] items-start left-[1260.69px] top-[9px] w-[117.396px]" data-name="Container">
      <Text55 />
      <Text56 />
    </div>
  );
}

function Container150() {
  return (
    <div className="absolute h-[15px] left-[2134.01px] top-[18.5px] w-[63.323px]" data-name="Container">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[15px] left-0 text-[10px] text-[rgba(255,255,255,0.2)] top-[0.33px]">ESC · 목차 복귀</p>
    </div>
  );
}

function Container134() {
  return (
    <div className="absolute bg-[rgba(8,8,18,0.95)] h-[52px] left-0 top-[1253.33px] w-[2217.333px]" data-name="Container">
      <Button14 />
      <Button15 />
      <Container135 />
      <Button28 />
      <Container148 />
      <Container149 />
      <Container150 />
    </div>
  );
}

export default function Danuri() {
  return (
    <div className="bg-white relative size-full" data-name="DANURI 상세 기획서">
      <Tq />
      <Container134 />
    </div>
  );
}