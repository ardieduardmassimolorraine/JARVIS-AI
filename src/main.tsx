import { useEffect, useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";

type Task = { id: string; title: string; done: boolean };
const KEY = "nexus.tasks";
const load = (): Task[] => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Task[]; } catch { return []; }
};

function App() {
  const [tasks, setTasks] = useState(load);
  const [title, setTitle] = useState("");
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(tasks)), [tasks]);
  const add = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setTasks([...tasks, { id: crypto.randomUUID(), title: title.trim(), done: false }]);
    setTitle("");
  };
  return (
    <main>
      <h1>NEXUS AI</h1>
      <p>ATLAS COMPANY. {tasks.filter(t => !t.done).length} tareas pendientes.</p>
      <form onSubmit={add}>
        <input aria-label="Nueva tarea" placeholder="Nueva tarea" value={title} onChange={e => setTitle(e.target.value)} />
        <button>Añadir tarea</button>
      </form>
      <ul>{tasks.map(t => (
        <li key={t.id}>
          <input type="checkbox" checked={t.done} aria-label={t.title}
            onChange={() => setTasks(tasks.map(x => x.id === t.id ? { ...x, done: !x.done } : x))} />
          <span className={t.done ? "done" : ""}>{t.title}</span>
          <button onClick={() => setTasks(tasks.filter(x => x.id !== t.id))}>Eliminar</button>
        </li>))}
      </ul>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
