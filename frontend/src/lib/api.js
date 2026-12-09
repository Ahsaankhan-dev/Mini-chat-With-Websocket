"use client";

import axios from "axios";
import { getAccessToken } from "./storage";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: `${apiUrl.replace(/\/+$/, "")}/api`,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
