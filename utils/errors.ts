import axios from 'axios';

export function getErrorStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}

export const isNetworkError = (error: unknown) =>
  axios.isAxiosError(error) && !error.response;

export function loginErrorMessage(error: unknown): string {
  const status = getErrorStatus(error);
  if (status === 401 || status === 403 || status === 404) return 'Usuário ou senha inválidos.';
  if (isNetworkError(error)) return 'Não foi possível conectar ao serviço. Verifique sua internet e tente de novo.';
  return 'Não foi possível entrar. Tente novamente.';
}

export function registerErrorMessage(error: unknown): string {
  const status = getErrorStatus(error);
  if (status === 409) return 'Esse usuário já existe.';
  if (status && status >= 400 && status < 500) return 'Dados inválidos ou usuário já cadastrado.';
  if (isNetworkError(error)) return 'Não foi possível conectar ao serviço. Verifique sua internet e tente de novo.';
  return 'Não foi possível criar a conta. Tente novamente.';
}
