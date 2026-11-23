/**
 * Mapa do percurso, versão WEB (Leaflet + OpenStreetMap).
 * A versão do CELULAR é o arquivo ao lado, WalkMap.tsx (react-native-maps). Mesmas props.
 */
import type { Coordinate } from '@/types/walk';
import { colors } from '@/constants/colors';
import { radius } from '@/constants/layout';
/**
 * Mapa do percurso, versão WEB (Leaflet + OpenStreetMap).
 * A versão do CELULAR é o arquivo ao lado, WalkMap.tsx (react-native-maps). Mesmas props.
 */
import type { LatLngTuple } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo } from 'react';
import { CircleMarker, MapContainer, Polyline, TileLayer, useMap } from 'react-leaflet';
import { StyleSheet, View, type DimensionValue } from 'react-native';

type Props = {
  route: Coordinate[];
  current?: { latitude: number; longitude: number } | null;
  live?: boolean;
  height?: DimensionValue;
};

const DEFAULT_CENTER: LatLngTuple = [-23.5505, -46.6333];
const STYLE_ID = 'ultraride-leaflet-theme';

// Tema escuro só nos tiles; a atribuição do OpenStreetMap continua visível.
function ensureTheme() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    .ur-tiles { filter: invert(1) hue-rotate(190deg) brightness(0.85) contrast(0.9) saturate(0.6); }
    .leaflet-container { background: ${colors.surface}; font-family: inherit; }
    .leaflet-control-attribution { background: rgba(0,0,0,0.75) !important; color: ${colors.muted} !important; }
    .leaflet-control-attribution a { color: ${colors.text} !important; }
  `;
  document.head.appendChild(style);
}

function FitBounds({ positions }: { positions: LatLngTuple[] }) {
  const map = useMap();
  useEffect(() => {
    if (positions.length > 1) map.fitBounds(positions, { padding: [28, 28] });
    else if (positions.length === 1) map.setView(positions[0], 16);
  }, [map, positions]);
  return null;
}

// web: react-leaflet + tiles do OpenStreetMap
export function WalkMap({ route, current, height = 320 }: Props) {
  useEffect(ensureTheme, []);

  const positions = useMemo<LatLngTuple[]>(() => {
    const points = route.map((c): LatLngTuple => [c.latitude, c.longitude]);
    if (points.length === 0 && current) points.push([current.latitude, current.longitude]);
    return points;
  }, [route, current]);

  const first = positions[0];
  const last = positions[positions.length - 1];

  return (
    // O contêiner precisa de altura definida, senão o mapa não aparece.
    <View style={[styles.box, { height }]}>
      <MapContainer
        center={first ?? DEFAULT_CENTER}
        zoom={15}
        scrollWheelZoom
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          className="ur-tiles"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors'
        />
        {positions.length > 1 && <Polyline positions={positions} pathOptions={{ color: colors.danger, weight: 5 }} />}
        {first && (
          <CircleMarker center={first} radius={7} pathOptions={{ color: colors.text, fillColor: colors.text, fillOpacity: 1 }} />
        )}
        {last && positions.length > 1 && (
          <CircleMarker center={last} radius={8} pathOptions={{ color: colors.text, weight: 2, fillColor: colors.primary, fillOpacity: 1 }} />
        )}
        <FitBounds positions={positions} />
      </MapContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: '100%',
    overflow: 'hidden',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
});
