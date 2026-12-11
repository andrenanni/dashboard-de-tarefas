import ButtonsFilters from "./ButtonsFilters"
import TaskItem from "./TaskItem"
import { useContext, useState } from "react";
import { TaskContext } from "../context/task-context";


import { Check } from 'lucide-react';

function TaskList({onEdit}) {

    const { tasks } = useContext(TaskContext);

    // Guarda o click do botão para filtrar tarefas
    const [filter, setFilter] = useState("all");

    const filteredTasks =
        filter === "all"
            ? tasks
            : tasks.filter((task) => task.status === filter);
  
  return (
    <div className="w-full h-full lg:min-h-0 p-3 flex flex-2 flex-col gap-3 bg-[white] border border-[#E9E9E9] shadow-md rounded-xl">
        <div className='flex items-center gap-2'>
            <div className='bg-[#4e27ff] p-1 rounded-xl'><Check size={20} color="white"/></div>
            <p>Minhas Tarefas</p>
        </div>
        <div className="overflow-x-auto whitespace-nowrap scrollbar-hide shrink-0"><ButtonsFilters filter={filter} setFilter={setFilter}/></div>
        <div className="flex-1 min-h-0 flex flex-col divide-y divide-[#F1F2F7] border-y border-[#F1F2F7] lg:overflow-y-auto lg:whitespace-nowrap overflow-x-auto">
              {filteredTasks.map((task) => (<TaskItem key={task.id} task={task} onEdit={onEdit} />))}
        </div>
    </div>
    )
}

export default TaskList