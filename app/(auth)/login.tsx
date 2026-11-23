import { LoginForm } from '@/components/auth/LoginForm';
import { AuthLayout } from '@/components/auth/AuthLayout';

export default function LoginScreen() {
  return (
    <AuthLayout title="Entrar" subtitle="Bem-vindo de volta" mobileTitle="UltraRide" mobileSubtitle="Entre para continuar">
      <LoginForm />
    </AuthLayout>
  );
}
