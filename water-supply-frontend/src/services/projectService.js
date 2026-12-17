import axios from "axios";

// All React requests to the Spring Boot ProjectController go through this client.
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/projects",
  headers: { "Content-Type": "application/json" }
});

export async function getAllProjects() {
  const response = await API.get("");
  return response.data;
}

export async function getDashboardSummary() {
  const response = await API.get("/summary");
  return response.data;
}

export async function createProject(project) {
  const response = await API.post("", project);
  return response.data;
}

export async function updateProject(id, project) {
  const response = await API.put(`/${id}`, project);
  return response.data;
}

export async function removeProject(id) {
  await API.delete(`/${id}`);
}
