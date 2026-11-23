import { colors } from '@/constants/colors';
import { formatGoal } from '@/utils/format';
import { StyleSheet, Text, View } from 'react-native';
import { ProgressBar } from '@/components/ui/ProgressBar';

type Props = { goal: number; distance: number };

/** "Meta: 5 km · 68%" + barra */
export function GoalProgress({ goal, distance }: Props) {
  const progress = goal > 0 ? distance / goal : 0;
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Text style={styles.goal}>Meta: {formatGoal(goal)}</Text>
        <Text style={styles.pct}>{Math.min(100, Math.round(progress * 100))}%</Text>
      </View>
      <ProgressBar progress={progress} height={14} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 8, width: '100%' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  goal: { color: colors.text, fontSize: 19 },
  pct: { color: colors.muted, fontSize: 19 },
});
