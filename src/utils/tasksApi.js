import { apiRequest } from "./api";

// Saare tasks lao
export async function fetchTasks() {
  const data = await apiRequest("/api/tasks");
  return data || [];
}

// Naya task banao (backend id ke saath wapas deta hai)
export async function createTask(task) {
  return await apiRequest("/api/tasks", "POST", task);
}

// Task update karo (title ya completed badalne ke liye)
export async function updateTask(id, task) {
  return await apiRequest("/api/tasks/" + id, "PUT", task);
}

// Task delete karo
export async function removeTask(id) {
  await apiRequest("/api/tasks/" + id, "DELETE");
}