import svgPaths from "./svg-ys9bvnmsfm";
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
      <p className="absolute font-['Monaco:Regular',sans-serif] leading-[14.25px] left-0 not-italic text-[#60a5fa] text-[9.5px] top-[1.11px] tracking-[2.2px] uppercase">DANURI</p>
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
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9562 14.9562">
        <g id="Icon">
          <path d={svgPaths.p1b99a300} id="Vector" stroke="var(--stroke-0, #60A5FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.24635" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-[rgba(96,165,250,0.12)] relative shrink-0 size-[35.729px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(96,165,250,0.3)] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.667px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[99.249px] relative rounded-[14px] shrink-0 w-[655.287px]" data-name="Container" style={{ backgroundImage: "linear-gradient(176.845deg, rgb(15, 36, 68) 8.4861%, rgb(26, 58, 107) 91.514%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[20.773px] relative size-full">
        <Container20 />
        <Container21 />
      </div>
    </div>
  );
}

function Container24() {
  return <div className="bg-[#226bef] h-[17.942px] rounded-[3px] shrink-0 w-[2.415px]" data-name="Container" />;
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
    <div className="content-stretch flex gap-[6.647px] h-[27.42px] items-center relative shrink-0 w-full" data-name="Container">
      <Container24 />
      <Text2 />
    </div>
  );
}

function Paragraph29() {
  return (
    <div className="h-[24.927px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#4b5563] text-[16.5px] top-[-1.12px]">DANURI 관리자 시스템은 사용자 페이지와 관리자 페이지 2가지로 크게 구분되며</p>
    </div>
  );
}

function Paragraph30() {
  return (
    <div className="h-[24.927px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#4b5563] text-[16.5px] top-[-1.12px]">그 안에서 4개의 권한 체계를 바탕으로 상호 작용한다.</p>
    </div>
  );
}

function Paragraph31() {
  return (
    <div className="h-[24.927px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#4b5563] text-[16.5px] top-[-1.12px]">데이터의 등록부터 처리 완료까지의 과정을 화면이나 데이터가 아닌</p>
    </div>
  );
}

function Paragraph32() {
  return (
    <div className="h-[24.927px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[30px] left-0 text-[#4b5563] text-[16.5px] top-[-1.12px]">업무의 개념적 흐름을 바탕으로 정의한다.</p>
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
    <div className="h-[15.579px] relative shrink-0 w-[623.713px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[18.75px] left-0 text-[#1d4ed8] text-[12.5px] top-[-0.89px]">작성 규칙</p>
      </div>
    </div>
  );
}

