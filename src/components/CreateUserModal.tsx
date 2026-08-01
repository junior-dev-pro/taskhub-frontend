"use client";

import { Button, Input } from "@heroui/react";
import { useState } from "react";
import { useCreateUser } from "@/hooks/useUsers";
import type { ApiError } from "@/types/user";

export default function CreateUserModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const { mutate: createUser, isPending } = useCreateUser();
  const [formError, setFormError] = useState<ApiError | null>(null);



  return (
    <>
      <Button variant="primary" onPress={() => setIsOpen(true)}>
        Yeni Kullanıcı Ekle
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-xl font-bold text-white">Yeni Kullanıcı</h2>
            {formError && (
              <div className="mt-4 rounded-lg border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-400">
                <p>{formError.message}</p>
                {formError.fields && (
                  <ul className="mt-1 list-disc pl-5">
                    {Object.entries(formError.fields).map(([alan, mesaj]) => (
                      <li key={alan}>{mesaj}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="mt-6 space-y-4">
              <Input
                fullWidth
                placeholder="Ad Soyad"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                fullWidth
                placeholder="Rol"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
              <Input
                fullWidth
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onPress={() => setIsOpen(false)}>
                İptal
              </Button>

              <Button
                variant="primary"
                isDisabled={isPending}
                onPress={() => {
                  setFormError(null);
                  createUser(
                    { name, role, email },
                    {
                      onSuccess: () => {
                        setName("");
                        setRole("");
                        setEmail("");
                        setIsOpen(false);
                      },
                      onError: (error) => {
                        setFormError(error as ApiError);

                      }
                    }
                  );
                }}
              >
                {isPending ? "Kaydediliyor..." : "Kaydet"}
              </Button>

            </div>
          </div>
        </div>
      )}
    </>
  );
}