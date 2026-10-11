"use client";

import { useState } from "react";
import { forgotPassword } from "@/services/auth.service";
import { forgotPasswordSchema } from "@/lib/validation";
import { toast } from "sonner";
import Link from "next/link";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const result = forgotPasswordSchema.safeParse({ email });
        if (!result.success) {
            result.error.errors.forEach((err) => toast.error(err.message));
            return;
        }

        setLoading(true);
        try {
            const res = await forgotPassword(email);
            toast.success(res.message || "Sıfırlama bağlantısı gönderildi.");
            setIsSent(true);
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
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
            </div>

            <div className="relative w-full max-w-md">
                {/* Logo/Başlık */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-600 mb-4 shadow-lg shadow-amber-600/30">
                        <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Şifremi Unuttum</h1>
                    <p className="text-zinc-400 mt-2">E-posta adresinizi girin, sıfırlama bağlantısı gönderelim.</p>
                </div>

                {/* Kart */}
                <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/60 rounded-2xl p-8 shadow-2xl">
                    {isSent ? (
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/10 mb-4">
                                <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-white mb-2">E-postanızı Kontrol Edin</h3>
                            <p className="text-zinc-400 text-sm mb-6">
                                <strong>{email}</strong> adresine şifre sıfırlama bağlantısı gönderdik. Lütfen gelen kutunuzu kontrol edin.
                            </p>
                            <button
                                onClick={() => setIsSent(false)}
                                className="text-amber-500 hover:text-amber-400 text-sm font-medium transition-colors"
                            >
                                Farklı bir e-posta adresi dene
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-zinc-300 mb-2">
                                    E-posta
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="ornek@mail.com"
                                    className="w-full bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                                    required
                                />
                            </div>

                            {/* Buton */}
                            <button
                                type="submit"
                                disabled={loading || !email}
                                className="w-full bg-amber-600 hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-amber-600/20 hover:shadow-amber-500/30 mt-2"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                        </svg>
                                        Gönderiliyor...
                                    </span>
                                ) : "Sıfırlama Bağlantısı Gönder"}
                            </button>
                        </form>
                    )}
                </div>

                {/* Login linki */}
                <p className="text-center text-zinc-500 text-sm mt-6">
                    Şifrenizi hatırladınız mı?{" "}
                    <Link href="/login" className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
                        Giriş yapın
                    </Link>
                </p>
            </div>
        </div>
    );
}
