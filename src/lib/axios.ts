import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Backend B03 formatı: { error: { message, fields } } → onu çıkar.
    // response yoksa (ağ hatası / backend kapalı) genel mesaja düş.
    const apiError = error.response?.data?.error ?? {
      message: "Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.",
    };
    return Promise.reject(apiError);
  }
);
