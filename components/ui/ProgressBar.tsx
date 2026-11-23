import { colors } from '@/constants/colors';
import { StyleSheet, View } from 'react-native';

/** progress de 0 a 1 */
export function ProgressBar({ progress, height = 10 }: { progress: number; height?: number }) {
  const pct = Math.max(0, Math.min(1, progress)) * 100;
  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      <View style={{ width: `${pct}%`, height: '100%', backgroundColor: colors.primary, borderRadius: height / 2 }} />
    </View>
  );
}

const styles = StyleSheet.create({ track: { backgroundColor: colors.track, overflow: 'hidden', width: '100%' } });
