import type { WalkSummary } from '@/types/walk';
import { colors } from '@/constants/colors';
import { formatKm, formatMinutes, formatRelativeDay } from '@/utils/format';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/Card';

type Props = { walk: WalkSummary; onPress: (id: string) => void };

/** Card da lista de histórico (mobile). */
export function WalkListItem({ walk, onPress }: Props) {
  return (
    <Card onPress={() => onPress(walk.id)} style={styles.card}>
      <View style={{ gap: 4 }}>
        <Text style={styles.title}>{formatRelativeDay(walk.date)}</Text>
        <Text style={styles.subtitle}>
          {formatKm(walk.distance)} km · {formatMinutes(walk.duration)}
        </Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 },
  title: { color: colors.text, fontSize: 21 },
  subtitle: { color: colors.muted, fontSize: 18 },
  chevron: { color: colors.muted, fontSize: 28 },
});
