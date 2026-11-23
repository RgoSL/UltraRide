import { colors } from '@/constants/colors';
import { useAuth } from '@/hooks/useAuth';
import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const ITEMS = [
  { label: 'Dashboard', path: '/', match: (p: string) => p === '/' },
  { label: 'Histórico', path: '/history', match: (p: string) => p.startsWith('/history') },
  { label: 'Configurações', path: '/settings', match: (p: string) => p.startsWith('/settings') },
] as const;

// Web: barra superior
export function TopNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  return (
    <View style={styles.bar}>
      <Text style={styles.brand}>UltraRide</Text>
      <View style={styles.tabs}>
        {ITEMS.map((item) => {
          const active = item.match(pathname);
          return (
            <Pressable
              key={item.path}
              accessibilityRole="link"
              onPress={() => router.navigate(item.path)}
              style={[styles.tab, active && styles.tabActive]}
            >
              <Text style={[styles.tabText, active && { color: colors.text }]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        accessibilityLabel="Conta"
        onPress={() => router.navigate('/settings')}
        style={styles.avatar}
      >
        <Text style={styles.avatarText}>{user?.id?.[0]?.toUpperCase() ?? ''}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 72,
    paddingHorizontal: 32,
    gap: 40,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  brand: { color: colors.text, fontSize: 24, width: 140 },
  tabs: { flex: 1, flexDirection: 'row', gap: 32, alignSelf: 'stretch' },
  tab: { justifyContent: 'center', borderBottomWidth: 3, borderBottomColor: 'transparent', marginTop: 3 },
  tabActive: { borderBottomColor: colors.primary },
  tabText: { color: colors.muted, fontSize: 18 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.text, fontSize: 18 },
});
