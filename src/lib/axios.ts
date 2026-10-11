import axios from "axios";
import { toast } from "sonner";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Her istekte token'ı otomatik ekle
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data;

    // 401 → token geçersiz/süresi dolmuş, login'e yönlendir
    if (error.response?.status === 401) {
      localStorage.removeItem("auth_token");
      window.location.href = "/login";
      return Promise.reject({ message: "Oturum süreniz doldu." });
    }

    // Custom backend formatı: { error: { message, fields: { field: "mesaj" } } }
    if (data?.error?.fields) {
      const firstError = Object.values(data.error.fields as Record<string, string>)[0];
      toast.error(firstError);
      return Promise.reject({ message: firstError });
    }

    // Custom backend genel hata: { error: { message } }
    if (data?.error?.message) {
      toast.error(data.error.message);
      return Promise.reject({ message: data.error.message });
    }

    // Laravel standart validasyon: { errors: { field: ["mesaj"] } }
    if (data?.errors) {
      const firstError = Object.values(data.errors as Record<string, string[]>)[0][0];
      toast.error(firstError);
      return Promise.reject({ message: firstError });
    }

    // Genel mesaj
    if (data?.message) {
      toast.error(data.message);
      return Promise.reject({ message: data.message });
    }

    toast.error("Beklenmeyen bir hata oluştu.");
    return Promise.reject({ message: "Beklenmeyen bir hata oluştu." });
  }
);

