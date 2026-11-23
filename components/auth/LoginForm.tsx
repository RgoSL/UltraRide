import { colors } from '@/constants/colors';
import { useAuth } from '@/hooks/useAuth';
import { loginErrorMessage } from '@/utils/errors';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function LoginForm() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!username.trim() || !password) return setError('Informe usuário e senha.');
    setLoading(true);
    setError(undefined);
    try {
      await login(username.trim(), password); // o redirecionamento é feito pelo guarda do _layout
    } catch (e) {
      setError(loginErrorMessage(e));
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
      />
      <View style={{ gap: 10 }}>
        <Input
          label="Senha"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureToggle
          autoCapitalize="none"
          autoCorrect={false}
          onSubmitEditing={submit}
          error={error}
        />
        <Pressable
          style={styles.forgot}
          onPress={() =>
            Alert.alert('Recuperar senha', 'A API de login ainda não oferece recuperação de senha.')
          }
        >
          <Text style={styles.muted}>Esqueci a senha</Text>
        </Pressable>
      </View>
      <Button title="ENTRAR" onPress={submit} loading={loading} />
      <Text style={[styles.muted, styles.footer]}>
        Não tem conta?{' '}
        <Link href="/register" style={styles.link}>
          Cadastre-se
        </Link>
      </Text>
    </>
  );
}

const styles = StyleSheet.create({
  forgot: { alignSelf: 'flex-end' },
  muted: { color: colors.muted, fontSize: 16 },
  footer: { textAlign: 'center', marginTop: 4, fontSize: 17 },
  link: { color: colors.danger },
});
