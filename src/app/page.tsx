"use client";

import UserCard from "@/components/UserCard";
import UserCardSkeleton from "@/components/UserCardSkeleton";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import CreateUserModal from "@/components/CreateUserModal";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/providers/AuthProvider";
import { useUsers } from "@/hooks/useUsers";
import { useRouter } from "next/navigation";
import Link from "next/link";

function HomeContent() {
  const { data: users, isLoading, isError } = useUsers();
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
      {/* Arka plan glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -left-60 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -right-60 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="relative border-b border-zinc-800/60 px-8 py-4 backdrop-blur-sm sticky top-0 z-10 bg-zinc-950/50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="text-white font-semibold">TaskHub</span>
          </div>

          {/* Sağ taraf */}
          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-zinc-800/60 transition-colors group"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                {initials}
              </div>
              <span className="text-zinc-300 text-sm group-hover:text-white transition-colors">{user?.name}</span>
            </Link>
            <button
              onClick={handleLogout}
              className="text-zinc-500 hover:text-zinc-300 text-sm px-3 py-1.5 rounded-xl hover:bg-zinc-800/60 transition-all"
            >
              Çıkış
            </button>
          </div>
        </div>
      </nav>

      {/* İçerik */}
      <main className="relative max-w-6xl mx-auto px-8 py-12">
        {/* Başlık */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-2">Team Members</h1>
          <p className="text-zinc-400">
            {isLoading ? "Yükleniyor..." : `${users?.length ?? 0} kullanıcı`}
          </p>
        </div>

        {/* Yeni Kullanıcı */}
        <div className="mb-8">
          <CreateUserModal />
        </div>

        {/* Kartlar */}
        {isLoading ? (
          <div className="flex flex-wrap gap-6">
            <UserCardSkeleton />
            <UserCardSkeleton />
            <UserCardSkeleton />
          </div>
        ) : isError ? (
          <ErrorState
            title="Kullanıcılar yüklenemedi"
            description="Bir hata oluştu. Lütfen daha sonra tekrar deneyin."
          />
        ) : users && users.length > 0 ? (
          <div className="flex flex-wrap gap-6">
            {users.map((u) => (
              <UserCard
                key={u.id}
                id={u.id}
                name={u.name}
                role={u.role}
                email={u.email}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Kullanıcı bulunamadı"
            description="Şu anda gösterilecek kullanıcı yok."
          />
        )}
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <ProtectedRoute>
      <HomeContent />
    </ProtectedRoute>
  );
}
