import { colors } from '@/constants/colors';
import { radius } from '@/constants/layout';
import type { ReactNode } from 'react';
import { Image, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

type Props = {
  title: string;
  subtitle: string;
  mobileTitle?: string;
  mobileSubtitle?: string;
  children: ReactNode;
};

// Web: formulário | imagem
export function WebAuthLayout({ title, subtitle, children }: Props) {
  const { width } = useWindowDimensions();
  const showImage = width >= 820;

  return (
    <View style={styles.root}>
      <ScrollView style={styles.formPane} contentContainerStyle={styles.formContent}>
        <View style={styles.formBox}>
          <Text style={styles.brand}>UltraRide</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          <View style={styles.form}>{children}</View>
        </View>
      </ScrollView>
      {showImage && (
        <View style={styles.imagePane}>
          <Image source={require('../../assets/images/auth.png')} style={styles.image} resizeMode="contain" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row', backgroundColor: colors.background },
  formPane: { flex: 1 },
  formContent: { flexGrow: 1, justifyContent: 'center', padding: 48 },
  formBox: { width: '100%', maxWidth: 520, alignSelf: 'center', gap: 6 },
  brand: { color: colors.text, fontSize: 24, marginBottom: 28 },
  title: { color: colors.text, fontSize: 38 },
  subtitle: { color: colors.muted, fontSize: 18, marginBottom: 20 },
  form: { gap: 16 },
  imagePane: { flex: 1, backgroundColor: colors.surface, padding: 40, justifyContent: 'center' },
  image: { width: '100%', height: '100%', maxHeight: 720, borderRadius: radius.lg },
});
