import type { Walk } from '@/types/walk';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { Button } from '@/components/ui/Button';
import { GoalProgress } from '@/components/walk/GoalProgress';
import { WalkControls } from '@/components/walk/WalkControls';
import { WalkMap } from '@/integration/maps/WalkMap';
import { WalkStats } from '@/components/walk/WalkStats';
import { colors } from '@/constants/colors';
import { useWalkSession } from '@/context/WalkSessionContext';
import { useSettings } from '@/hooks/useSettings';
import { useStopwatch } from '@/hooks/useStopwatch';
import { useWalkFeedback } from '@/hooks/useWalkFeedback';
import { useWalkTracker } from '@/hooks/useWalkTracker';
import { formatGoal } from '@/utils/format';
import { generateId } from '@/utils/id';
import { calcPace } from '@/utils/pace';
import { useKeepAwake } from 'expo-keep-awake';
import { Redirect, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { Alert, BackHandler, Linking, Platform, StyleSheet, Text, View } from 'react-native';

export default function ActiveWalkRoute() {
  // Registro de caminhada é só mobile
  if (Platform.OS === 'web') return <Redirect href="/" />;
  return <ActiveWalkScreen />;
}

function ActiveWalkScreen() {
  const router = useRouter();
  const { settings } = useSettings();
  const session = useWalkSession();

  // A meta vale a do momento em que a caminhada começou.
  const goal = useRef(settings.goal).current;
  const startedAt = useRef(new Date()).current;

  useKeepAwake(); // sem segundo plano: a tela precisa ficar ligada
  const tracker = useWalkTracker(true);
  const duration = useStopwatch(true);
  useWalkFeedback({
    distance: tracker.distance,
    goal,
    soundInterval: settings.soundInterval,
    sound: settings.sound,
    vibration: settings.vibration,
  });

  const { start, reset, finish: finishSession } = session;
  useEffect(() => {
    start();
  }, [start]);

  const discard = useCallback(() => {
    reset();
    router.replace('/');
  }, [reset, router]);

  const confirmCancel = useCallback(() => {
    Alert.alert('Cancelar caminhada?', 'O percurso registrado até aqui será descartado.', [
      { text: 'Continuar', style: 'cancel' },
      { text: 'Descartar', style: 'destructive', onPress: discard },
    ]);
    return true;
  }, [discard]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', confirmCancel);
    return () => sub.remove();
  }, [confirmCancel]);

  const finish = () => {
    if (tracker.distance < 0.01) {
      Alert.alert('Nenhum deslocamento', 'Quase nada foi registrado. Deseja descartar a caminhada?', [
        { text: 'Continuar', style: 'cancel' },
        { text: 'Descartar', style: 'destructive', onPress: discard },
      ]);
      return;
    }
    const distance = Math.round(tracker.distance * 1000) / 1000;
    const walk: Walk = {
      id: generateId(),
      date: startedAt.toISOString(),
      distance,
      duration,
      pace: calcPace(distance, duration),
      goal,
      goalReached: distance >= goal,
      route: tracker.route,
    };
    finishSession(walk);
    router.replace('/walk/summary');
  };

  const hintParts = [];
  if (settings.sound) hintParts.push(`som a cada ${formatGoal(settings.soundInterval)}`);
  if (settings.vibration) hintParts.push('vibra na meta');

  return (
    <ScreenContainer title="Caminhada" onBack={confirmCancel}>
      <WalkStats variant="live" distance={tracker.distance} duration={duration} pace={calcPace(tracker.distance, duration)} />

      <WalkMap route={tracker.route} current={tracker.current} live height={270} />

      {tracker.status === 'denied' && (
        <View style={styles.warning}>
          <Text style={styles.warningText}>Permita o acesso à localização para registrar o percurso.</Text>
          <Button title="Abrir ajustes" onPress={() => Linking.openSettings()} style={{ minHeight: 44 }} />
        </View>
      )}
      {tracker.status === 'error' && (
        <Text style={styles.warningText}>Não foi possível iniciar o GPS. Verifique se a localização está ligada.</Text>
      )}

      <GoalProgress goal={goal} distance={tracker.distance} />
      <WalkControls onFinish={finish} hint={hintParts.length ? hintParts.join(' · ') : 'avisos desligados'} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  warning: { gap: 10 },
  warningText: { color: colors.danger, fontSize: 15, textAlign: 'center' },
});
