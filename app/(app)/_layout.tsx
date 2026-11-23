import { BottomTabs } from '@/components/mobile/BottomTabs';
import { TopNavigation } from '@/components/web/TopNavigation';
import { colors } from '@/constants/colors';
import { useIsWeb } from '@/hooks/useIsWeb';
import { Stack } from 'expo-router';
import { View } from 'react-native';

// Web: barra superior (components/web) · Celular: tabs inferiores (components/mobile).
export default function AppLayout() {
  const isWeb = useIsWeb();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {isWeb && <TopNavigation />}
      <View style={{ flex: 1 }}>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            contentStyle: { backgroundColor: colors.background },
          }}
        />
      </View>
      {!isWeb && <BottomTabs />}
    </View>
  );
}
