import TaskStatus from "./TaskStatus"
import { Trash, Pencil, ClockExclamationPoint, RotateCw, CircleCheck} from 'lucide-react';

import { useContext, useState } from "react";
import { TaskContext } from "../context/task-context";

function TaskItem({ onEdit, task }) {
  const { updateTaskStatus, deleteTask } = useContext(TaskContext);

  const [showStatusOptions, setShowStatusOptions] = useState(false);

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Tem certeza que deseja excluir esta tarefa?"
    );

    if (confirmDelete) {
      deleteTask(task.id);
    }
  };


  return (
    <div className="w-auto flex items-center justify-between p-2 gap-2 bg-">
      <div className="flex gap-3 items-center">
        <div className="cursor-pointer flex gap-3" onMouseEnter={() => setShowStatusOptions(true)} onMouseLeave={() => setShowStatusOptions(false)}>
          <TaskStatus status={task.status} />
                  {showStatusOptions && (
          <div className="flex gap-3">
            <ClockExclamationPoint size={20}
              className={`cursor-pointer text-amber-500 ${task.status === "pending" ? "hidden" : ""}`}
              onClick={() => {
                updateTaskStatus(task.id, "pending");
                setShowStatusOptions(false);
              }}
            />

            <RotateCw size={20}
              className={`cursor-pointer text-indigo-500 ${task.status === "inProgress" ? "hidden" : ""}`}
              onClick={() => {
                updateTaskStatus(task.id, "inProgress");
                setShowStatusOptions(false);
              }}
            />

            <CircleCheck size={20}
              className={`cursor-pointer text-green-500 ${task.status === "completed" ? "hidden" : ""}`}
              onClick={() => {
                updateTaskStatus(task.id, "completed");
                setShowStatusOptions(false);
              }}
            />
          </div>
        )}
        </div>


        <div className="flex flex-col gap-1">
          <p className="text-sm">{task.title}</p>
          <p className="text-xs">{task.description}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Pencil
          onClick={() => onEdit(task)}
          className="cursor-pointer"
          color="#111"
          size={18}
        />

        <Trash
          onClick={handleDelete}
          className="cursor-pointer"
          color="#fb2c36"
          size={18}
        />
      </div>
    </div>
  );
}

export default TaskItem;