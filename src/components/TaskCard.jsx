import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const TaskCard = ({ task, index, columnId, setTasks }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: `${columnId}:${index}` });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const deleteTask = () => {
    setTasks((prev) => ({
      ...prev,
      [columnId]: prev[columnId].filter((t) => t.id !== task.id),
    }));
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-gray-100 p-3 mb-2 rounded shadow flex justify-between items-start"
    >
      <div>
        <h3 className="font-semibold">{task.title}</h3>
        {task.description && <p className="text-sm">{task.description}</p>}
      </div>
      <button
        onClick={deleteTask}
        className="text-red-500 font-bold ml-2 hover:scale-110"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskCard;
