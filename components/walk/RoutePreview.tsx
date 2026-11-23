import type { Coordinate } from '@/types/walk';
import { colors } from '@/constants/colors';
import { useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Polyline } from 'react-native-svg';

type Props = { route: Coordinate[]; height?: number };

/** Miniatura do percurso desenhada em SVG (sem mapa). */
export function RoutePreview({ route, height = 110 }: Props) {
  const { points, start, end } = useMemo(() => {
    if (route.length < 2) return { points: '', start: null, end: null };
    const lat0 = route[0].latitude;
    const kx = Math.cos((lat0 * Math.PI) / 180);
    const xs = route.map((c) => c.longitude * kx);
    const ys = route.map((c) => -c.latitude);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const span = Math.max(maxX - minX, maxY - minY) || 1;
    const pad = 8;
    const scale = (100 - pad * 2) / span;
    const ox = pad + ((100 - pad * 2) - (maxX - minX) * scale) / 2;
    const oy = pad + ((100 - pad * 2) - (maxY - minY) * scale) / 2;
    const pts = xs.map((x, i): [number, number] => [ox + (x - minX) * scale, oy + (ys[i] - minY) * scale]);
    return { points: pts.map(([x, y]) => `${x},${y}`).join(' '), start: pts[0], end: pts[pts.length - 1] };
  }, [route]);

  return (
    <View style={{ height, aspectRatio: 1 }}>
      <Svg width="100%" height="100%" viewBox="0 0 100 100">
        {!!points && (
          <>
            <Polyline points={points} fill="none" stroke={colors.danger} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
            {start && <Circle cx={start[0]} cy={start[1]} r={3.5} fill={colors.text} />}
            {end && <Circle cx={end[0]} cy={end[1]} r={3.5} fill={colors.primary} />}
          </>
        )}
      </Svg>
    </View>
  );
}
