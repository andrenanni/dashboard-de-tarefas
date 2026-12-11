import { Plus } from 'lucide-react';

function Header({modal}) {
  
  return (
    <div className="w-full flex max-md:gap-3 justify-between items-center flex-wrap">
      <div className='flex flex-col gap-1'>
        <h1 className='text-[#111] text-4xl font-bold'>Meu Dashboard</h1>
        <h3 className='text-[#656565] font-medium'>Visão geral das suas tarefas</h3>
      </div>
      <button className="bg-[#533DF7] hover:bg-[#4e27ff] text-white px-5 text-sm font-medium p-3 flex justify-center items-center rounded-xl gap-1 cursor-pointer" onClick={modal}><Plus size={20} /> Nova Tarefa</button>
    </div>
    )
}

export default Header