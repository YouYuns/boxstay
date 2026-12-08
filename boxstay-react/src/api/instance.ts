import axios from "axios";
import type { AxiosInstance } from "axios";

const instance: AxiosInstance = axios.create({
  baseURL: (import.meta.env.VITE_PUBLIC_BASE_URL as string) || "",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default instance;
