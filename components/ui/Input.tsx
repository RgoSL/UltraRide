import { colors } from '@/constants/colors';
import { radius } from '@/constants/layout';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

type Props = TextInputProps & {
  label: string;
  error?: string;
  /** Mostra o botão "mostrar/ocultar" (para senhas). */
  secureToggle?: boolean;
};

export function Input({ label, error, secureToggle, secureTextEntry, style, ...rest }: Props) {
  const [hidden, setHidden] = useState(true);
  const isHidden = secureToggle ? hidden : secureTextEntry;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.field, !!error && { borderColor: colors.danger }]}>
        <TextInput
          {...rest}
          secureTextEntry={isHidden}
          placeholderTextColor={colors.muted}
          style={[styles.input, style]}
        />
        {secureToggle && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={8}>
            <Text style={styles.toggle}>{hidden ? 'mostrar' : 'ocultar'}</Text>
          </Pressable>
        )}
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  label: { color: colors.muted, fontSize: 15 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    minHeight: 52,
  },
  input: { flex: 1, color: colors.text, fontSize: 17, paddingVertical: 12, outlineStyle: 'none' } as object,
  toggle: { color: colors.muted, fontSize: 16, marginLeft: 12 },
  error: { color: colors.danger, fontSize: 13 },
});
