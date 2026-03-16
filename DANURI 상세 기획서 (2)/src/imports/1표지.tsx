import img21 from "figma:asset/0bdc2cc3bdde598922aa4008aee59b4b8aa0fa54.png";

function DateContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center leading-[0] min-h-px min-w-px relative whitespace-nowrap" data-name="Date Container">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#5a5e6a] text-[36px]">
        <p className="leading-[1.7]">Date</p>
      </div>
      <div className="flex flex-col font-['Pretendard_Variable:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[32px] text-black">
        <p className="leading-[1.7]">2025.09.29</p>
      </div>
    </div>
  );
}

function WriterContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center leading-[0] min-h-px min-w-px relative whitespace-nowrap" data-name="Writer Container">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#5a5e6a] text-[36px]">
        <p className="leading-[1.7]">Writer</p>
      </div>
      <div className="flex flex-col font-['Pretendard_Variable:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[32px] text-black">
        <p className="leading-[1.7]">허 호 재</p>
      </div>
    </div>
  );
}

function VersionContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center leading-[0] min-h-px min-w-px relative whitespace-nowrap" data-name="Version Container">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#5a5e6a] text-[36px]">
        <p className="leading-[1.7]">Version</p>
      </div>
      <div className="flex flex-col font-['Pretendard_Variable:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[32px] text-black">
        <p className="leading-[1.7]">1.0</p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute content-stretch flex items-center left-0 top-[1259px] w-[2679px]" data-name="Footer">
      <DateContainer />
      <div className="bg-[#bec1c7] h-[80px] shrink-0 w-px" data-name="Divider" />
      <WriterContainer />
      <div className="bg-[#bec1c7] h-[80px] shrink-0 w-px" data-name="Divider" />
      <VersionContainer />
    </div>
  );
}

function TitleContainer() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold gap-[32px] items-center left-[680px] text-black top-[596px]" data-name="Title Container">
      <p className="leading-[normal] relative shrink-0 text-[80px] text-center">
        DANURI(다누리)
        <br aria-hidden="true" />
        데이터누리 요청 업무 관리 표준 툴(ITSM)
      </p>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[36px] whitespace-nowrap">
        <p className="leading-[1.7]">상세 기획서</p>
      </div>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="1. 표지">
      <Footer />
      <TitleContainer />
      <div className="absolute h-[78px] left-[109px] top-[75px] w-[337px]" data-name="컬러로고 2 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img21} />
      </div>
    </div>
  );
}