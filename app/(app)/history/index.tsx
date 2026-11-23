import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { MobileWalkList } from '@/components/mobile/MobileWalkList';
import { WebWalkList } from '@/components/web/WebWalkList';
import { useIsWeb } from '@/hooks/useIsWeb';
import { useWalks } from '@/hooks/useWalks';
import { useRouter } from 'expo-router';

export default function HistoryScreen() {
  const router = useRouter();
  const WalkList = useIsWeb() ? WebWalkList : MobileWalkList; // tabela (web) · cards por semana (celular)
  const { walks, loading, error, refresh } = useWalks();

  return (
    <ScreenContainer title="Histórico">
      <WalkList
        walks={walks}
        loading={loading}
        error={error}
        onRetry={refresh}
        onSelect={(id) => router.push({ pathname: '/history/[id]', params: { id } })}
      />
    </ScreenContainer>
  );
}
