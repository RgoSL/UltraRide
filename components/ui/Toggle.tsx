import { colors } from '@/constants/colors';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = { label: string; value: boolean; onValueChange: (value: boolean) => void };

/** Interruptor próprio (pílula + bolinha branca), idêntico no mobile e na web. */
export function Toggle({ label, value, onValueChange }: Props) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => onValueChange(!value)}
      style={styles.row}
    >
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.track, { backgroundColor: value ? colors.primary : colors.track }]}>
        <View style={[styles.thumb, value ? styles.thumbOn : styles.thumbOff]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 56 },
  label: { color: colors.text, fontSize: 19 },
  track: { width: 60, height: 36, borderRadius: 18, justifyContent: 'center' },
  thumb: { width: 30, height: 30, borderRadius: 15, backgroundColor: colors.text, position: 'absolute' },
  thumbOn: { right: 3 },
  thumbOff: { left: 3 },
});
