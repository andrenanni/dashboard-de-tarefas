import Card from "./Card";

import { ListTodo, ClockExclamationPoint, RotateCw, CircleCheck } from "lucide-react";

import { useContext } from "react";
import { TaskContext } from "../context/task-context";

function Cards() {
  
  const { tasks } = useContext(TaskContext);

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter((task) => task.status === "pending").length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "inProgress",
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 w-full justify-center lg:justify-between gap-2 sm:gap-3 flex-wrap ">
      <Card title="Total" value={totalTasks} description="Todas as tarefas" color="bg-[#D3D2FD]" icon={ListTodo}/>
      <Card title="Pendentes" value={pendingTasks} description="Aguardando início" color="bg-[#FEEBC3]" icon={ClockExclamationPoint}/>
      <Card title="Em progresso" value={inProgressTasks} description="Em andamento" color="bg-[#DBEAFD]" icon={RotateCw}/>
      <Card title="Concluídas" value={completedTasks} description="Finalizadas" color="bg-[#C7F7D8]" icon={CircleCheck}/>
    </div>
  );
}

export default Cards;
