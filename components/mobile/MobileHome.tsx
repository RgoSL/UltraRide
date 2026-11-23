import { colors } from '@/constants/colors';
import { WEEKLY_GOAL_KM } from '@/constants/defaults';
import { useAuth } from '@/hooks/useAuth';
import { useWalks } from '@/hooks/useWalks';
import { weekDistance } from '@/utils/walks';
import { useRouter } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { StartButton } from '@/components/walk/StartButton';
import { LastWalkCard } from '@/components/dashboard/LastWalkCard';
import { WeeklyProgress } from '@/components/dashboard/WeeklyProgress';

/** Tela Início (mobile). */
export function MobileHome() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { walks } = useWalks();

  const confirmLogout = () =>
    Alert.alert('Sair da conta', `Deseja sair de ${user?.id ?? 'sua conta'}?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: logout },
    ]);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.brand}>UltraRide</Text>
        <Pressable accessibilityLabel="Conta" onPress={confirmLogout} style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.id?.[0]?.toUpperCase() ?? ''}</Text>
        </Pressable>
      </View>

      <WeeklyProgress distance={weekDistance(walks)} goal={WEEKLY_GOAL_KM} />

      <View style={styles.center}>
        <StartButton onPress={() => router.push('/walk/active')} />
      </View>

      <LastWalkCard
        walk={walks[0]}
        onPress={(id) => router.push({ pathname: '/history/[id]', params: { id } })}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: colors.text, fontSize: 26 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.text, fontSize: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 320 },
});
