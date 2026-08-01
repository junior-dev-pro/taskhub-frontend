export type User = {
    id: number;
    name: string;
    role: string;
    email: string;
};
export type UserFormData = Omit<User, "id">;
export type UpdateUserPayload = {
    id: number;
    body: UserFormData;
};
export type ApiError = {
    message: string;
    fields?: Record<string, string>;
};
