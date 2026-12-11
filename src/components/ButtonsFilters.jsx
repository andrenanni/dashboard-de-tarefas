import { LayoutGrid, ClockExclamationPoint, RotateCw, CircleCheck } from 'lucide-react';

function ButtonsFilters({setFilter, filter}) {
  
  return (
    <div className="flex gap-5 overflow-x">
        <button className={`${filter != "all" ? "bg-[#F1F2F7] text-[#505050]" : "bg-[#D3D2FD] text-[#111]"} hover:bg-[#D3D2FD]  px-5 text-sm font-medium p-2 flex justify-center items-center rounded-full gap-2 cursor-pointer`} onClick={() => setFilter("all")}><LayoutGrid size={20}/> Todas</button>

        <button className={`${filter != "pending" ? "bg-[#F1F2F7] text-[#505050]" : "bg-[#FEEBC3] text-[#111]" } hover:bg-[#FEEBC3]  px-5 text-sm font-medium p-2 flex justify-center items-center rounded-full gap-2 cursor-pointer`} onClick={() => setFilter("pending")}><ClockExclamationPoint size={20}/> Pendentes</button>

        <button className={`${filter != "inProgress" ? "bg-[#F1F2F7] text-[#505050]" : "bg-[#DBEAFD] text-[#111]"} hover:bg-[#DBEAFD] px-5 text-sm font-medium p-2 flex justify-center items-center rounded-full gap-2 cursor-pointer`} onClick={() => setFilter("inProgress")}><RotateCw size={20}/> Em Progresso</button>

        <button className={`${filter != "completed" ? "bg-[#F1F2F7] text-[#505050]" : "bg-[#C7F7D8] text-[#111]"} hover:bg-[#C7F7D8]  px-5 text-sm font-medium p-2 flex justify-center items-center rounded-full gap-2 cursor-pointer`} onClick={() => setFilter("completed")}><CircleCheck size={20}/> Concluídas</button>
    </div>
    )
}

export default ButtonsFilters