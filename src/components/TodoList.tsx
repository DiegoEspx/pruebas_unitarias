import { useState } from "react";

type Task = { id: number; text: string };

export default function TodoList() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = () => {
    const text = input.trim();
    if (!text) return; // no agregar vacíos
    setTasks((prev) => [...prev, { id: Date.now(), text }]);
    setInput("");
  };

  const removeTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="text-white">
      <h1>Lista de Tareas</h1>

      <label htmlFor="new-task">Nueva tarea</label>
      <input
        id="new-task"
        aria-label="Nueva tarea"
        className="text-white bg-red-700 rounded-full"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>Agregar</button>

      {tasks.length === 0 ? (
        <p data-testid="empty-state">No hay tareas</p>
      ) : (
        <ul aria-label="Lista de tareas">
          {tasks.map((task) => (
            <li key={task.id}>
              {task.text}{" "}
              <button aria-label={`Eliminar ${task.text}`} onClick={() => removeTask(task.id)}>
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
