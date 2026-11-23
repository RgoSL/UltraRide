import type { WalkSummary } from '@/types/walk';
import { colors } from '@/constants/colors';
import { formatKmUnit, formatTotalTime } from '@/utils/format';
import { computeTotals } from '@/utils/walks';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/Card';

/** Distância total · tempo total · número de caminhadas (calculados a partir das caminhadas guardadas). */
export function SummaryCards({ walks }: { walks: WalkSummary[] }) {
  const totals = computeTotals(walks);
  const items = [
    { label: 'Distância total', value: formatKmUnit(totals.distance, 1) },
    { label: 'Tempo total', value: formatTotalTime(totals.duration) },
    { label: 'Caminhadas', value: String(totals.count) },
  ];
  return (
    <View style={styles.row}>
      {items.map((item) => (
        <Card key={item.label} style={styles.card}>
          <Text style={styles.label}>{item.label}</Text>
          <Text style={styles.value}>{item.value}</Text>
        </Card>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  card: { flexGrow: 1, flexBasis: 220, paddingVertical: 20, gap: 4 },
  label: { color: colors.muted, fontSize: 18 },
  value: { color: colors.text, fontSize: 38 },
});
