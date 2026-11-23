import type { AuthRequest, CreateUserRequest, LoginResponse, UserResponse } from '@/types/api';
import axios from 'axios';

const base = process.env.EXPO_PUBLIC_LOCAL_API_URL;

const api = axios.create({
  baseURL: `${base}/fatec/login/v1`,
  timeout: 40000, 
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// Rota de Cadastro
export async function register(data: CreateUserRequest): Promise<UserResponse> {
  const response = await api.post<UserResponse>('/create', data);
  return response.data;
}

// Rota de Login
export async function login(data: AuthRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth', data);
  return response.data;
}