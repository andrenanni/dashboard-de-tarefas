import { useState } from "react";
import { TaskContext } from "./task-context";

function TaskProvider({ children }) {

// Guarda todas as tarefas
  const [tasks, setTasks] = useState([]);

// Adiciona novas tarefas
  const addTask = (newTask) => {
  setTasks((prevTasks) => [...prevTasks, newTask]);
};

// Edita as tarefas
const editTask = (updatedTask) => {
  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === updatedTask.id ? updatedTask : task
    )
  );
};

// Deleta as tarefas
const deleteTask = (taskId) => {
  setTasks((prevTasks) =>
    prevTasks.filter((task) => task.id !== taskId)
  );
};

// atualiza o status da tarefas
const updateTaskStatus = (taskId, newStatus) => {
  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === taskId
        ? { ...task, status: newStatus }
        : task
    )
  );
};

  return (
    <TaskContext.Provider value={{tasks, setTasks, addTask, editTask, deleteTask, updateTaskStatus,}}>
      {children}
    </TaskContext.Provider>
  );
}

export default TaskProvider;