import { colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Item = {
  label: string;
  path: '/' | '/history' | '/settings';
  icon: keyof typeof Ionicons.glyphMap;
  match: (pathname: string) => boolean;
};

const ITEMS: Item[] = [
  { label: 'Início', path: '/', icon: 'home', match: (p) => p === '/' },
  { label: 'Histórico', path: '/history', icon: 'time', match: (p) => p.startsWith('/history') },
  { label: 'Ajustes', path: '/settings', icon: 'settings', match: (p) => p.startsWith('/settings') },
];

// Celular: tabs inferiores
export function BottomTabs() {
  const pathname = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Durante a caminhada (ativa/finalizada) a barra some.
  if (pathname.startsWith('/walk')) return null;

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {ITEMS.map((item) => {
        const active = item.match(pathname);
        return (
          <Pressable
            key={item.path}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            style={styles.item}
            onPress={() => !active && router.replace(item.path)}
          >
            <Ionicons
              name={active ? item.icon : (`${item.icon}-outline` as keyof typeof Ionicons.glyphMap)}
              size={26}
              color={active ? colors.primary : colors.border}
            />
            <Text style={[styles.label, active && styles.labelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10,
  },
  item: { flex: 1, alignItems: 'center', gap: 4 },
  label: { color: colors.muted, fontSize: 16 },
  labelActive: { color: colors.text },
});
