import type { AuthRequest, CreateUserRequest, LoginResponse, UserResponse } from '@/types/api';
import axios from 'axios';

// API do professor (online). A sessão é o cookie `access_token` que o servidor devolve no login:
// o navegador (web) e o sistema (celular) guardam e reenviam o cookie sozinhos, e `withCredentials`
// liga isso. O app não lê nem guarda o token.
const base = process.env.EXPO_PUBLIC_LOCAL_API_URL ?? 'https://login-p26w.onrender.com';

const api = axios.create({
  baseURL: `${base}/fatec/login/v1`,
  timeout: 40000, // o serviço gratuito do Render pode demorar a acordar
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

/** POST /fatec/login/v1/create: cadastro. */
export async function register(data: CreateUserRequest): Promise<UserResponse> {
  const response = await api.post<UserResponse>('/create', data);
  return response.data;
}

/** POST /fatec/login/v1/auth: login. O corpo traz o usuário; a sessão vem no cookie. */
export async function login(data: AuthRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth', data);
  return response.data;
}
