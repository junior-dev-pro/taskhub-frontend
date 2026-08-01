"use client";

import UserCard from "@/components/UserCard";
import UserCardSkeleton from "@/components/UserCardSkeleton";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import CreateUserModal from "@/components/CreateUserModal";

import { useUsers } from "@/hooks/useUsers";

export default function Home() {
  const { data: users, isLoading, isError } = useUsers();

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black px-8 py-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-3 text-4xl font-bold text-white">
            Team Members
          </h1>

          <p className="mb-10 text-zinc-400">
            Kullanıcılar yükleniyor...
          </p>

          <div className="flex flex-wrap gap-8">
            <UserCardSkeleton />
            <UserCardSkeleton />
            <UserCardSkeleton />
          </div>
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-black px-8 py-16">
        <div className="mx-auto max-w-6xl">
          <ErrorState
            title="Kullanıcılar yüklenemedi"
            description="Bir hata oluştu. Lütfen daha sonra tekrar deneyin."
          />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-3 text-4xl font-bold text-white">
          Team Members
        </h1>

        <p className="mb-10 text-zinc-400">
          React Query ile yönetilen kullanıcı kartları.
        </p>

        <div className="mb-8">
          <CreateUserModal />
        </div>

        {users && users.length > 0 ? (
          <div className="flex flex-wrap gap-8">
            {users.map((user) => (
              <UserCard
                key={user.id}
                id={user.id}
                name={user.name}
                role={user.role}
                email={user.email}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Kullanıcı bulunamadı"
            description="Şu anda gösterilecek kullanıcı yok."
          />
        )}
      </div>
    </main>
  );
} 