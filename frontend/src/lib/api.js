"use client";

import axios from "axios";
import { clearAccessToken, getAccessToken, saveAccessToken } from "./storage";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const apiBaseUrl = `${apiUrl.replace(/\/+$/, "")}/api`;

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshPromise = null;

export function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(`${apiBaseUrl}/refresh-token`, {}, { withCredentials: true })
      .then((response) => {
        const token = response.data?.data?.accessToken;
        if (!token || !saveAccessToken(token)) {
          throw new Error("Unable to save the refreshed access token.");
        }
        return token;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const authEndpoint = /\/(login|register|refresh-token)(?:\?|$)/.test(originalRequest?.url || "");

    if (error.response?.status !== 401 || !originalRequest || originalRequest._retry || authEndpoint) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;
    try {
      const token = await refreshAccessToken();
      originalRequest.headers = {
        ...originalRequest.headers,
        Authorization: ["Bearer", token].join(" "),
      };
      return api(originalRequest);
    } catch (refreshError) {
      clearAccessToken();
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("mini-chat:auth-expired"));
      }
      return Promise.reject(refreshError);
    }
  },
);

export default api;
