import { api } from "@/lib/axios";
import type { User } from "@/types/user";

export const getUsers = async (): Promise<User[]> => {
  const { data } = await api.get<any>("/users");
  return Array.isArray(data) ? data : (data?.data ?? []);
};

export const createUser = async (body: Omit<User, "id">): Promise<User> => {
  const { data } = await api.post<any>("/users", body);
  return data?.data ?? data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await api.delete(`/users/${id}`);
};

export const updateUser = async (id: number, body: Omit<User, "id">): Promise<User> => {
  const { data } = await api.put<any>(`/users/${id}`, body);
  return data?.data ?? data;
};

