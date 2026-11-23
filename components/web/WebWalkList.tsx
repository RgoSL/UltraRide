import type { WalkSummary } from '@/types/walk';
import { colors } from '@/constants/colors';
import { radius } from '@/constants/layout';
import { formatDateFull, formatDuration, formatGoal, formatKm, formatPace } from '@/utils/format';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Select } from '@/components/ui/Select';
import { StateMessage } from '@/components/ui/StateMessage';

type Props = {
  walks: WalkSummary[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onSelect: (id: string) => void;
};

type Period = 'all' | '7d' | '30d' | 'year';
type Sort = 'date' | 'distance' | 'duration' | 'pace';

const PERIODS = [
  { label: 'Todo o período', value: 'all' as Period },
  { label: 'Últimos 7 dias', value: '7d' as Period },
  { label: 'Últimos 30 dias', value: '30d' as Period },
  { label: 'Este ano', value: 'year' as Period },
];
const SORTS = [
  { label: 'Ordenar: data', value: 'date' as Sort },
  { label: 'Ordenar: distância', value: 'distance' as Sort },
  { label: 'Ordenar: tempo', value: 'duration' as Sort },
  { label: 'Ordenar: ritmo', value: 'pace' as Sort },
];

const DAY = 24 * 3600 * 1000;

// Web: tabela com filtros (busca, período, ordenação)
export function WebWalkList({ walks, loading, error, onRetry, onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [period, setPeriod] = useState<Period>('all');
  const [sort, setSort] = useState<Sort>('date');

  const rows = useMemo(() => {
    const now = Date.now();
    const q = query.trim().toLowerCase();
    const filtered = walks.filter((w) => {
      const t = new Date(w.date).getTime();
      if (period === '7d' && now - t > 7 * DAY) return false;
      if (period === '30d' && now - t > 30 * DAY) return false;
      if (period === 'year' && new Date(w.date).getFullYear() !== new Date().getFullYear()) return false;
      if (!q) return true;
      const haystack = [
        formatDateFull(w.date),
        `${formatKm(w.distance)} km`,
        formatDuration(w.duration),
        formatPace(w.pace),
        w.goalReached ? 'atingida' : 'não atingida',
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
    const sorters: Record<Sort, (a: WalkSummary, b: WalkSummary) => number> = {
      date: (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      distance: (a, b) => b.distance - a.distance,
      duration: (a, b) => b.duration - a.duration,
      pace: (a, b) => a.pace - b.pace, // ritmo menor = mais rápido
    };
    return filtered.sort(sorters[sort]);
  }, [walks, query, period, sort]);

  const goals = Array.from(new Set(walks.map((w) => w.goal)));
  const goalHeader = goals.length === 1 ? `Meta ${formatGoal(goals[0])}` : 'Meta';

  return (
    <View style={styles.wrapper}>
      <View style={styles.filters}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar caminhada"
          placeholderTextColor={colors.muted}
          style={[styles.search, { outlineStyle: 'none' } as object]}
        />
        <Select value={period} options={PERIODS} onChange={setPeriod} style={styles.select} />
        <Select value={sort} options={SORTS} onChange={setSort} style={styles.select} />
      </View>

      {loading && walks.length === 0 ? (
        <StateMessage loading />
      ) : error && walks.length === 0 ? (
        <StateMessage error={error} onRetry={onRetry} />
      ) : (
        <ScrollView horizontal contentContainerStyle={{ minWidth: '100%' }} showsHorizontalScrollIndicator={false}>
          <View style={styles.table}>
            <View style={[styles.row, styles.head]}>
              <Text style={[styles.headText, styles.cDate]}>Data</Text>
              <Text style={[styles.headText, styles.cDist]}>Distância</Text>
              <Text style={[styles.headText, styles.cTime]}>Tempo</Text>
              <Text style={[styles.headText, styles.cPace]}>Ritmo</Text>
              <Text style={[styles.headText, styles.cGoal]}>{goalHeader}</Text>
              <View style={styles.cArrow} />
            </View>
            {rows.length === 0 && (
              <StateMessage
                empty={walks.length === 0 ? 'Nenhuma caminhada registrada ainda.' : 'Nenhuma caminhada encontrada com esses filtros.'}
              />
            )}
            {rows.map((w) => (
              <Pressable
                key={w.id}
                onPress={() => onSelect(w.id)}
                style={({ pressed }) => [styles.row, styles.bodyRow, pressed && { backgroundColor: colors.surfaceDark }]}
              >
                <Text style={[styles.cell, styles.cDate]}>{formatDateFull(w.date)}</Text>
                <Text style={[styles.cell, styles.cDist]}>{formatKm(w.distance)} km</Text>
                <Text style={[styles.cell, styles.cTime]}>{formatDuration(w.duration)}</Text>
                <Text style={[styles.cell, styles.cPace]}>{formatPace(w.pace)}</Text>
                <Text style={[styles.cell, styles.cGoal, { color: w.goalReached ? colors.danger : colors.muted }]}>
                  {w.goalReached ? 'atingida' : 'não atingida'}
                </Text>
                <Text style={[styles.cell, styles.cArrow, { color: colors.muted }]}>›</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 20 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  search: {
    flexGrow: 1,
    flexBasis: 280,
    minHeight: 52,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 18,
    color: colors.text,
    fontSize: 19,
  },
  select: { minWidth: 220 },
  table: { minWidth: 720, width: '100%', borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, minHeight: 60 },
  head: { backgroundColor: colors.surface },
  headText: { color: colors.muted, fontSize: 18 },
  bodyRow: { borderTopWidth: 1, borderTopColor: colors.surface, backgroundColor: colors.background },
  cell: { color: colors.text, fontSize: 19 },
  cDate: { flex: 2 },
  cDist: { flex: 2 },
  cTime: { flex: 1.6 },
  cPace: { flex: 2 },
  cGoal: { flex: 2 },
  cArrow: { width: 24, textAlign: 'right' },
});
