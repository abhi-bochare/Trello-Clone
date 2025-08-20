import React, { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

const Column = ({ title, columnId, tasks, setTasks }) => {
  const [newTask, setNewTask] = useState("");
  const { setNodeRef } = useDroppable({ id: columnId });

  const addTask = () => {
    if (!newTask.trim()) return;
    const task = { id: Date.now().toString(), title: newTask, description: "" };
    setTasks((prev) => ({
      ...prev,
      [columnId]: [...prev[columnId], task],
    }));
    setNewTask("");
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <h2 className="text-lg font-bold mb-3">{title}</h2>

      {columnId === "todo" && (
        <div className="flex mb-3">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="New Task..."
            className="flex-1 border px-2 py-1 rounded mr-2"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Add
          </button>
        </div>
      )}

      <SortableContext
        id={columnId}
        items={tasks.map((_, index) => `${columnId}:${index}`)}
        strategy={verticalListSortingStrategy}
      >
        <div ref={setNodeRef} className="flex-1 min-h-[100px]">
          {tasks.map((task, index) => (
            <TaskCard
              key={task.id}
              task={task}
              index={index}
              columnId={columnId}
              setTasks={setTasks}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

export default Column;
