const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function getTasks() {
  const response = await fetch(`${API_BASE_URL}/api/tasks`);
  if (!response.ok) throw new Error("Could not load tasks");
  return response.json();
}

export async function createTask(title) {
  const response = await fetch(`${API_BASE_URL}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.message || "Could not create task");
  return body;
}

export async function updateTask(id, changes) {
  const response = await fetch(`${API_BASE_URL}/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.message || "Could not update task");
  return body;
}

export async function deleteTask(id) {
  const response = await fetch(`${API_BASE_URL}/api/tasks/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Could not delete task");
}
