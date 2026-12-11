import { Plus, X } from 'lucide-react';

import { useContext, useState } from "react";
import { TaskContext } from "../context/task-context";

function TaskModal({modalClose, selectedTask }) {

  const { addTask, editTask } = useContext(TaskContext);

  const [title, setTitle] = useState(selectedTask?.title || "");
  const [description, setDescription] = useState(selectedTask?.description || "");
  const [status, setStatus] = useState(selectedTask?.status || "pending");
  const [emptyTitle, setEmptyTitle] = useState("");
  

const handleSubmit = (e) => {
  e.preventDefault();

  if (!title.trim()) {
    setEmptyTitle("Por favor, informe o título da tarefa.");
  return;
}

  if (selectedTask) {
    editTask({
      ...selectedTask,
      title,
      description,
      status,
    });
  } else {
    addTask({
      id: crypto.randomUUID(),
      title,
      description,
      status,
    });
  }

  modalClose();
};

  return (
    <div className="bg-black/30 backdrop-blur-sm flex inset-0 justify-center items-center w-full h-full max-w-[2000px] m-auto fixed z-20 p-2">
      <div className="bg-[#f4f4f5] relative shadow-lg w-full max-w-100 h-auto rounded-4xl p-5 flex flex-col items-center gap-5">
          <div className="flex flex-col gap-3 w-full">
            <h3 className="font-semibold">Nova Tarefa</h3>
            <div className="flex flex-col">
              <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                <p>Título da Tarefa</p>
                <input
                  className="border border-[#E2E2E2] rounded-lg p-2 pl-4 focus:outline-none focus:border-[#E2E2E2] focus:ring-1 focus:ring-[#E2E2E2] placeholder:text-[#7C7C7C]"
                  type="text"
                  value={title}
                  onChange={(e) => {setTitle(e.target.value); setEmptyTitle() }}
                  placeholder="Digite uma nova tarefa..."
                ></input>
                <p className='text-red-500'>{emptyTitle}</p>
                <p>Descrição</p>
                <textarea
                  className="border border-[#E2E2E2] rounded-lg p-2 pl-4 focus:outline-none focus:border-[#E2E2E2] focus:ring-1 focus:ring-[#E2E2E2] placeholder:text-[#7C7C7C]"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Descrição da tarefa"
                  rows={4}
                />
                <p>Status</p>
                <div className='flex items-center justify-center gap-2 flex-wrap'>
                  <button
                    type="button" onClick={() => setStatus("pending")} 
                    className={`px-4 py-2 rounded-full text-sm font-medium ${status === "pending" ? "bg-[#FFFAEC] text-[#965810] border border-[#F4AC44]" : "bg-[#e7e7e7]"} hover:bg-[#ffefc2] cursor-pointer`}
                  >Pendente
                  </button>

                  <button
                    type="button" onClick={() => setStatus("inProgress")}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${status === "inProgress" ? " bg-blue-100 text-blue-600 border border-blue-200" : "bg-[#e7e7e7]"} hover:bg-blue-200 cursor-pointer`}                 >Em progresso
                  </button>

                  <button
                    type="button" onClick={() => setStatus("completed")}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${status === "completed" ? " bg-green-100 text-green-600 border border-green-200" : "bg-[#e7e7e7]"} hover:bg-green-200 cursor-pointer`}>Concluída</button>
                </div>
                <button type='submit' className="bg-[#533DF7] hover:bg-[#4e27ff] text-white px-5 text-sm font-medium p-3 flex justify-center items-center rounded-xl gap-1 cursor-pointer">
                  <Plus size={20} /> Salvar
                </button>
              </form>
            </div>
          </div>
          <button className="absolute right-5 w-fit h-fit cursor-pointer" type="button" onClick={modalClose}><X /></button>
        </div>
      </div>
  );
}

export default TaskModal;
