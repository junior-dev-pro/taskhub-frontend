"use client";

import { useState } from "react";
import { useDeleteUser, useUpdateUser } from "@/hooks/useUsers";
import type { UserFormData } from "@/types/user";

type UserCardProps = {
  id: number;
  name: string;
  role: string;
  email: string;
};

const roleColors: Record<string, string> = {
  admin: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  user: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  manager: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

export default function UserCard({ id, name, role, email }: UserCardProps) {
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser();
  const { mutate: updateUser, isPending: isUpdating } = useUpdateUser();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(name);
  const [editRole, setEditRole] = useState(role);
  const [editEmail, setEditEmail] = useState(email);

  const initials = name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const roleClass = roleColors[role?.toLowerCase()] ?? "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";

  const handleDelete = () => {
    if (confirm(`"${name}" kullanıcısını silmek istediğine emin misin?`)) {
      deleteUser(id);
    }
  };

  const handleSave = () => {
    const body: UserFormData = { name: editName, role: editRole, email: editEmail };
    updateUser({ id, body }, { onSuccess: () => setIsEditing(false) });
  };

  const handleCancel = () => {
    setEditName(name);
    setEditRole(role);
    setEditEmail(email);
    setIsEditing(false);
  };

  return (
    <div className="w-[300px] bg-zinc-900/60 backdrop-blur-sm border border-zinc-800/60 rounded-2xl p-6 hover:border-zinc-700/60 hover:bg-zinc-900/80 transition-all duration-300 group shadow-xl hover:shadow-2xl hover:-translate-y-1">
      {isEditing ? (
        /* Düzenleme Modu */
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Düzenle</p>

          <input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Ad Soyad"
            className="w-full bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <input
            value={editRole}
            onChange={(e) => setEditRole(e.target.value)}
            placeholder="Rol"
            className="w-full bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <input
            value={editEmail}
            onChange={(e) => setEditEmail(e.target.value)}
            placeholder="E-posta"
            className="w-full bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />

          <div className="flex gap-2 pt-1">
            <button
              onClick={handleSave}
              disabled={isUpdating}
              className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-medium py-2 rounded-xl transition-all"
            >
              {isUpdating ? "Kaydediliyor..." : "Kaydet"}
            </button>
            <button
              onClick={handleCancel}
              disabled={isUpdating}
              className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-medium py-2 rounded-xl transition-all"
            >
              İptal
            </button>
          </div>
        </div>
      ) : (
        /* Normal Mod */
        <>
          {/* Avatar + Bilgi */}
          <div className="flex items-start gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-lg shadow-blue-500/20">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-white font-semibold text-base truncate">{name}</h2>
              <p className="text-zinc-500 text-xs truncate mt-0.5">{email}</p>
            </div>
          </div>

          {/* Rol Badge */}
          <div className="mb-5">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-medium ${roleClass}`}>
              {role}
            </span>
          </div>

          {/* Aksiyonlar */}
          <div className="flex gap-2 border-t border-zinc-800/60 pt-4">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 text-zinc-400 hover:text-white bg-zinc-800/50 hover:bg-zinc-700/60 text-sm py-2 rounded-xl transition-all font-medium"
            >
              Düzenle
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex-1 text-red-400 hover:text-red-300 bg-red-500/5 hover:bg-red-500/10 border border-red-500/20 hover:border-red-500/40 text-sm py-2 rounded-xl transition-all font-medium disabled:opacity-50"
            >
              {isDeleting ? "Siliniyor..." : "Sil"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
