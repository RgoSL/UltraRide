import { MobileHome } from '@/components/mobile/MobileHome';
import { WebDashboard } from '@/components/web/WebDashboard';
import { useIsWeb } from '@/hooks/useIsWeb';

// Celular: Início (components/mobile) · web: Dashboard (components/web)
export default function HomeScreen() {
  return useIsWeb() ? <WebDashboard /> : <MobileHome />;
}
