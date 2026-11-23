import type { WalkSummary } from '@/types/walk';
import { colors } from '@/constants/colors';
import { useIsWeb } from '@/hooks/useIsWeb';
import { useWalk } from '@/hooks/useWalks';
import { formatDateFull, formatDuration, formatKm, formatKmUnit, formatMinutes } from '@/utils/format';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { RoutePreview } from '@/components/walk/RoutePreview';

type Props = { walk: WalkSummary | undefined; onPress: (id: string) => void };

function WebContent({ walk }: { walk: WalkSummary }) {
  const { walk: full } = useWalk(walk.id); // traz o percurso
  return (
    <View style={styles.webRow}>
      <View style={{ gap: 6 }}>
        <Text style={styles.webDistance}>{formatKmUnit(walk.distance)}</Text>
        <Text style={styles.webTime}>{formatDuration(walk.duration)}</Text>
        <Text style={styles.webDate}>{formatDateFull(walk.date)}</Text>
      </View>
      <View style={styles.preview}>
        <RoutePreview route={full?.route ?? []} height={110} />
      </View>
    </View>
  );
}

export function LastWalkCard({ walk, onPress }: Props) {
  const isWeb = useIsWeb();

  if (!walk) {
    return (
      <Card style={isWeb ? styles.webCard : undefined}>
        <Text style={styles.title}>Última caminhada</Text>
        <Text style={styles.empty}>Nenhuma caminhada ainda</Text>
      </Card>
    );
  }

  if (isWeb) {
    return (
      <Card onPress={() => onPress(walk.id)} style={styles.webCard}>
        <Text style={[styles.title, { color: colors.text, fontSize: 20 }]}>Última caminhada</Text>
        <WebContent walk={walk} />
      </Card>
    );
  }

  return (
    <Card onPress={() => onPress(walk.id)} style={styles.mobileCard}>
      <View style={{ gap: 6 }}>
        <Text style={styles.title}>Última caminhada</Text>
        <Text style={styles.mobileValue}>
          {formatKm(walk.distance, 1)} km · {formatMinutes(walk.duration)}
        </Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.muted, fontSize: 18 },
  empty: { color: colors.text, fontSize: 20, marginTop: 6 },
  mobileCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 18 },
  mobileValue: { color: colors.text, fontSize: 24 },
  chevron: { color: colors.muted, fontSize: 28 },
  webCard: { flexGrow: 1, flexBasis: 320, gap: 8 },
  webRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  webDistance: { color: colors.text, fontSize: 34 },
  webTime: { color: colors.text, fontSize: 18 },
  webDate: { color: colors.muted, fontSize: 17 },
  preview: { backgroundColor: colors.background, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.border },
});
