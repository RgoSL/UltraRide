import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { SettingsForm } from '@/components/settings/SettingsForm';

export default function SettingsScreen() {
  return (
    <ScreenContainer title="Configurações">
      <SettingsForm />
    </ScreenContainer>
  );
}
