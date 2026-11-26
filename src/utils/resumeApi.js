import { apiRequest } from "./api";


export async function fetchResume() {
  const data = await apiRequest("/api/resume");
  return data || {};
}


export async function saveResumeToServer(resume) {
  return await apiRequest("/api/resume", "PUT", resume);
}