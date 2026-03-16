import svgPaths from "./svg-kkebumsf6m";
import imgImage32 from "figma:asset/e8ac5aa9d08610041f190eeef65258f3aefaab54.png";

function Header() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[20px] h-[88px] items-center left-[326px] px-[32px] top-0 w-[2353px]" data-name="Header">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[1.7]">Menu Structure</p>
      </div>
      <div className="bg-[#d9d9d9] h-[25px] shrink-0 w-px" data-name="Header Divider" />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] min-h-px min-w-px relative text-[#5e5e5e] text-[24px]">
        <p className="leading-[1.5] whitespace-pre-wrap">{`챗봇 위젯  구조`}</p>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="absolute bg-[#f9fafb] inset-[242px_128px_118px_454px] rounded-[12px]" data-name="Background+Border">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[1.5px] relative rounded-[inherit] size-full">
        <div className="aspect-[2094/989] relative shrink-0 w-full" data-name="image 32">
          <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[88.07%] left-[-0.05%] max-w-none top-[11.88%] w-[100.05%]" src={imgImage32} />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function SidebarSubsection() {
  return (
    <div className="h-[57px] relative rounded-[4px] shrink-0 w-full" data-name="Sidebar Subsection">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#226bef] text-[20px] whitespace-nowrap">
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
          <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[#8b8b8b] text-[20px] whitespace-nowrap">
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
    <div className="bg-white relative size-full" data-name="01 메뉴 구조도 - 챗봇 위젯 구조도">
      <Header />
      <div className="-translate-y-full absolute flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] left-[358px] text-[0px] text-black top-[130px] whitespace-nowrap">
        <p className="text-[21px]">
          <span className="font-['Pretendard_Variable:Bold',sans-serif] font-bold leading-[1.5] text-[#226bef]">Tip</span>
          <span className="font-['Pretendard_Variable:Medium',sans-serif] font-medium leading-[1.5]">{`  피그잼파일에서 작업한 메뉴구조도를 PNG로 복사하여 붙여 넣습니다. `}</span>
        </p>
      </div>
      <BackgroundBorder />
      <Sidebar1 />
    </div>
  );
}