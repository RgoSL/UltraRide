import { colors } from '@/constants/colors';
import { Stack } from 'expo-router';

export default function AuthGroupLayout() {
  return <Stack screenOptions={{ headerShown: false, animation: 'fade', contentStyle: { backgroundColor: colors.background } }} />;
}
