import { colors } from '@/constants/colors';
import { formatKm } from '@/utils/format';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';

type Props = { distance: number; goal: number };

/** "Esta semana · 12,4 km · meta 20 km" (tela Início, mobile). */
export function WeeklyProgress({ distance, goal }: Props) {
  return (
    <Card style={styles.card}>
      <Text style={styles.label}>Esta semana</Text>
      <View style={styles.row}>
        <Text style={styles.value}>{formatKm(distance, 1)} km</Text>
        <Text style={styles.goal}>meta {String(goal).replace('.', ',')} km</Text>
      </View>
      <ProgressBar progress={goal > 0 ? distance / goal : 0} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 8 },
  label: { color: colors.muted, fontSize: 18 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  value: { color: colors.text, fontSize: 32 },
  goal: { color: colors.muted, fontSize: 18 },
});
