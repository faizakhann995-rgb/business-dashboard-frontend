import axios from "axios";

const API = "https://business-dashboard-backend-ix95.onrender.com";

const api = axios.create({
  baseURL: API,
});

api.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default api;