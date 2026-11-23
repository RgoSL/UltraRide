import { colors } from '@/constants/colors';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';

type Props = { onFinish: () => void; hint?: string };

/** Botão FINALIZAR + resumo dos avisos (som/vibração). */
export function WalkControls({ onFinish, hint }: Props) {
  return (
    <View style={styles.wrapper}>
      <Button title="FINALIZAR" onPress={onFinish} />
      {!!hint && <Text style={styles.hint}>{hint}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 18, width: '100%' },
  hint: { color: colors.muted, fontSize: 16, textAlign: 'center' },
});
