import { colors } from '@/constants/colors';
import { useAuth } from '@/hooks/useAuth';
import { useIsWeb } from '@/hooks/useIsWeb';
import { registerErrorMessage } from '@/utils/errors';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type Errors = Partial<Record<'username' | 'email' | 'password' | 'confirm' | 'form', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegisterForm() {
  const isWeb = useIsWeb();
  const { register } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const validate = (): Errors => {
    const next: Errors = {};
    if (username.trim().length < 3 || /\s/.test(username.trim())) next.username = 'Mínimo de 3 caracteres, sem espaços.';
    if (!EMAIL_RE.test(email.trim())) next.email = 'E-mail inválido.';
    if (password.length < 6) next.password = 'Mínimo de 6 caracteres.';
    if (confirm !== password) next.confirm = 'As senhas não conferem.';
    return next;
  };

  const submit = async () => {
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setLoading(true);
    try {
      // cadastra na API do professor e já faz o login
      await register({ username: username.trim(), email: email.trim(), password });
    } catch (e) {
      setErrors({ form: registerErrorMessage(e) });
      setLoading(false);
    }
  };

  return (
    <>
      <Input
        label="Usuário"
        value={username}
        onChangeText={setUsername}
        placeholder="seu_usuario"
        autoCapitalize="none"
        autoCorrect={false}
        error={errors.username}
      />
      <Input
        label="E-mail"
        value={email}
        onChangeText={setEmail}
        placeholder="nome@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        error={errors.email}
      />
      <View style={isWeb ? styles.pair : { gap: 14 }}>
        <View style={isWeb ? styles.half : undefined}>
          <Input label="Senha" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry autoCapitalize="none" error={errors.password} />
        </View>
        <View style={isWeb ? styles.half : undefined}>
          <Input
            label="Confirmar senha"
            value={confirm}
            onChangeText={setConfirm}
            placeholder="••••••••"
            secureTextEntry
            autoCapitalize="none"
            onSubmitEditing={submit}
            error={errors.confirm}
          />
        </View>
      </View>
      {!!errors.form && <Text style={styles.formError}>{errors.form}</Text>}
      <Button title="CRIAR CONTA" onPress={submit} loading={loading} />
      <Text style={styles.footer}>
        Já tem conta?{' '}
        <Link href="/login" style={styles.link}>
          Entrar
        </Link>
      </Text>
    </>
  );
}

const styles = StyleSheet.create({
  pair: { flexDirection: 'row', gap: 16 },
  half: { flex: 1 },
  formError: { color: colors.danger, fontSize: 15, textAlign: 'center' },
  footer: { color: colors.muted, fontSize: 17, textAlign: 'center', marginTop: 4 },
  link: { color: colors.danger },
});
