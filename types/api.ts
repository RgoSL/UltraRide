// API do Kleber
export type AuthRequest = { username: string; password: string };

export type CreateUserRequest = {
  username: string;
  password: string;
  email: string;
  cep: string;
};

export type LoginResponse = {
  userId: string;
  username: string;
  roles: string[];
};

export type UserResponse = {
  id: string;
  username: string;
  email: string;
  cep?: string;
  roles: string[];
};