import { RegisterForm } from '@/components/auth/RegisterForm';
import { AuthLayout } from '@/components/auth/AuthLayout';

export default function RegisterScreen() {
  return (
    <AuthLayout title="Criar conta" subtitle="Comece a registrar suas caminhadas" mobileSubtitle="">
      <RegisterForm />
    </AuthLayout>
  );
}