function Paragraph34() {
  return (
    <div className="h-[17.449px] relative shrink-0 w-[623.713px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[21px] left-0 text-[#374151] text-[14px] top-[-0.34px]">버전 관리는 각 프로세스 별로 진행되며 프로세스 개요란에 작성</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-[#f0f5ff] h-[52.139px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#226bef] border-l-4 border-solid inset-0 pointer-events-none rounded-br-[8px] rounded-tr-[8px]" />
      <div className="content-stretch flex flex-col gap-[2.493px] items-start pl-[17.449px] pt-[8.309px] relative size-full">
        <Paragraph33 />
        <Paragraph34 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[202.532px] relative shrink-0 w-[655.287px]" data-name="Container">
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
    <div className="h-[13.087px] relative shrink-0 w-[641.716px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[15.75px] left-0 text-[#9ca3af] text-[10.5px] top-[-0.89px] tracking-[1px] uppercase">제목 작성 가이드</p>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="h-[377.004px] relative shrink-0 w-[641.716px]" data-name="Image (제목 작성가이드)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Container28() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[641.716px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Image />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[655.287px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.816px] items-start overflow-clip pb-[8.032px] pl-[12.187px] pr-[0.667px] pt-[8.863px] relative rounded-[inherit] size-full">
        <Paragraph35 />
        <Container28 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Paragraph36() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[641.716px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[15.75px] left-0 text-[#9ca3af] text-[10.5px] top-[-0.89px] tracking-[1px] uppercase">프로세스 요소 설명</p>
      </div>
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[377.004px] relative shrink-0 w-[641.716px]" data-name="Image (프로세스 요소 설명)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage1} />
    </div>
  );
}

function Container30() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[641.716px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Image1 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="bg-[#f9fafb] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[655.287px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.816px] items-start overflow-clip pb-[8.032px] pl-[12.187px] pr-[0.667px] pt-[8.863px] relative rounded-[inherit] size-full">
        <Paragraph36 />
        <Container30 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute bg-white h-[1211.585px] left-0 top-0 w-[684.282px]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[15.181px] items-start overflow-clip pl-[27.61px] pr-[0.667px] py-[19.327px] relative rounded-[inherit] size-full">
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
  return <div className="bg-[#226bef] h-[17.942px] rounded-[3px] shrink-0 w-[2.415px]" data-name="Container" />;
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
    <div className="h-[27.42px] relative shrink-0 w-[1245.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.898px] items-center relative size-full">
        <Container33 />
        <Text3 />
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[32.016px] relative shrink-0 w-[11.84px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[14.25px] relative shrink-0 text-[#7c3aed] text-[9.5px] tracking-[0.8px]">System</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="bg-[#ede9fe] h-[49px] relative rounded-[6px] w-[21px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Text4 />
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[42.8px] relative shrink-0 w-[26.234px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.009px] relative size-full">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-180">
            <Container37 />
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

function Container39() {
  return (
    <div className="bg-[#ede9fe] h-[22.088px] relative rounded-[8px] shrink-0 w-[81.913px]" data-name="Container">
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

function Container40() {
  return (
    <div className="h-[21.603px] relative shrink-0 w-[1104.338px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5.522px] items-start relative size-full">
        <Text6 />
        <Text7 />
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-white flex-[1_0_0] h-[42.8px] min-h-px min-w-px relative rounded-br-[12px] rounded-tr-[12px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(124,58,237,0.13)] border-solid inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[13.805px] items-center pl-[18.038px] pr-[0.667px] py-[0.667px] relative size-full">
          <Container39 />
          <Container40 />
        </div>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[42.8px] relative shrink-0 w-[1245.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container36 />
        <Container38 />
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[27.316px] relative shrink-0 w-[11.84px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[14.25px] relative shrink-0 text-[#1d4ed8] text-[9.5px] tracking-[0.8px]">Admin</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="bg-[#dbeafe] h-[43px] relative rounded-[6px] w-[21px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Text8 />
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="h-[55.229px] relative shrink-0 w-[26.234px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.009px] relative size-full">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-180">
            <Container43 />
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

function Container45() {
  return (
    <div className="bg-[#dbeafe] h-[22.088px] relative rounded-[8px] shrink-0 w-[71.146px]" data-name="Container">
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

function Container47() {
  return (
    <div className="absolute content-stretch flex gap-[5.522px] h-[21.603px] items-start left-0 top-0 w-[1115.105px]" data-name="Container">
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

function Container48() {
  return (
    <div className="absolute content-stretch flex gap-[5.522px] h-[21.603px] items-start left-0 top-[21.6px] w-[1115.105px]" data-name="Container">
      <Text12 />
      <Text13 />
    </div>
  );
}

function Container46() {
  return (
    <div className="flex-[1_0_0] h-[43.207px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container47 />
        <Container48 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="bg-white flex-[1_0_0] h-[55.229px] min-h-px min-w-px relative rounded-br-[12px] rounded-tr-[12px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(29,78,216,0.13)] border-solid inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[13.805px] items-center pl-[18.038px] pr-[1.654px] py-[0.667px] relative size-full">
          <Container45 />
          <Container46 />
        </div>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[55.229px] relative shrink-0 w-[1245.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container42 />
        <Container44 />
      </div>
    </div>
  );
}

function Container50() {
  return <div className="h-[55.229px] shrink-0 w-[26.234px]" data-name="Container" />;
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

function Container52() {
  return (
    <div className="bg-[#dbeafe] h-[22.088px] relative rounded-[8px] shrink-0 w-[71.146px]" data-name="Container">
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

function Container54() {
  return (
    <div className="content-stretch flex gap-[5.522px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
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

function Container55() {
  return (
    <div className="content-stretch flex gap-[5.522px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
      <Text17 />
      <Text18 />
    </div>
  );
}

function Container53() {
  return (
    <div className="flex-[1_0_0] h-[43.207px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container54 />
        <Container55 />
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="bg-white flex-[1_0_0] h-[55.229px] min-h-px min-w-px relative rounded-br-[12px] rounded-tr-[12px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(29,78,216,0.13)] border-solid inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[13.805px] items-center pl-[18.038px] pr-[1.654px] py-[0.667px] relative size-full">
          <Container52 />
          <Container53 />
        </div>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[55.229px] relative shrink-0 w-[1245.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container50 />
        <Container51 />
      </div>
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[20.089px] relative shrink-0 w-[11.84px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[14.25px] relative shrink-0 text-[#16a34a] text-[9.5px] tracking-[0.8px]">User</p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="bg-[#dcfce7] h-[34px] relative rounded-[6px] w-[21px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Text19 />
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="h-[55.229px] relative shrink-0 w-[26.234px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[0.009px] relative size-full">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-180">
            <Container58 />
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

function Container60() {
  return (
    <div className="bg-[#dcfce7] h-[22.088px] relative rounded-[8px] shrink-0 w-[69.034px]" data-name="Container">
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

function Container62() {
  return (
    <div className="content-stretch flex gap-[5.522px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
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

function Container63() {
  return (
    <div className="content-stretch flex gap-[5.522px] h-[21.603px] items-start relative shrink-0 w-full" data-name="Container">
      <Text23 />
      <Text24 />
    </div>
  );
}

function Container61() {
  return (
    <div className="flex-[1_0_0] h-[43.207px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container62 />
        <Container63 />
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="bg-white flex-[1_0_0] h-[55.229px] min-h-px min-w-px relative rounded-br-[12px] rounded-tr-[12px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-[rgba(22,163,74,0.13)] border-solid inset-0 pointer-events-none rounded-br-[12px] rounded-tr-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[13.805px] items-center pl-[18.038px] pr-[1.654px] py-[0.667px] relative size-full">
          <Container60 />
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[55.229px] relative shrink-0 w-[1245.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container57 />
        <Container59 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[229.182px] relative shrink-0 w-[1245.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6.898px] items-start relative size-full">
        <Container35 />
        <Container41 />
        <Container49 />
        <Container56 />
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
    <div className="h-[18.695px] relative shrink-0 w-[274.302px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[22.5px] left-0 text-[#92400e] text-[15px] top-[-1.34px]">수행 주체를 작성할 때는 가장 낮은 권한을 기준으로 한다.</p>
      </div>
    </div>
  );
}

function Paragraph38() {
  return (
    <div className="h-[14.956px] relative shrink-0 w-[274.302px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[18px] left-0 text-[#b45309] text-[12px] top-[-0.34px]">(상위 권한은 하위 권한을 모두 수용한다는 조건)</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="h-[35.028px] relative shrink-0 w-[274.302px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[1.376px] items-start relative size-full">
        <Paragraph37 />
        <Paragraph38 />
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="bg-[#fffbeb] h-[49.586px] relative rounded-[12px] shrink-0 w-[1245.981px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#fcd34d] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[9.659px] items-center pl-[14.818px] pr-[0.667px] py-[0.667px] relative size-full">
        <Text25 />
        <Container65 />
      </div>
    </div>
  );
}

function Container68() {
  return <div className="bg-[#226bef] h-[15.874px] rounded-[3px] shrink-0 w-[2.415px]" data-name="Container" />;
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

function Container67() {
  return (
    <div className="h-[23.681px] relative shrink-0 w-[1245.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.898px] items-center relative size-full">
        <Container68 />
        <Text26 />
      </div>
    </div>
  );
}

function Text27() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-[79.377px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[19.5px] left-0 text-[#111] text-[13px] top-[0.11px]">Menu Structure</p>
      </div>
    </div>
  );
}

function Container71() {
  return <div className="bg-[#d9d9d9] h-[10.802px] shrink-0 w-[0.831px]" data-name="Container" />;
}

function Text28() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-[51.049px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[19.5px] left-0 text-[#226bef] text-[13px] top-[0.11px]">2.1 SR 등록</p>
      </div>
    </div>
  );
}

function Text29() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-[114.552px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[19.5px] left-0 text-[#9ca3af] text-[13px] top-[0.11px]">— 인시던트/요청(SR) 관리</p>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[8.309px] h-[31.574px] items-center left-[0.55px] pb-[0.667px] pl-[13.294px] top-[0.55px] w-[1220.024px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[0.667px] border-solid inset-0 pointer-events-none" />
      <Text27 />
      <Container71 />
      <Text28 />
      <Text29 />
    </div>
  );
}

function Paragraph39() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[259.042px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#9ca3af] text-[11px] tracking-[0.3px]">이 영역에 해당 프로세스의 목적과 처리 범위를 한 줄로 요약합니다</p>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute bg-[#fafafa] content-stretch flex h-[29.912px] items-center left-[0.55px] pb-[0.667px] pl-[13.294px] top-[32.13px] w-[1220.024px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b-[0.667px] border-solid inset-0 pointer-events-none" />
      <Paragraph39 />
    </div>
  );
}

function Paragraph40() {
  return (
    <div className="content-stretch flex h-[13.71px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[16.5px] min-h-px min-w-px relative text-[#0a0a0a] text-[11px] tracking-[1.2px] uppercase whitespace-pre-wrap">프로세스 개요</p>
    </div>
  );
}

function Container76() {
  return (
    <div className="h-[19.526px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#111] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[2px] relative size-full">
        <Paragraph40 />
      </div>
    </div>
  );
}

function Paragraph41() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[140.699px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] min-h-px min-w-px relative text-[#9ca3af] text-[10.5px] whitespace-pre-wrap">수행주체</p>
      </div>
    </div>
  );
}

function Paragraph42() {
  return (
    <div className="h-[29.912px] relative shrink-0 w-[140.699px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[18px] left-0 text-[#6b7280] text-[12px] top-[-2px] w-[140px] whitespace-pre-wrap">이 프로세스를 수행하는 역할 또는 직책</p>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="h-[45.492px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.493px] items-start relative size-full">
        <Paragraph41 />
        <Paragraph42 />
      </div>
    </div>
  );
}

function Paragraph43() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[140.699px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] min-h-px min-w-px relative text-[#6b7280] text-[10.5px] whitespace-pre-wrap">Version</p>
      </div>
    </div>
  );
}

function Paragraph44() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[140.699px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[15.75px] left-0 not-italic text-[#9ca3af] text-[10.5px] top-[0.55px]">v?.? - YYYY.MM.DD</p>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="h-[27.835px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[1.662px] items-start relative size-full">
        <Paragraph43 />
        <Paragraph44 />
      </div>
    </div>
  );
}

function Paragraph45() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[140.699px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] min-h-px min-w-px relative text-[#6b7280] text-[10.5px] whitespace-pre-wrap">관련 화면</p>
      </div>
    </div>
  );
}

function Paragraph46() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[140.699px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] relative shrink-0 text-[#9ca3af] text-[10.5px]">이 프로세스와 연관된 UI 화면명</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="h-[27.835px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[1.662px] items-start relative size-full">
        <Paragraph45 />
        <Paragraph46 />
      </div>
    </div>
  );
}

function Paragraph47() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[140.699px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] min-h-px min-w-px relative text-[#6b7280] text-[10.5px] whitespace-pre-wrap">프로세스 설명</p>
      </div>
    </div>
  );
}

function Paragraph48() {
  return (
    <div className="bg-[#f3f4f6] h-[52.624px] relative rounded-[5px] shrink-0 w-[140.699px]" data-name="Paragraph">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16px] left-[8.03px] text-[#9ca3af] text-[10px] top-[4.92px] w-[124px] whitespace-pre-wrap">이 프로세스가 수행하는 업무 목적과 주요 처리 흐름을 간략하게 기술합니다.</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="h-[69.034px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.324px] items-start relative size-full">
        <Paragraph47 />
        <Paragraph48 />
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="bg-[rgba(249,250,251,0.5)] h-[250.101px] relative shrink-0 w-[165.626px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e8e8e8] border-b-[0.667px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.14px] items-start pb-[0.667px] pl-[12.464px] pt-[11.633px] relative size-full">
        <Container76 />
        <Container77 />
        <Container78 />
        <Container79 />
        <Container80 />
      </div>
    </div>
  );
}

function Paragraph49() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[140.699px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[16.5px] min-h-px min-w-px relative text-[#374151] text-[11px] whitespace-pre-wrap">범례</p>
      </div>
    </div>
  );
}

function Text30() {
  return (
    <div className="absolute content-stretch flex h-[13.087px] items-start left-[33.24px] top-[0.52px] w-[16.055px]" data-name="Text">
      <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] relative shrink-0 text-[#4b5563] text-[10.5px]">시작</p>
    </div>
  );
}

function Container85() {
  return <div className="bg-[rgba(255,255,255,0.7)] h-[1.662px] rounded-[1px] shrink-0 w-[9.14px]" data-name="Container" />;
}

function Container84() {
  return (
    <div className="absolute bg-[#226bef] content-stretch flex h-[14.125px] items-center justify-center left-0 p-[0.667px] rounded-[5px] top-0 w-[26.589px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-solid border-white inset-0 pointer-events-none rounded-[5px]" />
      <Container85 />
    </div>
  );
}

function Container83() {
  return (
    <div className="h-[14.125px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text30 />
        <Container84 />
      </div>
    </div>
  );
}

function Text31() {
  return (
    <div className="absolute content-stretch flex h-[13.087px] items-start left-[33.24px] top-[0.52px] w-[8.032px]" data-name="Text">
      <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] relative shrink-0 text-[#4b5563] text-[10.5px]">끝</p>
    </div>
  );
}

function Container88() {
  return <div className="bg-[rgba(255,255,255,0.7)] h-[1.662px] rounded-[1px] shrink-0 w-[9.14px]" data-name="Container" />;
}

function Container87() {
  return (
    <div className="absolute bg-black content-stretch flex h-[14.125px] items-center justify-center left-0 p-[0.667px] rounded-[5px] top-0 w-[26.589px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.667px] border-solid border-white inset-0 pointer-events-none rounded-[5px]" />
      <Container88 />
    </div>
  );
}

function Container86() {
  return (
    <div className="h-[14.125px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text31 />
        <Container87 />
      </div>
    </div>
  );
}

function Text32() {
  return (
    <div className="absolute content-stretch flex h-[13.087px] items-start left-[33.24px] top-[0.52px] w-[48.478px]" data-name="Text">
      <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] relative shrink-0 text-[#4b5563] text-[10.5px]">화면 (프론트)</p>
    </div>
  );
}

function Container91() {
  return <div className="bg-[#555] h-[1.662px] rounded-[1px] shrink-0 w-[9.14px]" data-name="Container" />;
}

function Container90() {
  return (
    <div className="absolute bg-white content-stretch flex h-[14.125px] items-center justify-center left-0 p-[0.667px] rounded-[5px] top-0 w-[26.589px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#555] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <Container91 />
    </div>
  );
}

function Container89() {
  return (
    <div className="h-[14.125px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text32 />
        <Container90 />
      </div>
    </div>
  );
}

function Text33() {
  return (
    <div className="absolute content-stretch flex h-[13.087px] items-start left-[33.24px] top-[0.52px] w-[24.087px]" data-name="Text">
      <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] relative shrink-0 text-[#4b5563] text-[10.5px]">백엔드</p>
    </div>
  );
}

function Container94() {
  return <div className="bg-[#555] h-[1.662px] rounded-[1px] shrink-0 w-[9.14px]" data-name="Container" />;
}

function Container93() {
  return (
    <div className="absolute bg-[#f0f0f0] content-stretch flex h-[14.125px] items-center justify-center left-0 p-[0.667px] rounded-[5px] top-0 w-[26.589px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#555] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <Container94 />
    </div>
  );
}

function Container92() {
  return (
    <div className="h-[14.125px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text33 />
        <Container93 />
      </div>
    </div>
  );
}

function Text34() {
  return (
    <div className="absolute content-stretch flex h-[13.087px] items-start left-[33.24px] top-[0.52px] w-[34.552px]" data-name="Text">
      <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] relative shrink-0 text-[#4b5563] text-[10.5px]">화면 분기</p>
    </div>
  );
}

function Container97() {
  return <div className="bg-[#555] h-[1.662px] rounded-[1px] shrink-0 w-[9.14px]" data-name="Container" />;
}

function Container96() {
  return (
    <div className="absolute bg-white content-stretch flex h-[14.125px] items-center justify-center left-0 p-[0.667px] rounded-[5px] top-0 w-[26.589px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#555] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <Container97 />
    </div>
  );
}

function Container95() {
  return (
    <div className="h-[14.125px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text34 />
        <Container96 />
      </div>
    </div>
  );
}

function Text35() {
  return (
    <div className="absolute content-stretch flex h-[13.087px] items-start left-[33.24px] top-[0.52px] w-[50.607px]" data-name="Text">
      <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] relative shrink-0 text-[#4b5563] text-[10.5px]">프로그램 분기</p>
    </div>
  );
}

function Container100() {
  return <div className="bg-[#555] h-[1.662px] rounded-[1px] shrink-0 w-[9.14px]" data-name="Container" />;
}

function Container99() {
  return (
    <div className="absolute bg-[#f9f9f9] content-stretch flex h-[14.125px] items-center justify-center left-0 p-[0.667px] rounded-[5px] top-0 w-[26.589px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#555] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <Container100 />
    </div>
  );
}

function Container98() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text35 />
        <Container99 />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[7.478px] relative shrink-0 w-[24.927px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.9271 7.47811">
        <g clipPath="url(#clip0_30_1144)" id="Icon">
          <path d="M0.311651 3.73905H19.0069" id="Vector" stroke="var(--stroke-0, #374151)" strokeWidth="1.40214" />
          <path d={svgPaths.p23b08500} fill="var(--fill-0, #374151)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_30_1144">
            <rect fill="white" height="7.47811" width="24.9271" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container102() {
  return (
    <div className="h-[6.647px] relative shrink-0 w-[26.589px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Text36() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[34.552px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] relative shrink-0 text-[#6b7280] text-[10.5px]">액션 흐름</p>
      </div>
    </div>
  );
}

function Container101() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.647px] items-center relative size-full">
        <Container102 />
        <Text36 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[7.478px] relative shrink-0 w-[24.927px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.9271 7.47811">
        <g clipPath="url(#clip0_30_1135)" id="Icon">
          <path d="M0.311651 3.73905H19.0069" id="Vector" stroke="var(--stroke-0, #9CA3AF)" strokeDasharray="2.8 1.87" strokeWidth="1.40214" />
          <path d={svgPaths.p23b08500} fill="var(--fill-0, #9CA3AF)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_30_1135">
            <rect fill="white" height="7.47811" width="24.9271" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container104() {
  return (
    <div className="h-[6.647px] relative shrink-0 w-[26.589px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Text37() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[42.584px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[15.75px] relative shrink-0 text-[#6b7280] text-[10.5px]">데이터 흐름</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.647px] items-center relative size-full">
        <Container104 />
        <Text37 />
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="h-[145.823px] relative shrink-0 w-[140.699px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.985px] items-start relative size-full">
        <Container83 />
        <Container86 />
        <Container89 />
        <Container92 />
        <Container95 />
        <Container98 />
        <Container101 />
        <Container103 />
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[165.626px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7.478px] items-start overflow-clip pl-[12.464px] pt-[9.971px] relative rounded-[inherit] size-full">
        <Paragraph49 />
        <Container82 />
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="absolute h-[739.053px] left-0 top-0 w-[166.18px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip pr-[0.667px] relative rounded-[inherit] size-full">
        <Container75 />
        <Container81 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e8e8e8] border-r-[0.667px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Paragraph50() {
  return (
    <div className="content-stretch flex h-[13.71px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[16.5px] min-h-px min-w-px relative text-[#0a0a0a] text-[11px] tracking-[1px] uppercase whitespace-pre-wrap">2.1 SR 등록</p>
    </div>
  );
}

function Container106() {
  return (
    <div className="absolute content-stretch flex flex-col h-[20.357px] items-start left-[12.46px] pb-[2px] top-[11.63px] w-[149.562px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#111] border-b-2 border-solid inset-0 pointer-events-none" />
      <Paragraph50 />
    </div>
  );
}

function Paragraph51() {
  return (
    <div className="absolute content-stretch flex h-[13.087px] items-start left-[12.46px] top-[40.3px] w-[149.562px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Medium',sans-serif] font-medium leading-[15.75px] min-h-px min-w-px relative text-[#6b7280] text-[10.5px] whitespace-pre-wrap">목차</p>
    </div>
  );
}

function Text38() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[31.418px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[15.75px] left-0 not-italic text-[#226bef] text-[10.5px] top-[0.55px]">2.1.1.</p>
      </div>
    </div>
  );
}

function Text39() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[50.01px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#111] text-[11px]">SR 등록 요청</p>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="bg-[rgba(34,107,239,0.08)] h-[18.28px] relative rounded-[4px] shrink-0 w-[149.562px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#226bef] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.985px] items-center pl-[9.14px] relative size-full">
        <Text38 />
        <Text39 />
      </div>
    </div>
  );
}

function Text40() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[31.418px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[15.75px] left-0 not-italic text-[#9ca3af] text-[10.5px] top-[0.55px]">2.1.2.</p>
      </div>
    </div>
  );
}

function Text41() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[55.575px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#9ca3af] text-[11px]">요청 정보 입력</p>
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="h-[18.28px] relative rounded-[4px] shrink-0 w-[149.562px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.985px] items-center pl-[9.14px] relative size-full">
        <Text40 />
        <Text41 />
      </div>
    </div>
  );
}

function Text42() {
  return (
    <div className="h-[13.087px] relative shrink-0 w-[31.418px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Monaco:Regular',sans-serif] leading-[15.75px] left-0 not-italic text-[#9ca3af] text-[10.5px] top-[0.55px]">2.1.3.</p>
      </div>
    </div>
  );
}

function Text43() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[55.575px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#9ca3af] text-[11px]">첨부 파일 등록</p>
      </div>
    </div>
  );
}

function Container110() {
  return (
    <div className="h-[18.28px] relative rounded-[4px] shrink-0 w-[149.562px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-2 border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.985px] items-center pl-[9.14px] relative size-full">
        <Text42 />
        <Text43 />
      </div>
    </div>
  );
}

function Container107() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[1.662px] h-[596.138px] items-start left-[12.46px] top-[59.2px] w-[149.562px]" data-name="Container">
      <Container108 />
      <Container109 />
      <Container110 />
    </div>
  );
}

function Container111() {
  return <div className="absolute bg-[#e8e8e8] h-[0.831px] left-[12.46px] top-[665.31px] w-[149.562px]" data-name="Container" />;
}

function Paragraph52() {
  return (
    <div className="absolute content-stretch flex h-[13.087px] items-start left-[12.46px] top-[676.11px] w-[149.562px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:Medium',sans-serif] font-medium leading-[15.75px] min-h-px min-w-px relative text-[#6b7280] text-[10.5px] whitespace-pre-wrap">관련 프로세스</p>
    </div>
  );
}

function Paragraph53() {
  return (
    <div className="absolute h-[16.618px] left-[12.46px] top-[694.18px] w-[149.562px]" data-name="Paragraph">
      <p className="absolute font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#9ca3af] text-[10.5px] top-[-1.34px]">연관된 상위·하위 프로세스 번호</p>
    </div>
  );
}

function Paragraph54() {
  return (
    <div className="absolute h-[16.618px] left-[12.46px] top-[710.8px] w-[149.562px]" data-name="Paragraph">
      <p className="absolute font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#9ca3af] text-[10.5px] top-[-1.34px]">참조 또는 선행 프로세스 번호</p>
    </div>
  );
}

function Container105() {
  return (
    <div className="absolute bg-[rgba(249,250,251,0.5)] h-[739.053px] left-[1045.53px] overflow-clip top-0 w-[174.489px]" data-name="Container">
      <Container106 />
      <Paragraph51 />
      <Container107 />
      <Container111 />
      <Paragraph52 />
      <Paragraph53 />
      <Paragraph54 />
    </div>
  );
}

function Paragraph55() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-[62.655px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[19.5px] relative shrink-0 text-[13px] text-center text-white">프로세스 시작</p>
      </div>
    </div>
  );
}

function Paragraph56() {
  return (
    <div className="h-[11.217px] opacity-70 relative shrink-0 w-[41.727px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[13.5px] relative shrink-0 text-[9px] text-center text-white">2.1 · SR 등록</p>
      </div>
    </div>
  );
}

function Container114() {
  return (
    <div className="absolute bg-[#226bef] content-stretch flex flex-col gap-[2.493px] h-[58.163px] items-center justify-center left-0 rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] top-0 w-[108.017px]" data-name="Container">
      <Paragraph55 />
      <Paragraph56 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[33.236px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[0.04%_17.69%_10.03%_22.45%]" data-name="Vector">
        <div className="absolute inset-[0_-31.2%_-13.76%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.60272 34.003">
            <path d={svgPaths.p1b6c5b00} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="2.49081" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container115() {
  return (
    <div className="absolute content-stretch flex flex-col h-[29.913px] items-start left-[52.35px] pr-[-2.225px] top-[58.16px] w-[3.324px]" data-name="Container">
      <Icon5 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="h-[33.236px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[0.04%_17.69%_10.03%_22.45%]" data-name="Vector">
        <div className="absolute inset-[0_-31.2%_-13.76%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.60272 34.003">
            <path d={svgPaths.p1b6c5b00} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="2.49081" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container116() {
  return (
    <div className="absolute content-stretch flex flex-col h-[29.913px] items-start left-[52.35px] pr-[-2.225px] top-[146.24px] w-[3.324px]" data-name="Container">
      <Icon6 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="h-[33.236px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[0.04%_17.69%_10.03%_22.45%]" data-name="Vector">
        <div className="absolute inset-[0_-31.2%_-13.76%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.60272 34.003">
            <path d={svgPaths.p1b6c5b00} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="2.49081" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container117() {
  return (
    <div className="absolute content-stretch flex flex-col h-[29.913px] items-start left-[52.35px] pr-[-2.225px] top-[217.44px] w-[3.324px]" data-name="Container">
      <Icon7 />
    </div>
  );
}

function Paragraph57() {
  return (
    <div className="h-[16.203px] relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-start relative">
        <p className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[19.5px] relative shrink-0 text-[13px] text-black text-center">세부 프로세스 노드</p>
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[2.493px] h-[58px] items-center justify-center left-[-7.37px] p-[1.333px] rounded-[75px] top-[249.44px] w-[119px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#27ae60] border-[1.333px] border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Paragraph57 />
      <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[13.5px] relative shrink-0 text-[9px] text-black text-center w-[110px] whitespace-pre-wrap">{`하위 세부 프로세스 연결 `}</p>
    </div>
  );
}

function Icon8() {
  return (
    <div className="h-[33.236px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[0.04%_17.69%_10.03%_22.45%]" data-name="Vector">
        <div className="absolute inset-[0_-31.2%_-13.76%_-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.60272 34.003">
            <path d={svgPaths.p1b6c5b00} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="2.49081" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container119() {
  return (
    <div className="absolute content-stretch flex flex-col h-[29.913px] items-start left-[52.35px] pr-[-2.225px] top-[308.6px] w-[3.324px]" data-name="Container">
      <Icon8 />
    </div>
  );
}

function Paragraph58() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-[62.655px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[19.5px] relative shrink-0 text-[13px] text-center text-white">프로세스 종료</p>
      </div>
    </div>
  );
}

function Paragraph59() {
  return (
    <div className="h-[11.217px] opacity-70 relative shrink-0 w-[45.475px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[13.5px] relative shrink-0 text-[9px] text-center text-white">처리 완료 상태</p>
      </div>
    </div>
  );
}

function Container120() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col gap-[2.493px] h-[58.163px] items-center justify-center left-0 rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] top-[338.51px] w-[108.017px]" data-name="Container">
      <Paragraph58 />
      <Paragraph59 />
    </div>
  );
}

function Paragraph60() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-[65.676px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[19.5px] relative shrink-0 text-[13px] text-black text-center">처리 단계 노드</p>
      </div>
    </div>
  );
}

function Paragraph61() {
  return (
    <div className="h-[11.217px] opacity-70 relative shrink-0 w-[68.203px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[13.5px] relative shrink-0 text-[9px] text-black text-center">화면 또는 백엔드 처리</p>
      </div>
    </div>
  );
}

function Container122() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[2.493px] h-[58.163px] items-center justify-center left-0 p-[1.333px] rounded-[75px] top-0 w-[108.017px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[1.333px] border-black border-solid inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Paragraph60 />
      <Paragraph61 />
    </div>
  );
}

function Container123() {
  return <div className="absolute border-[#e3e2e2] border-solid border-t-[2.667px] h-[2.216px] left-[108.02px] top-[29.08px] w-[16.618px]" data-name="Container" />;
}

function Text44() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-[10.802px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[19.5px] relative shrink-0 text-[#111] text-[13px]">☞</p>
      </div>
    </div>
  );
}

function Text45() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-[42.783px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Bold',sans-serif] font-bold leading-[19.5px] relative shrink-0 text-[#111] text-[13px]">세부 설명</p>
      </div>
    </div>
  );
}

function Container125() {
  return (
    <div className="content-stretch flex gap-[3.324px] h-[16.203px] items-center relative shrink-0 w-full" data-name="Container">
      <Text44 />
      <Text45 />
    </div>
  );
}

function Text46() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[3.116px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#111] text-[11px]">•</p>
      </div>
    </div>
  );
}

function Text47() {
  return (
    <div className="flex-[1_0_0] h-[27.42px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] left-0 text-[#9ca3af] text-[11px] top-[-2px] w-[95px] whitespace-pre-wrap">처리 단계별 수행 내용 기재</p>
      </div>
    </div>
  );
}

function Container127() {
  return (
    <div className="h-[27.42px] relative shrink-0 w-[108.294px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.155px] items-start relative size-full">
        <Text46 />
        <Text47 />
      </div>
    </div>
  );
}

function Text48() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[3.116px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#111] text-[11px]">•</p>
      </div>
    </div>
  );
}

function Text49() {
  return (
    <div className="flex-[1_0_0] h-[27.42px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] left-0 text-[#9ca3af] text-[11px] top-[-2px] w-[95px] whitespace-pre-wrap">입력값 또는 처리 조건 기재</p>
      </div>
    </div>
  );
}

function Container128() {
  return (
    <div className="h-[27.42px] relative shrink-0 w-[108.294px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.155px] items-start relative size-full">
        <Text48 />
        <Text49 />
      </div>
    </div>
  );
}

function Text50() {
  return (
    <div className="h-[13.71px] relative shrink-0 w-[3.116px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#111] text-[11px]">•</p>
      </div>
    </div>
  );
}

function Text51() {
  return (
    <div className="flex-[1_0_0] h-[27.42px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[16.5px] left-0 text-[#9ca3af] text-[11px] top-[-2px] w-[95px] whitespace-pre-wrap">예외 처리 또는 결과값 기재</p>
      </div>
    </div>
  );
}

function Container129() {
  return (
    <div className="h-[27.42px] relative shrink-0 w-[108.294px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.155px] items-start relative size-full">
        <Text50 />
        <Text51 />
      </div>
    </div>
  );
}

function Container126() {
  return (
    <div className="content-stretch flex flex-col gap-[3.324px] h-[94.446px] items-start pt-[5.54px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t-[0.667px] inset-0 pointer-events-none" />
      <Container127 />
      <Container128 />
      <Container129 />
    </div>
  );
}

function Container124() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[8.309px] h-[153px] items-start left-[124.63px] pb-[1.333px] pt-[12.74px] px-[14.402px] rounded-[15px] top-[5.36px] w-[137px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#ddd] border-[1.333px] border-solid inset-0 pointer-events-none rounded-[15px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container125 />
      <Container126 />
    </div>
  );
}

function Container121() {
  return (
    <div className="absolute h-[58.163px] left-0 top-[88.08px] w-[108.017px]" data-name="Container">
      <Container122 />
      <Container123 />
      <Container124 />
    </div>
  );
}

function Container130() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[13px] text-black text-center whitespace-nowrap">
          <p className="leading-[19.5px]">분기 처리 노드</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="absolute bg-[#f9f9f9] content-stretch flex flex-col h-[39px] items-center justify-center left-[-2.37px] min-w-[100px] px-[38.4px] py-[20.4px] rounded-[75px] top-[177.44px] w-[109px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border-[1.5px] border-black border-dashed inset-0 pointer-events-none rounded-[75px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]" />
      <Container130 />
    </div>
  );
}

function Container113() {
  return (
    <div className="absolute h-[322.39px] left-[385.39px] top-[208.33px] w-[108.017px]" data-name="Container">
      <Container114 />
      <Container115 />
      <Container116 />
      <Container117 />
      <Container118 />
      <Container119 />
      <Container120 />
      <Container121 />
      <BackgroundBorderShadow />
    </div>
  );
}

function Container112() {
  return (
    <div className="absolute bg-[#fdfdfd] border-[#e8e8e8] border-r-[0.667px] border-solid h-[739.053px] left-[166.18px] top-0 w-[879.354px]" data-name="Container">
      <Container113 />
    </div>
  );
}

function Container73() {
  return (
    <div className="absolute h-[739.053px] left-[0.55px] top-[62.04px] w-[1220.024px]" data-name="Container">
      <Container74 />
      <Container105 />
      <Container112 />
    </div>
  );
}

function Container69() {
  return (
    <div className="bg-white h-[801.647px] relative rounded-[10px] shrink-0 w-[1221.131px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container70 />
        <Container72 />
        <Container73 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.667px] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.07)]" />
    </div>
  );
}

function Container66() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[1245.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8.283px] items-start relative size-full">
        <Container67 />
        <Container69 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute bg-[#f5f6f8] content-stretch flex flex-col gap-[11.044px] h-[1211.585px] items-start left-[684.28px] overflow-clip pl-[24.849px] py-[19.327px] top-0 w-[1270.83px]" data-name="Container">
      <Container32 />
      <Container34 />
      <Container64 />
      <Container66 />
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute h-[1211.585px] left-0 overflow-clip top-[41.42px] w-[1955.112px]" data-name="Container">
      <Container18 />
      <Container31 />
    </div>
  );
}

function Text52() {
  return (
    <div className="absolute h-[27.42px] left-[24.93px] top-[6.72px] w-[134.329px]" data-name="Text">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#111827] text-[22px] top-[-0.23px]">Menu Structure</p>
    </div>
  );
}

function Container132() {
  return <div className="absolute bg-[#d9d9d9] h-[12.42px] left-[170.89px] top-[14.22px] w-[0.684px]" data-name="Container" />;
}

function Text53() {
  return (
    <div className="absolute h-[27.42px] left-[183.21px] top-[6.72px] w-[150.636px]" data-name="Text">
      <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[33px] left-0 text-[#5e5e5e] text-[22px] top-[-0.23px]">프로세스 정의서 개요</p>
    </div>
  );
}

function Text54() {
  return (
    <div className="h-[16.203px] relative shrink-0 w-[119.191px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[19.5px] left-0 text-[13px] text-white top-[0.11px] tracking-[2px]">SYSTEM PROCESS</p>
      </div>
    </div>
  );
}

function Container133() {
  return (
    <div className="absolute bg-[#1f2937] content-stretch flex h-[23.473px] items-center left-[1788.92px] pl-[11.036px] rounded-[4px] top-[8.69px] w-[141.262px]" data-name="Container">
      <Text54 />
    </div>
  );
}

function Container131() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-b-[0.667px] border-solid h-[41.415px] left-0 top-0 w-[1955.112px]" data-name="Container">
      <Text52 />
      <Container132 />
      <Text53 />
      <Container133 />
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-[#f5f6f8] h-[1253px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container17 />
      <Container131 />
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

function Container134() {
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
      <Container134 />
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

function Icon9() {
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
      <Icon9 />
      <p className="-translate-x-1/2 absolute font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold leading-[18px] left-[49px] text-[12px] text-[rgba(255,255,255,0.75)] text-center top-[6px]">목차로</p>
    </div>
  );
}

function Icon10() {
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
      <Icon10 />
    </div>
  );
}

function Container137() {
  return <div className="bg-[#7c3aed] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button16() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container137 />
      </div>
    </div>
  );
}

function Container138() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button17() {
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

function Button18() {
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

function Button19() {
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

function Button20() {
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

function Button21() {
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

function Button22() {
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

function Button23() {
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

function Button24() {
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

function Button25() {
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

function Button26() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container147 />
      </div>
    </div>
  );
}

function Container148() {
  return <div className="bg-[rgba(255,255,255,0.22)] h-[6px] rounded-[3px] shrink-0 w-full" data-name="Container" />;
}

function Button27() {
  return (
    <div className="h-[14px] relative shrink-0 w-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] px-[3px] relative size-full">
        <Container148 />
      </div>
    </div>
  );
}

function Container136() {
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

function Icon11() {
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
      <Icon11 />
    </div>
  );
}

function Container149() {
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

function Container150() {
  return (
    <div className="absolute content-stretch flex flex-col gap-px h-[34px] items-start left-[1260.69px] top-[9px] w-[117.396px]" data-name="Container">
      <Text55 />
      <Text56 />
    </div>
  );
}

function Container151() {
  return (
    <div className="absolute h-[15px] left-[2134.01px] top-[18.5px] w-[63.323px]" data-name="Container">
      <p className="absolute font-['Pretendard_Variable:Regular',sans-serif] font-normal leading-[15px] left-0 text-[10px] text-[rgba(255,255,255,0.2)] top-[0.33px]">ESC · 목차 복귀</p>
    </div>
  );
}

function Container135() {
  return (
    <div className="absolute bg-[rgba(8,8,18,0.95)] h-[52px] left-0 top-[1253.33px] w-[2217.333px]" data-name="Container">
      <Button14 />
      <Button15 />
      <Container136 />
      <Button28 />
      <Container149 />
      <Container150 />
      <Container151 />
    </div>
  );
}

export default function Danuri() {
  return (
    <div className="bg-white relative size-full" data-name="DANURI 상세 기획서">
      <Tq />
      <Container135 />
    </div>
  );
}