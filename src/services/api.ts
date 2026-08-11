import { logoutRequest } from "@/modules/auth/loginSlice";
import { store } from "@/store/store";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(logoutRequest());
    }

    return Promise.reject(error);
  },
);

export default api;
