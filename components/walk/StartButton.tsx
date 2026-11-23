import { colors } from '@/constants/colors';
import { Pressable, StyleSheet, Text, View } from 'react-native';

/** Botão circular grande com anel tracejado (tela Início). */
export function StartButton({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.ring}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Iniciar caminhada"
        onPress={onPress}
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}
      >
        <Text style={styles.title}>INICIAR</Text>
        <Text style={styles.subtitle}>caminhada</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    width: 290,
    height: 290,
    borderRadius: 145,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 236,
    height: 236,
    borderRadius: 118,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.text, fontSize: 32 },
  subtitle: { color: colors.text, fontSize: 19 },
});
