import { apiRequest } from "./api";

// Saare saved jobs lao
export async function fetchSavedJobs() {
  const data = await apiRequest("/api/saved-jobs");
  return data || [];
}

// Ek naya job save karo (backend naya job wapas deta hai, id ke saath)
export async function createSavedJob(job) {
  return await apiRequest("/api/saved-jobs", "POST", job);
}

// Ek job delete karo
export async function removeSavedJob(id) {
  await apiRequest("/api/saved-jobs/" + id, "DELETE");
}