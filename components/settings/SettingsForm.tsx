import { colors } from '@/constants/colors';
import { GOAL_OPTIONS_KM, SOUND_INTERVAL_OPTIONS_KM } from '@/constants/defaults';
import { useAuth } from '@/hooks/useAuth';
import { useIsWeb } from '@/hooks/useIsWeb';
import { useSettings } from '@/hooks/useSettings';
import { formatGoal } from '@/utils/format';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { Toggle } from '@/components/ui/Toggle';

const withCurrent = (options: number[], current: number) =>
  (options.includes(current) ? options : [...options, current].sort((a, b) => a - b)).map((v) => ({
    label: formatGoal(v),
    value: v,
  }));

/** Configurações (sem divisão por plataforma: só o encaixe muda). Salva a cada alteração. */
export function SettingsForm() {
  const isWeb = useIsWeb();
  const { settings, update } = useSettings();
  const { user, logout } = useAuth();

  const goalSelect = (
    <Select
      label={isWeb ? 'Meta padrão de distância' : 'Meta de distância'}
      value={settings.goal}
      options={withCurrent(GOAL_OPTIONS_KM, settings.goal)}
      onChange={(goal) => update({ goal })}
      dark={isWeb}
    />
  );
  const soundSelect = (
    <Select
      label="Aviso sonoro a cada"
      value={settings.soundInterval}
      options={withCurrent(SOUND_INTERVAL_OPTIONS_KM, settings.soundInterval)}
      onChange={(soundInterval) => update({ soundInterval })}
      dark={isWeb}
    />
  );
  const toggles = (
    <>
      <Toggle label="Som" value={settings.sound} onValueChange={(sound) => update({ sound })} />
      <Toggle label="Vibração" value={settings.vibration} onValueChange={(vibration) => update({ vibration })} />
    </>
  );

  if (!isWeb) {
    return (
      <View style={styles.mobile}>
        {goalSelect}
        {soundSelect}
        <View>{toggles}</View>
        <Text style={styles.saved}>Alterações salvas automaticamente</Text>
      </View>
    );
  }

  return (
    <View style={styles.web}>
      <View style={styles.cards}>
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Metas e avisos</Text>
          {goalSelect}
          {soundSelect}
          {toggles}
        </Card>
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Preferências</Text>
          <Select
            label="Tema"
            value={settings.theme}
            options={[{ label: 'Escuro', value: 'dark' as const }]}
            onChange={(theme) => update({ theme })}
            dark
          />
          <Select
            label="Unidades"
            value={settings.units}
            options={[{ label: 'Quilômetros', value: 'km' as const }]}
            onChange={(units) => update({ units })}
            dark
          />
        </Card>
      </View>
      <Card style={styles.account}>
        <Text style={styles.cardTitle}>Conta</Text>
        <Text style={styles.email} numberOfLines={1}>{user?.id}</Text>
        <Button title="Sair" variant="outline" onPress={logout} style={styles.logout} />
      </Card>
      <Text style={styles.saved}>Alterações salvas automaticamente</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mobile: { gap: 22 },
  saved: { color: colors.muted, fontSize: 16 },
  web: { gap: 20 },
  cards: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  card: { flexGrow: 1, flexBasis: 360, gap: 14 },
  cardTitle: { color: colors.text, fontSize: 20 },
  account: { flexDirection: 'row', alignItems: 'center', gap: 24, flexWrap: 'wrap' },
  email: { flex: 1, color: colors.muted, fontSize: 18, minWidth: 160 },
  logout: { minHeight: 46, paddingHorizontal: 36 },
});
