import "./App.css";
import React from "react";
import { useState, useEffect } from "react";
import Board from "./components/Board";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved
      ? JSON.parse(saved)
      : {
          todo: [],
          inProgress: [],
          done: [],
        };
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">My Trello Board</h1>
      <Board tasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default App;
