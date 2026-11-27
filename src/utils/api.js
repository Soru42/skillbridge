import { removeUser } from "./storage";

// Backend ka address .env file se aata hai
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";

const TOKEN_KEY = "skillbridgetoken";

// ---------- Token functions ----------
export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// ---------- Main helper ----------
// Use: await apiRequest("/api/tasks")
//      await apiRequest("/api/tasks", "POST", { title: "Learn React" })
export async function apiRequest(path, method = "GET", body = null) {
  const headers = { "Content-Type": "application/json" };

  // Agar user login hai to token header mein bhejo
  const token = getToken();
  if (token) {
    headers.Authorization = "Bearer " + token;
  }

  const options = { method: method, headers: headers };
  if (body) {
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(BASE_URL + path, options);
  } catch (error) {
    // Server band hai ya internet nahi hai
    throw new Error("Cannot connect to the server. Please try again.");
  }

  // DELETE ka response khaali ho sakta hai, isliye pehle text lete hain
  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (error) {
    data = null; // server ne JSON nahi bheja (jaise HTML error page)
  }

  // Token expire ya galat: login page par bhejo
  // (/api/auth par nahi, kyunki wahan 401 ka matlab galat password ho sakta hai)
  if (response.status === 401 && !path.startsWith("/api/auth")) {
    removeToken();
    removeUser();
    window.location.href = "/login";
    throw new Error("Session expired. Please log in again.");
  }

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) || "Something went wrong.";
    throw new Error(message);
  }

  return data;
}