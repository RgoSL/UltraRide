import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { Button } from '@/components/ui/Button';
import { WalkMap } from '@/integration/maps/WalkMap';
import { WalkStats } from '@/components/walk/WalkStats';
import { colors } from '@/constants/colors';
import { useWalkSession } from '@/context/WalkSessionContext';
import { useWalks } from '@/hooks/useWalks';
import { formatGoal } from '@/utils/format';
import { Ionicons } from '@expo/vector-icons';
import { Redirect } from 'expo-router';
import { useState } from 'react';
import { Alert, Platform, StyleSheet, Text, View } from 'react-native';

export default function SummaryRoute() {
  if (Platform.OS === 'web') return <Redirect href="/" />;
  return <SummaryScreen />;
}

function SummaryScreen() {
  const { draft, reset } = useWalkSession();
  const { save } = useWalks({ autoLoad: false });
  const [saving, setSaving] = useState(false);

  // Sem rascunho (já salvo ou descartado) → volta para o início
  if (!draft) return <Redirect href="/" />;

  const onSave = async () => {
    setSaving(true);
    try {
      await save(draft); // grava no aparelho
      reset();
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a caminhada. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenContainer>
      <Text style={styles.title}>Caminhada concluída</Text>

      <View style={styles.badgeCircle}>
        <Ionicons name="checkmark" size={44} color={colors.danger} />
      </View>

      <WalkStats variant="summary" distance={draft.distance} duration={draft.duration} pace={draft.pace} />

      <WalkMap route={draft.route} height={170} />

      <View style={styles.goal}>
        <Text style={styles.goalText}>
          Meta de {formatGoal(draft.goal)} {draft.goalReached ? 'atingida' : 'não atingida'}
        </Text>
      </View>

      <Button title="SALVAR" onPress={onSave} loading={saving} />

    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 24, textAlign: 'center' },
  badgeCircle: {
    alignSelf: 'center',
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goal: { alignSelf: 'stretch', backgroundColor: colors.chip, borderRadius: 999, paddingVertical: 10, alignItems: 'center' },
  goalText: { color: colors.text, fontSize: 18 },
});
