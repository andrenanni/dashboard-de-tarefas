import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

import { ChartPie } from "lucide-react";

import { useContext } from "react";
import { TaskContext } from "../context/task-context";

function Charts() {
  const { tasks } = useContext(TaskContext);

  const data = [
    {
      name: "Pendentes",
      value: tasks.filter((task) => task.status === "pending").length,
      color: "#F59E0B",
    },
    {
      name: "Em progresso",
      value: tasks.filter((task) => task.status === "inProgress").length,
      color: "#3B82F6",
    },
    {
      name: "Concluídas",
      value: tasks.filter((task) => task.status === "completed").length,
      color: "#22C55E",
    },
  ];

  return (
    <div className="w-full lg:w-[320px] shrink-0 bg-white rounded-xl border border-gray-200 shadow-md p-3 flex flex-col">
      <div className="flex gap-2">
        <ChartPie className="bg-[#4e27ff] p-1 rounded-lg" color="white"/>
        <h2 className="font-semibold text-gray-800">Distribuição de tarefas</h2>
      </div>
      <div className="w-full h-55">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={4}
            >
              {data.map((item, index) => (
                <Cell key={index} fill={item.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-col gap-3">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="size-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-600">{item.name}</span>
            </div>

            <span className="text-sm font-semibold text-gray-800">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Charts;
