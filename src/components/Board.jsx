import React from "react";
import { DndContext, closestCorners } from "@dnd-kit/core";
import Column from "./Column";

const Board = ({ tasks, setTasks }) => {
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const [fromColumn, fromIndex] = active.id.split(":");
    const [toColumn] = over.id.split(":");

    if (fromColumn === toColumn && active.id === over.id) return;

    const task = tasks[fromColumn][fromIndex];

    const updatedSource = [...tasks[fromColumn]];
    updatedSource.splice(fromIndex, 1);

    const updatedDest = [...tasks[toColumn]];
    updatedDest.splice(0, 0, task);

    setTasks({
      ...tasks,
      [fromColumn]: updatedSource,
      [toColumn]: updatedDest,
    });
  };

  return (
    <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Column
          title="To-Do"
          columnId="todo"
          tasks={tasks.todo}
          setTasks={setTasks}
        />
        <Column
          title="In Progress"
          columnId="inProgress"
          tasks={tasks.inProgress}
          setTasks={setTasks}
        />
        <Column
          title="Done"
          columnId="done"
          tasks={tasks.done}
          setTasks={setTasks}
        />
      </div>
    </DndContext>
  );
};

export default Board;
