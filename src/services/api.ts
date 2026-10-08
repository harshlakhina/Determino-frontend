import { ROUTES } from "@/common/constants/routes";
import { logoutRequest } from "@/modules/auth/slice";
import { store } from "@/store/store";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = store.getState().auth?.user?.accessToken;

  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      store.dispatch(logoutRequest());
    }

    if (status === 429) {
      window.location.href = ROUTES.tooManyRequests;
    }
    return Promise.reject(error);
  },
);

export default api;
