import { LayoutDashboard } from 'lucide-react';

function Sidebar() {
  
  return (
    <div className="bg-white border border-l border-[#E9E9E9] p-2 py-3 gap-2 flex sm:flex-col items-center justify-between">
      <div className="flex items-center justify-center bg-[#533DF7] w-10 h-10 shrink-0 rounded-xl"><LayoutDashboard color='white'/></div>
      <div className='flex h-fit w-fit'><p className='sm:rotate-180 sm:[writing-mode:vertical-rl] text-[#8f8f8f] text-center text-[11px]'>Developed and coded with ☕ by André Nanni – Creative Dev</p></div>
    </div>
    )
}

export default Sidebar