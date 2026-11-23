import type { WalkSummary } from '@/types/walk';
import { colors } from '@/constants/colors';
import { formatKm, formatMinutes, formatRelativeDay } from '@/utils/format';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/Card';

type Props = { walks: WalkSummary[]; onSelect: (id: string) => void; onSeeAll: () => void };

/** As 3 caminhadas mais recentes (dashboard web). */
export function RecentWalks({ walks, onSelect, onSeeAll }: Props) {
  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Caminhadas recentes</Text>
        <Pressable onPress={onSeeAll} hitSlop={8}>
          <Text style={styles.seeAll}>ver tudo ›</Text>
        </Pressable>
      </View>
      {walks.length === 0 ? (
        <Text style={styles.empty}>Nenhuma caminhada registrada ainda.</Text>
      ) : (
        <View style={styles.row}>
          {walks.slice(0, 3).map((w) => (
            <Pressable key={w.id} onPress={() => onSelect(w.id)} style={styles.item}>
              <Text style={styles.itemText}>
                {formatRelativeDay(w.date)} · {formatKm(w.distance)} km · {formatMinutes(w.duration)}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: colors.text, fontSize: 20 },
  seeAll: { color: colors.muted, fontSize: 17 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  item: { flexGrow: 1, flexBasis: 240, paddingVertical: 6 },
  itemText: { color: colors.text, fontSize: 19 },
  empty: { color: colors.muted, fontSize: 17 },
});
