import { colors } from '@/constants/colors';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  /** Mensagem de lista vazia. */
  empty?: string;
};

/** Estado de carregando / erro / vazio. Retorna null se não houver nada a mostrar. */
export function StateMessage({ loading, error, onRetry, empty }: Props) {
  if (!loading && !error && !empty) return null;
  return (
    <View style={styles.box}>
      {loading ? (
        <ActivityIndicator color={colors.primary} />
      ) : error ? (
        <>
          <Text style={styles.error}>{error}</Text>
          {onRetry && (
            <Pressable onPress={onRetry} hitSlop={8}>
              <Text style={styles.retry}>Tentar de novo</Text>
            </Pressable>
          )}
        </>
      ) : (
        <Text style={styles.empty}>{empty}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: 10, padding: 24 },
  error: { color: colors.danger, fontSize: 16, textAlign: 'center' },
  retry: { color: colors.muted, fontSize: 16, textDecorationLine: 'underline' },
  empty: { color: colors.muted, fontSize: 16, textAlign: 'center' },
});
