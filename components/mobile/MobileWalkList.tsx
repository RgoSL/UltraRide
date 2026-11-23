import type { WalkSummary } from '@/types/walk';
import { colors } from '@/constants/colors';
import { groupByWeek } from '@/utils/walks';
import { StyleSheet, Text, View } from 'react-native';
import { StateMessage } from '@/components/ui/StateMessage';
import { WalkListItem } from '@/components/history/WalkListItem';

type Props = {
  walks: WalkSummary[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onSelect: (id: string) => void;
};

// Celular: lista de cards agrupada por semana
export function MobileWalkList({ walks, loading, error, onRetry, onSelect }: Props) {
  if (loading && walks.length === 0) return <StateMessage loading />;
  if (error && walks.length === 0) return <StateMessage error={error} onRetry={onRetry} />;
  if (walks.length === 0) return <StateMessage empty="Nenhuma caminhada ainda. Comece uma pela aba Início." />;

  return (
    <View style={styles.wrapper}>
      {groupByWeek(walks).map(([title, list]) => (
        <View key={title} style={styles.group}>
          <Text style={styles.groupTitle}>{title}</Text>
          {list.map((walk) => (
            <WalkListItem key={walk.id} walk={walk} onPress={onSelect} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 22 },
  group: { gap: 10 },
  groupTitle: { color: colors.muted, fontSize: 18 },
});
