import { ClockExclamationPoint, RotateCw, CircleCheck } from "lucide-react";

function TaskStatus({ status }) {
  if (status === "pending") {
    return <ClockExclamationPoint size={20} className="text-amber-500" />;
  }

  if (status === "inProgress") {
    return <RotateCw size={20} className="text-indigo-500" />;
  }

  if (status === "completed") {
    return <CircleCheck size={20} className="text-green-500" />;
  }

  return null;
}

export default TaskStatus;