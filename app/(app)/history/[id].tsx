import { WalkDetails, walkDetailsTitle } from '@/components/history/WalkDetails';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { StateMessage } from '@/components/ui/StateMessage';
import { useIsWeb } from '@/hooks/useIsWeb';
import { useWalk } from '@/hooks/useWalks';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert } from 'react-native';

export default function WalkDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const isWeb = useIsWeb();
  const { walk, loading, error, reload, remove } = useWalk(id);

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/history'));

  const onDelete = async () => {
    try {
      await remove();
      goBack();
    } catch {
      Alert.alert('Erro', 'Não foi possível excluir a caminhada.');
    }
  };

  return (
    <ScreenContainer title={walkDetailsTitle(walk, isWeb)} onBack={goBack}>
      <StateMessage loading={loading} error={error} onRetry={reload} />
      {walk && <WalkDetails walk={walk} onDelete={onDelete} />}
    </ScreenContainer>
  );
}
