import { MobileAuthLayout } from '@/components/mobile/MobileAuthLayout';
import { WebAuthLayout } from '@/components/web/WebAuthLayout';
import { useIsWeb } from '@/hooks/useIsWeb';
import type { ReactNode } from 'react';

type Props = {
  /** Título e subtítulo da versão web (formulário | imagem). */
  title: string;
  subtitle: string;
  /** Celular: título/subtítulo podem ser diferentes (ex.: "UltraRide"). */
  mobileTitle?: string;
  mobileSubtitle?: string;
  children: ReactNode;
};

// Escolha explícita por plataforma: web → components/web · celular → components/mobile
export function AuthLayout(props: Props) {
  return useIsWeb() ? <WebAuthLayout {...props} /> : <MobileAuthLayout {...props} />;
}
