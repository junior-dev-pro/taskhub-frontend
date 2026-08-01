"use client";
import { useState } from "react";
import { Card, Button } from "@heroui/react";
import { useDeleteUser, useUpdateUser } from "@/hooks/useUsers";
import type { UserFormData } from "@/types/user";

type UserCardProps = {
  id: number;
  name: string;
  role: string;
  email: string;
};

export default function UserCard({ id, name, role, email }: UserCardProps) {
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser(); const { mutate: updateUser, isPending: isUpdating } = useUpdateUser();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(name);
  const [editRole, setEditRole] = useState(role);
  const [editEmail, setEditEmail] = useState(email);
  const handleDelete = () => {
    if (confirm(`"${name}" kullanıcısını silmek istediğine emin misin?`)) {
      // Silme mutation'ına sadece id gönderiyoruz
      deleteUser(id);
    }
  };
  const handleEdit = () => {
    // Kartı düzenleme moduna alıyoruz
    setIsEditing(true);
  };
  const handleCancel = () => {
    setEditName(name);
    setEditRole(role);
    setEditEmail(email);
    setIsEditing(false);
  };
  const handleSave = () => {
    const body: UserFormData = {
      name: editName,
      role: editRole,
      email: editEmail,
    };
    updateUser({ id, body, }, { onSuccess: () => { setIsEditing(false); }, });
  };
  return (
    <Card className="w-[320px] p-6 bg-zinc-900 border border-zinc-800 shadow-2xl hover:scale-105 hover:border-cyan-500 transition-all duration-300 rounded-2xl">
      {isEditing ? (
        // Düzenleme modu açıksa inputları gösteriyoruz
        <div className="flex flex-col gap-4">
          <input
            value={editName}
            onChange={(event) => setEditName(event.target.value)}
            placeholder="İsim"
            className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white outline-none"
          />

          <input
            value={editRole}
            onChange={(event) => setEditRole(event.target.value)}
            placeholder="Rol"
            className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white outline-none"
          />

          <input
            value={editEmail}
            onChange={(event) => setEditEmail(event.target.value)}
            placeholder="Email"
            className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white outline-none"
          />

          <div className="flex gap-3">
            <Button
              className="bg-cyan-500 text-black font-medium"
              isDisabled={isUpdating}
              onPress={handleSave}
            >
              {isUpdating ? "Kaydediliyor..." : "Kaydet"}
            </Button>

            <Button
              className="border border-zinc-600 text-white"
              isDisabled={isUpdating}
              onPress={handleCancel}
            >
              İptal
            </Button>
          </div>
        </div>
      ) : (
        // Normal mod açıksa kullanıcı bilgilerini gösteriyoruz
        <>
          <h2 className="text-2xl font-bold text-white">{name}</h2>

          <p className="mt-2 text-cyan-400 font-medium">{role}</p>

          <p className="mt-4 text-zinc-400 text-sm">{email}</p>

          <div className="mt-4 flex gap-3">
            <Button
              className="bg-cyan-500 text-black font-medium"
              onPress={handleEdit}
            >
              Düzenle
            </Button>

            <Button
              className="border border-red-500 text-red-400"
              isDisabled={isDeleting}
              onPress={handleDelete}
            >
              {isDeleting ? "Siliniyor..." : "Sil"}
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}
