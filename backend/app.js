const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];
let nextId = 1;

app.get("/api/health", (req, res) => {
  res.json({ status: "success", message: "TaskFlow backend is running" });
});

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const title = typeof req.body.title === "string" ? req.body.title.trim() : "";

  if (!title) {
    return res.status(400).json({ message: "Task title is required" });
  }

  const task = { id: nextId++, title, completed: false };
  tasks.push(task);
  return res.status(201).json(task);
});

app.patch("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (typeof req.body.completed === "boolean") {
    task.completed = req.body.completed;
  }
  if (typeof req.body.title === "string" && req.body.title.trim()) {
    task.title = req.body.title.trim();
  }

  return res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const originalLength = tasks.length;
  tasks = tasks.filter((item) => item.id !== id);

  if (tasks.length === originalLength) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.status(204).send();
});

// Reset in-memory state between tests; not exposed as an HTTP endpoint.
function resetTasks() {
  tasks = [];
  nextId = 1;
}

module.exports = { app, resetTasks };
