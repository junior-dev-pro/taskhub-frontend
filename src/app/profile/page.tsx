"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "next/navigation";
import Link from "next/link";

function ProfileContent() {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.push("/login");
    };

    const joinDate = user?.created_at
        ? new Date(user.created_at).toLocaleDateString("tr-TR", {
            day: "numeric", month: "long", year: "numeric",
        })
        : "-";

    const initials = user?.name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/5 rounded-full blur-3xl" />
            </div>

            {/* Navbar */}
            <nav className="relative border-b border-zinc-800/60 px-8 py-4">
                <div className="max-w-2xl mx-auto flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Ana Sayfa
                    </Link>
                    <span className="text-zinc-600 text-sm">Profil</span>
                </div>
            </nav>

            <main className="relative max-w-2xl mx-auto px-8 py-12">
                {/* Avatar + İsim */}
                <div className="flex flex-col items-center text-center mb-10">
                    <div className="relative mb-4">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-xl shadow-blue-500/20">
                            {initials}
                        </div>
                        <div className="absolute inset-0 rounded-full ring-2 ring-blue-500/30 ring-offset-2 ring-offset-zinc-950" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
                    <p className="text-zinc-400 text-sm mt-1">{user?.email}</p>
                </div>

                {/* Bilgi Kartı */}
                <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/60 rounded-2xl overflow-hidden shadow-2xl">
                    <div className="px-6 py-4 border-b border-zinc-800/60">
                        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Hesap Bilgileri</h2>
                    </div>

                    <div className="divide-y divide-zinc-800/60">
                        {[
                            { label: "Ad Soyad", value: user?.name },
                            { label: "E-posta", value: user?.email },
                            { label: "Üyelik Tarihi", value: joinDate },
                            { label: "Kullanıcı ID", value: `#${user?.id}`, mono: true },
                        ].map((item) => (
                            <div key={item.label} className="flex items-center justify-between px-6 py-4">
                                <span className="text-zinc-400 text-sm">{item.label}</span>
                                <span className={`text-sm font-medium ${item.mono ? "text-zinc-500 font-mono" : "text-white"}`}>
                                    {item.value}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Çıkış */}
                <button
                    onClick={handleLogout}
                    className="w-full mt-6 bg-zinc-900/60 hover:bg-red-600/10 border border-zinc-800/60 hover:border-red-500/50 text-zinc-400 hover:text-red-400 font-medium py-3 rounded-2xl transition-all duration-200 text-sm"
                >
                    Çıkış Yap
                </button>
            </main>
        </div>
    );
}

export default function ProfilePage() {
    return (
        <ProtectedRoute>
            <ProfileContent />
        </ProtectedRoute>
    );
}
