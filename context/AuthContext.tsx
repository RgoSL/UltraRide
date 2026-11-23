import type { User } from '@/types/user';
import { DEFAULT_CEP } from '@/constants/defaults';
import * as authService from '@/integration/authIntegration';
import { storage } from '@/integration/storage';
import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

type RegisterData = { username: string; email: string; password: string };

type AuthContextValue = {
  user: User | null;
  /** true enquanto o app restaura o usuário salvo. */
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Ao abrir o app: usuário salvo → (app); senão → (auth)
  useEffect(() => {
    (async () => {
      try {
        setUser(await storage.getUser());
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    // 200 = o servidor aceitou e já gravou o cookie de sessão (o navegador/sistema cuida dele).
    const response = await authService.login({ username, password });
    const nextUser: User = { id: response.username };
    await storage.setUser(nextUser);
    setUser(nextUser);
  }, []);

  const register = useCallback(
    async ({ username, email, password }: RegisterData) => {
      await authService.register({ username, email, password, cep: DEFAULT_CEP });
      // O cadastro não abre sessão: faz o login em seguida.
      await login(username, password);
    },
    [login],
  );

  const logout = useCallback(async () => {
    await storage.clearSession();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
