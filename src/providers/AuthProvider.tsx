"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { AuthUser } from "@/types/auth";
import { getMe, logout as logoutApi } from "@/services/auth.service";

interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    setAuth: (user: AuthUser, token: string) => void;
    logout: () => Promise<void>;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Sayfa açılınca localStorage'daki token ile kullanıcıyı getir
    useEffect(() => {
        const savedToken = localStorage.getItem("auth_token");
        if (savedToken) {
            setToken(savedToken);
            getMe()
                .then(setUser)
                .catch(() => {
                    localStorage.removeItem("auth_token");
                })
                .finally(() => setIsLoading(false));
        } else {
            setIsLoading(false);
        }
    }, []);

    const setAuth = (user: AuthUser, token: string) => {
        setUser(user);
        setToken(token);
        localStorage.setItem("auth_token", token);
    };

    const logout = async () => {
        await logoutApi();
        setUser(null);
        setToken(null);
        localStorage.removeItem("auth_token");
    };

    return (
        <AuthContext.Provider value={{ user, token, setAuth, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
