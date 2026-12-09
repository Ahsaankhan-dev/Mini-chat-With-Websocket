import api from "@/lib/api";

export async function loginRequest(credentials) {
  const response = await api.post("/login", credentials);
  return response.data.data;
}

export async function registerRequest(details) {
  const response = await api.post("/register", details);
  return response.data.data;
}

export async function getCurrentUser() {
  const response = await api.get("/me");
  return response.data.data;
}

export async function logoutRequest() {
  await api.post("/logout");
}

export function getAuthError(error, fallback) {
  return error.response?.data?.message || error.message || fallback;
}
