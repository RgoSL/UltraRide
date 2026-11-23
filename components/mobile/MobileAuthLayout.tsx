import { colors } from '@/constants/colors';
import { radius } from '@/constants/layout';
import type { ReactNode } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  /** Título e subtítulo da versão web (formulário | imagem). */
  title: string;
  subtitle: string;
  /** Mobile: imagem pequena no topo; título/subtítulo podem ser diferentes (ex.: "UltraRide"). */
  mobileTitle?: string;
  mobileSubtitle?: string;
  children: ReactNode;
};

// Celular: imagem pequena no topo
export function MobileAuthLayout({ title, subtitle, mobileTitle, mobileSubtitle, children }: Props) {
  const heading = mobileTitle ?? title;
  const sub = mobileSubtitle ?? subtitle;
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Image source={require('../../assets/images/auth-wide.png')} style={styles.image} resizeMode="cover" />
          <Text style={styles.title}>{heading}</Text>
          {!!sub && <Text style={styles.subtitle}>{sub}</Text>}
          <View style={styles.form}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 20, paddingBottom: 32, gap: 6 },
  image: { width: '100%', height: 150, borderRadius: radius.lg, marginBottom: 14, backgroundColor: colors.surface },
  title: { color: colors.text, fontSize: 32, textAlign: 'center' },
  subtitle: { color: colors.muted, fontSize: 17, textAlign: 'center', marginBottom: 8 },
  form: { gap: 14, marginTop: 8 },
});
