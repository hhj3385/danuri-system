function TableHeaderCell() {
  return (
    <div className="bg-[#272727] content-stretch flex flex-col h-[72px] items-center justify-center relative shrink-0 w-[340px]" data-name="Table Header Cell">
      <div aria-hidden="true" className="absolute border-r border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[28px] text-white whitespace-nowrap">
        <p className="leading-[1.5]">Version</p>
      </div>
    </div>
  );
}

function TableHeaderCell1() {
  return (
    <div className="bg-[#272727] content-stretch flex flex-col h-[72px] items-center justify-center relative shrink-0 w-[340px]" data-name="Table Header Cell">
      <div aria-hidden="true" className="absolute border-r border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[28px] text-white whitespace-nowrap">
        <p className="leading-[1.5]">최종 수정일</p>
      </div>
    </div>
  );
}

function TableHeaderCell2() {
  return (
    <div className="bg-[#272727] content-stretch flex flex-col h-[72px] items-center justify-center relative shrink-0 w-[209px]" data-name="Table Header Cell">
      <div aria-hidden="true" className="absolute border-r border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[28px] text-white whitespace-nowrap">
        <p className="leading-[1.5]">Writer</p>
      </div>
    </div>
  );
}

function TableHeaderCell3() {
  return (
    <div className="bg-[#272727] content-stretch flex flex-col h-[72px] items-center justify-center relative shrink-0 w-[187px]" data-name="Table Header Cell">
      <div aria-hidden="true" className="absolute border-r border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[28px] text-white whitespace-nowrap">
        <p className="leading-[1.5]">Version</p>
      </div>
    </div>
  );
}

function TableHeaderCell4() {
  return (
    <div className="bg-[#272727] content-stretch flex flex-[1_0_0] flex-col h-[72px] items-center justify-center min-h-px min-w-px relative" data-name="Table Header Cell">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[28px] text-white whitespace-nowrap">
        <p className="leading-[1.5]">Description</p>
      </div>
    </div>
  );
}

function TableHeader() {
  return (
    <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-name="Table Header">
      <TableHeaderCell />
      <TableHeaderCell1 />
      <TableHeaderCell2 />
      <TableHeaderCell3 />
      <TableHeaderCell4 />
    </div>
  );
}

function TableCell() {
  return (
    <div className="bg-white content-stretch flex flex-col h-full items-center justify-center relative shrink-0 w-[340px]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e4e6ea] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[1.5]">1</p>
      </div>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="bg-white content-stretch flex flex-col h-full items-center justify-center relative shrink-0 w-[340px]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e4e6ea] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[1.5]">2025.09.29</p>
      </div>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative self-stretch shrink-0 w-[208px]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e4e6ea] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[20px] text-black whitespace-nowrap">
        <p className="leading-[1.7]">허호재</p>
      </div>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[102px] items-center justify-center px-[24px] py-[20px] relative shrink-0 w-[188px]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e4e6ea] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold justify-end leading-[0] relative shrink-0 text-[18px] text-black text-center w-full">
        <p className="leading-[1.7] whitespace-pre-wrap">1.1</p>
      </div>
    </div>
  );
}

function TableCell6() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e4e6ea] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[24px] pr-[20px] py-[20px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard_Variable:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px relative text-[18px] text-black w-full">
            <ul>
              <li className="list-disc ms-[27px] whitespace-pre-wrap">
                <span className="leading-[1.7]">Task flow / 메뉴구조도 / 핵심기능명세서</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellContent1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Table Cell Content">
      <TableCell5 />
      <TableCell6 />
    </div>
  );
}

function TableCell7() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[102px] items-center justify-center px-[24px] py-[20px] relative shrink-0 w-[188px]" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e4e6ea] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard_Variable:SemiBold',sans-serif] font-semibold justify-end leading-[0] relative shrink-0 text-[18px] text-black text-center whitespace-nowrap">
        <p className="leading-[1.7]">1.2</p>
      </div>
    </div>
  );
}

function TableCell8() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#e4e6ea] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="size-full" />
      </div>
    </div>
  );
}

function TableCellContent2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Table Cell Content">
      <TableCell7 />
      <TableCell8 />
    </div>
  );
}

function TableCell4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Table Cell">
      <TableCellContent1 />
      <TableCellContent2 />
    </div>
  );
}

function TableCellContent() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Table Cell Content">
      <TableCell3 />
      <TableCell4 />
    </div>
  );
}

function TableCell2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Table Cell">
      <TableCellContent />
    </div>
  );
}

function TableRow() {
  return (
    <div className="content-stretch flex h-[204px] items-start relative shrink-0 w-full" data-name="Table Row">
      <TableCell />
      <TableCell1 />
      <TableCell2 />
    </div>
  );
}

function Table() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[60px] top-[148px] w-[2559px]" data-name="Table">
      <TableHeader />
      <TableRow />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[20px] h-[88px] items-center left-0 px-[32px] top-0 w-[2679px]" data-name="Header">
      <div className="flex flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[24px] text-black whitespace-nowrap">
        <p className="leading-[1.7]">Document history</p>
      </div>
      <div className="bg-[#d9d9d9] h-[25px] shrink-0 w-px" data-name="Header Divider" />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard_Variable:Bold',sans-serif] font-bold justify-end leading-[0] min-h-px min-w-px relative text-[#5e5e5e] text-[24px]">
        <p className="leading-[1.5] whitespace-pre-wrap">문서 히스토리</p>
      </div>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="2. 변경이력">
      <Table />
      <Header />
    </div>
  );
}