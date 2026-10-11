"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { resetPassword } from "@/services/auth.service";
import { resetPasswordSchema } from "@/lib/validation";
import { toast } from "sonner";
import Link from "next/link";

function ResetPasswordForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    
    // URL'den gelen token ve email bilgilerini al
    const token = searchParams.get("token");
    const emailFromUrl = searchParams.get("email");

    const [form, setForm] = useState({
        email: emailFromUrl || "",
        password: "",
        password_confirmation: "",
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!token) {
            toast.error("Geçersiz veya süresi dolmuş sıfırlama bağlantısı.");
        }
    }, [token]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!token) {
            toast.error("Geçersiz veya süresi dolmuş sıfırlama bağlantısı.");
            return;
        }

        const result = resetPasswordSchema.safeParse(form);
        if (!result.success) {
            result.error.errors.forEach((err) => toast.error(err.message));
            return;
        }

        setLoading(true);
        try {
            const payload = { ...form, token };
            const res = await resetPassword(payload);
            toast.success(res.message || "Şifreniz başarıyla güncellendi.");
            router.push("/login");
        } catch {
            // Hata axios interceptor'da toast ile gösterildi
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center p-4">
            {/* Arka plan glow efekti */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-green-600/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl" />
            </div>

            <div className="relative w-full max-w-md">
                {/* Logo/Başlık */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-green-600 mb-4 shadow-lg shadow-green-600/30">
                        <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Yeni Şifre Belirle</h1>
                    <p className="text-zinc-400 mt-2">Lütfen yeni şifrenizi girin.</p>
                </div>

                {/* Kart */}
                <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/60 rounded-2xl p-8 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">
                                E-posta
                            </label>
                            <input
                                type="email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                placeholder="ornek@mail.com"
                                className="w-full bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                required
                            />
                        </div>

                        {/* Yeni Şifre */}
                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">
                                Yeni Şifre
                            </label>
                            <input
                                type="password"
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                placeholder="En az 8 karakter"
                                className="w-full bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                required
                            />
                        </div>

                        {/* Yeni Şifre Tekrar */}
                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">
                                Yeni Şifre (Tekrar)
                            </label>
                            <input
                                type="password"
                                value={form.password_confirmation}
                                onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })}
                                placeholder="••••••••"
                                className="w-full bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                required
                            />
                        </div>

                        {/* Buton */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-green-600/20 hover:shadow-green-500/30 mt-2"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                    </svg>
                                    Güncelleniyor...
                                </span>
                            ) : "Şifremi Güncelle"}
                        </button>
                    </form>
                </div>

                {/* Login linki */}
                <p className="text-center text-zinc-500 text-sm mt-6">
                    Şifrenizi hatırladınız mı?{" "}
                    <Link href="/login" className="text-green-400 hover:text-green-300 font-medium transition-colors">
                        Giriş yapın
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<div>Yükleniyor...</div>}>
            <ResetPasswordForm />
        </Suspense>
    );
}
