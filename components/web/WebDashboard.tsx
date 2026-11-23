import { useWalks } from '@/hooks/useWalks';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { StateMessage } from '@/components/ui/StateMessage';
import { DistanceChart } from '@/components/dashboard/DistanceChart';
import { LastWalkCard } from '@/components/dashboard/LastWalkCard';
import { RecentWalks } from '@/components/dashboard/RecentWalks';
import { SummaryCards } from '@/components/dashboard/SummaryCards';

/** Dashboard (web): totais, gráfico da semana, última caminhada e recentes. */
export function WebDashboard() {
  const router = useRouter();
  const { walks, loading, error, refresh } = useWalks();
  const open = (id: string) => router.push({ pathname: '/history/[id]', params: { id } });

  return (
    <ScreenContainer>
      <StateMessage loading={loading && walks.length === 0} error={error} onRetry={refresh} />
      <View style={styles.stack}>
        <SummaryCards walks={walks} />
        <View style={styles.row}>
          <DistanceChart walks={walks} />
          <LastWalkCard walk={walks[0]} onPress={open} />
        </View>
        <RecentWalks walks={walks} onSelect={open} onSeeAll={() => router.navigate('/history')} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 20 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 20, alignItems: 'stretch' },
});
