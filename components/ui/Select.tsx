import { colors } from '@/constants/colors';
import { radius } from '@/constants/layout';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

export type SelectOption<T extends string | number> = { label: string; value: T };

type Props<T extends string | number> = {
  label?: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  /** Fundo preto (usado dentro de cards, na web). */
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Lista de opções num modal: funciona igual no mobile e na web. */
export function Select<T extends string | number>({ label, value, options, onChange, dark, style }: Props<T>) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <View style={[styles.wrapper, style]}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <Pressable
        accessibilityRole="button"
        onPress={() => setOpen(true)}
        style={[styles.field, dark && { backgroundColor: colors.background }]}
      >
        <Text style={styles.value}>{selected?.label ?? ''}</Text>
        <Text style={styles.caret}>▾</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            {!!label && <Text style={styles.sheetTitle}>{label}</Text>}
            {options.map((option) => {
              const active = option.value === value;
              return (
                <Pressable
                  key={String(option.value)}
                  style={[styles.option, active && styles.optionActive]}
                  onPress={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                >
                  <Text style={[styles.optionText, active && { color: colors.text, fontWeight: '600' }]}>
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  label: { color: colors.muted, fontSize: 16 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 18,
    minHeight: 52,
  },
  value: { color: colors.text, fontSize: 19 },
  caret: { color: colors.muted, fontSize: 14 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  sheet: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: colors.surfaceDark,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 8,
  },
  sheetTitle: { color: colors.muted, fontSize: 14, padding: 12 },
  option: { paddingVertical: 14, paddingHorizontal: 14, borderRadius: radius.sm },
  optionActive: { backgroundColor: colors.chip },
  optionText: { color: colors.muted, fontSize: 18 },
});
