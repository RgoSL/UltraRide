import { colors } from '@/constants/colors';
import { useState } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import Svg, { Polyline } from 'react-native-svg';
import { Card } from '@/components/ui/Card';

type Props = { distance: number[]; pace: number[]; height?: number };

const PAD = 6;

function toPoints(values: number[], width: number, height: number) {
  if (values.length < 2) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  return values
    .map((v, i) => {
      const x = PAD + (i / (values.length - 1)) * (width - PAD * 2);
      const y = height - PAD - ((v - min) / range) * (height - PAD * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

/** "Evolução da caminhada": distância acumulada e ritmo ao longo do percurso (cada série na sua escala). */
export function EvolutionChart({ distance, pace, height = 110 }: Props) {
  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);
  const hasData = distance.length > 1;

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Evolução da caminhada</Text>
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.swatch, { backgroundColor: colors.danger }]} />
            <Text style={styles.legendText}>distância</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.swatch, { backgroundColor: colors.accent }]} />
            <Text style={styles.legendText}>ritmo</Text>
          </View>
        </View>
      </View>
      <View style={{ height }} onLayout={onLayout}>
        {width > 0 && hasData ? (
          <Svg width={width} height={height}>
            <Polyline points={toPoints(pace, width, height)} fill="none" stroke={colors.accent} strokeWidth={3} strokeLinejoin="round" />
            <Polyline points={toPoints(distance, width, height)} fill="none" stroke={colors.danger} strokeWidth={3} strokeLinejoin="round" />
          </Svg>
        ) : (
          !hasData && <Text style={styles.empty}>Percurso curto demais para gerar o gráfico.</Text>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  title: { color: colors.text, fontSize: 19 },
  legend: { flexDirection: 'row', gap: 20 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  swatch: { width: 18, height: 5, borderRadius: 3 },
  legendText: { color: colors.muted, fontSize: 16 },
  empty: { color: colors.muted, fontSize: 15, paddingTop: 30, textAlign: 'center' },
});
