import { useEffect, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "./api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function refreshTasks() {
    try {
      setError("");
      setTasks(await getTasks());
    } catch (err) {
      setError(`${err.message}. Make sure the backend is running on port 5000.`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshTasks();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    try {
      const task = await createTask(title.trim());
      setTasks((current) => [...current, task]);
      setTitle("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(task) {
    try {
      const updated = await updateTask(task.id, { completed: !task.completed });
      setTasks((current) => current.map((item) => item.id === task.id ? updated : item));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="page-shell">
      <section className="app-card">
        <header className="header">
          <div className="logo-mark">T</div>
          <div>
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>TaskFlow</h1>
            <p className="subtitle">Make progress, one task at a time.</p>
          </div>
        </header>

        <section className="summary" aria-label="Task summary">
          <div><strong>{tasks.length}</strong><span>Total tasks</span></div>
          <div><strong>{completedCount}</strong><span>Completed</span></div>
          <div><strong>{tasks.length - completedCount}</strong><span>Remaining</span></div>
        </section>

        <form className="task-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="task-title">New task</label>
          <input
            id="task-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What needs to get done?"
            aria-label="New task"
          />
          <button type="submit" disabled={!title.trim()}>Add task</button>
        </form>

        {error && <p className="error" role="alert">{error}</p>}

        <div className="list-heading">
          <h2>Your tasks</h2>
          <span>{tasks.length} {tasks.length === 1 ? "item" : "items"}</span>
        </div>

        {loading ? (
          <p className="empty-state">Loading tasks…</p>
        ) : tasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Add your first task above.</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li className={`task-item ${task.completed ? "is-complete" : ""}`} key={task.id}>
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggle(task)}
                    aria-label={`Mark ${task.title} as completed`}
                  />
                  <span>{task.title}</span>
                </label>
                <button className="delete-button" onClick={() => handleDelete(task.id)} aria-label={`Delete ${task.title}`}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
        <footer>TaskFlow · Built for learning and shipping</footer>
      </section>
    </main>
  );
}
