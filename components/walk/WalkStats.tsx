import { colors } from '@/constants/colors';
import { formatDuration, formatKm, formatPace } from '@/utils/format';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/Card';

type Row = { label: string; value: string; highlight?: boolean };

type Props = {
  distance: number; // km
  duration: number; // s
  pace: number; // min/km
  /** live = caminhada ativa · summary = caminhada concluída · list = card com linhas (detalhes) */
  variant?: 'live' | 'summary' | 'list';
  /** Linhas extras no variant "list" (início, fim, meta…). */
  extraRows?: Row[];
};

export function WalkStats({ distance, duration, pace, variant = 'list', extraRows = [] }: Props) {
  if (variant === 'live') {
    return (
      <View style={styles.center}>
        <Text style={styles.bigDistance}>{formatKm(distance)} km</Text>
        <Text style={styles.liveTime}>{formatDuration(duration)}</Text>
      </View>
    );
  }

  if (variant === 'summary') {
    return (
      <View style={styles.center}>
        <Text style={styles.bigDistance}>{formatKm(distance)} km</Text>
        <Text style={styles.caption}>distância</Text>
        <View style={styles.summaryRow}>
          <View style={styles.center}>
            <Text style={styles.summaryValue}>{formatDuration(duration)}</Text>
            <Text style={styles.caption}>tempo</Text>
          </View>
          <View style={styles.center}>
            <Text style={styles.summaryValue}>{formatPace(pace)}</Text>
            <Text style={styles.caption}>ritmo médio</Text>
          </View>
        </View>
      </View>
    );
  }

  const rows: Row[] = [
    { label: 'Distância', value: `${formatKm(distance)} km` },
    { label: 'Tempo', value: formatDuration(duration) },
    { label: 'Ritmo', value: formatPace(pace) },
    ...extraRows,
  ];
  return (
    <Card style={styles.list}>
      {rows.map((row) => (
        <View key={row.label} style={styles.listRow}>
          <Text style={styles.listLabel}>{row.label}</Text>
          <Text style={[styles.listValue, row.highlight && { color: colors.danger }]}>{row.value}</Text>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  bigDistance: { color: colors.text, fontSize: 56, fontWeight: '400' },
  liveTime: { color: colors.danger, fontSize: 40, marginTop: 4 },
  caption: { color: colors.muted, fontSize: 17 },
  summaryRow: { flexDirection: 'row', gap: 56, marginTop: 20 },
  summaryValue: { color: colors.text, fontSize: 28 },
  list: { gap: 14, paddingVertical: 18 },
  listRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  listLabel: { color: colors.muted, fontSize: 18 },
  listValue: { color: colors.text, fontSize: 18 },
});
