import { api } from "@/lib/axios";
import type { AuthResponse, LoginCredentials, RegisterCredentials } from "@/types/auth";

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/login", credentials);
    return data;
};

export const register = async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/register", credentials);
    return data;
};

export const logout = async (): Promise<void> => {
    await api.post("/auth/logout");
};

export const getMe = async () => {
    const { data } = await api.get("/auth/me");
    return data;
};

export const forgotPassword = async (email: string): Promise<{ message: string }> => {
    const { data } = await api.post<{ message: string }>("/auth/forgot-password", { email });
    return data;
};

export const resetPassword = async (payload: any): Promise<{ message: string }> => {
    const { data } = await api.post<{ message: string }>("/auth/reset-password", payload);
    return data;
};
