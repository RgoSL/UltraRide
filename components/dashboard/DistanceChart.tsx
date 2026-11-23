import type { WalkSummary } from '@/types/walk';
import { colors } from '@/constants/colors';
import { formatKm } from '@/utils/format';
import { weekDays } from '@/utils/walks';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/Card';

const LABELS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
const CHART_HEIGHT = 120;

/** Distância por dia da semana atual (barras em View: roda igual no mobile e na web). */
export function DistanceChart({ walks }: { walks: WalkSummary[] }) {
  const days = weekDays(walks);
  const max = Math.max(...days.map((d) => d.distance), 1);

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Distância por dia</Text>
        <Text style={styles.sub}>semana atual</Text>
      </View>
      <View style={styles.chart}>
        {days.map((day, i) => (
          <View key={i} style={styles.col} accessibilityLabel={`${formatKm(day.distance)} km`}>
            <Text style={styles.value}>{day.distance > 0 ? formatKm(day.distance, 1) : ''}</Text>
            <View style={styles.barArea}>
              <View
                style={[
                  styles.bar,
                  {
                    height: Math.max((day.distance / max) * CHART_HEIGHT, 4),
                    backgroundColor: day.isToday ? colors.danger : colors.accent,
                    opacity: day.distance > 0 ? 1 : 0.35,
                  },
                ]}
              />
            </View>
            <Text style={[styles.label, day.isToday && { color: colors.text }]}>{LABELS[i]}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexGrow: 2, flexBasis: 420, gap: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: colors.text, fontSize: 20 },
  sub: { color: colors.muted, fontSize: 16 },
  chart: { flexDirection: 'row', gap: 14, alignItems: 'flex-end' },
  col: { flex: 1, alignItems: 'center', gap: 4 },
  value: { color: colors.muted, fontSize: 12, height: 16 },
  barArea: { height: CHART_HEIGHT, width: '100%', justifyContent: 'flex-end', borderBottomWidth: 1, borderBottomColor: colors.border },
  bar: { width: '100%', borderTopLeftRadius: 3, borderTopRightRadius: 3 },
  label: { color: colors.muted, fontSize: 17 },
});
