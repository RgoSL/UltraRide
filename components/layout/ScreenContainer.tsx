import { colors } from '@/constants/colors';
import { MAX_CONTENT_WIDTH, breakpoints } from '@/constants/layout';
import { useIsWeb } from '@/hooks/useIsWeb';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  title?: string;
  /** Se informado, o título vira "‹ título" e volta ao tocar. */
  onBack?: () => void;
  scroll?: boolean;
  children: ReactNode;
};

/** Moldura das telas: safe area no mobile, largura máxima centralizada na web. */
export function ScreenContainer({ title, onBack, scroll = true, children }: Props) {
  const isWeb = useIsWeb();
  const { width } = useWindowDimensions();
  const wide = isWeb && width >= breakpoints.tablet;
  const padding = wide ? 32 : 20;

  const header = !!title && (
    <Pressable
      disabled={!onBack}
      onPress={onBack}
      accessibilityRole={onBack ? 'button' : 'header'}
      style={styles.header}
    >
      {!!onBack && <Text style={[styles.title, styles.back]}>‹</Text>}
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );

  const content = (
    <View style={[styles.content, { padding, maxWidth: MAX_CONTENT_WIDTH }]}>
      {header}
      {children}
    </View>
  );

  return (
    <SafeAreaView edges={isWeb ? [] : ['top']} style={styles.safe}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {content}
        </ScrollView>
      ) : (
        <View style={styles.scroll}>{content}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1, alignItems: 'center' },
  content: { width: '100%', flexGrow: 1, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  title: { color: colors.text, fontSize: 26 },
  back: { marginRight: 2 },
});
