import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import Cards from "./components/Cards"
import TaskList from "./components/TaskList"
import Charts from "./components/Charts"
import TaskModal from "./components/TaskModal"
import { useState } from "react"

function App() {

// Abri modal
const [modal, setModal] = useState(false)

// Guarda a tarefa quando clicamos em edita
const [selectedTask, setSelectedTask] = useState(null);

const handleEditTask = (task) => {
  setSelectedTask(task);
  setModal(true);
};

  return (
    <div className="min-h-dvh lg:h-dvh max-w-screen flex max-sm:flex-col bg-[#F9F9FB]">
      <Sidebar />
      <main className="h-full min-h-0 min-w-0 m-auto w-full max-w-[2000px] flex flex-col">
        <div className="pt-5 px-5"><Header modal={() => {setSelectedTask(null); setModal(true);
  }} /></div>
        <div className="p-5"><Cards /></div>
        <div className="flex-1 lg:min-h-0 px-5 pb-5 flex max-lg:flex-col gap-3">
          <TaskList onEdit={handleEditTask}/>
          <Charts />
          {modal && (<TaskModal modalClose={() => {setModal(false); setSelectedTask(null);}} selectedTask={selectedTask}/>)}
        </div>
      </main>
    </div>
    )
}

export default App

