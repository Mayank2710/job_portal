import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const rawAuth = localStorage.getItem("job_portal_auth");

  if (rawAuth) {
    try {
      const parsedAuth = JSON.parse(rawAuth);

      if (parsedAuth.token) {
        config.headers.Authorization = `Bearer ${parsedAuth.token}`;
      }
    } catch (_error) {
      localStorage.removeItem("job_portal_auth");
    }
  }

  return config;
});
