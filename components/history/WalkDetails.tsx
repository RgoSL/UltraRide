import type { Walk } from '@/types/walk';
import { useIsWeb } from '@/hooks/useIsWeb';
import { formatDateLong, formatDateFull, formatGoal, formatTime } from '@/utils/format';
import { routeEvolution } from '@/utils/walks';
import { useMemo } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { EvolutionChart } from '@/components/walk/EvolutionChart';
import { WalkMap } from '@/integration/maps/WalkMap';
import { WalkStats } from '@/components/walk/WalkStats';

export const walkDetailsTitle = (walk: Walk | null, isWeb: boolean) =>
  !walk ? 'Caminhada' : isWeb ? `Caminhada de ${formatDateFull(walk.date)}` : formatDateLong(walk.date);

type Props = { walk: Walk; onDelete: () => void };

/** Detalhes: mobile = mapa + dados + excluir · web = mapa grande + dados + gráfico de evolução. */
export function WalkDetails({ walk, onDelete }: Props) {
  const isWeb = useIsWeb();
  const evolution = useMemo(() => routeEvolution(walk.route), [walk.route]);

  const goalRow = {
    label: 'Meta',
    value: `${formatGoal(walk.goal)} · ${walk.goalReached ? 'atingida' : 'não atingida'}`,
    highlight: walk.goalReached,
  };

  if (isWeb) {
    const endIso = new Date(new Date(walk.date).getTime() + walk.duration * 1000).toISOString();
    return (
      <View style={styles.web}>
        <View style={styles.webRow}>
          <View style={styles.webMap}>
            <WalkMap route={walk.route} height={340} />
          </View>
          <View style={styles.webStats}>
            <WalkStats
              distance={walk.distance}
              duration={walk.duration}
              pace={walk.pace}
              extraRows={[
                { label: 'Início', value: formatTime(walk.date) },
                { label: 'Fim', value: formatTime(endIso) },
                goalRow,
              ]}
            />
          </View>
        </View>
        <EvolutionChart distance={evolution.distance} pace={evolution.pace} />
      </View>
    );
  }

  const confirmDelete = () =>
    Alert.alert('Excluir caminhada', 'Essa ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: onDelete },
    ]);

  return (
    <View style={styles.mobile}>
      <WalkMap route={walk.route} height={250} />
      <WalkStats distance={walk.distance} duration={walk.duration} pace={walk.pace} extraRows={[goalRow]} />
      <Button title="Excluir caminhada" variant="outline" onPress={confirmDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  mobile: { gap: 18 },
  web: { gap: 20 },
  webRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' },
  webMap: { flexGrow: 2, flexBasis: 480 },
  webStats: { flexGrow: 1, flexBasis: 300 },
});
