/**
 * Mapa do percurso, versão CELULAR (react-native-maps).
 * A versão WEB é o arquivo ao lado, WalkMap.web.tsx (Leaflet + OpenStreetMap): o bundler escolhe
 * pelo sufixo .web. Os dois exportam `WalkMap` com as mesmas props; as telas só importam
 * '@/integration/maps/WalkMap'.
 */
import type { Coordinate } from '@/types/walk';
import { colors } from '@/constants/colors';
import { radius } from '@/constants/layout';
import { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, type DimensionValue } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

type Props = {
  route: Coordinate[];
  /** Posição atual (caminhada ativa). */
  current?: { latitude: number; longitude: number } | null;
  /** live = acompanha a posição atual · false = enquadra o percurso inteiro */
  live?: boolean;
  height?: DimensionValue;
};

// padrão (iOS/fallback): react-native-maps
export function WalkMap({ route, current, live = false, height = 260 }: Props) {
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    if (live) {
      if (current) {
        mapRef.current?.animateCamera({ center: current, zoom: 17 }, { duration: 600 });
      }
    } else if (route.length > 1) {
      mapRef.current?.fitToCoordinates(route, {
        edgePadding: { top: 40, right: 40, bottom: 40, left: 40 },
        animated: false,
      });
    }
  }, [live, current, route]);

  const first = route[0];
  const last = route[route.length - 1];
  const empty = live && !current && route.length === 0;

  return (
    <View style={[styles.box, { height }]}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        userInterfaceStyle="dark"
        showsUserLocation={live}
        showsCompass={false}
        initialRegion={
          first
            ? { latitude: first.latitude, longitude: first.longitude, latitudeDelta: 0.01, longitudeDelta: 0.01 }
            : undefined
        }
        onMapReady={() => {
          if (!live && route.length > 1) {
            mapRef.current?.fitToCoordinates(route, {
              edgePadding: { top: 40, right: 40, bottom: 40, left: 40 },
              animated: false,
            });
          }
        }}
      >
        {route.length > 1 && <Polyline coordinates={route} strokeColor={colors.danger} strokeWidth={5} />}
        {first && (
          <Marker coordinate={first} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}>
            <View style={[styles.dot, { backgroundColor: colors.text }]} />
          </Marker>
        )}
        {!live && last && route.length > 1 && (
          <Marker coordinate={last} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}>
            <View style={[styles.dot, { backgroundColor: colors.primary }]} />
          </Marker>
        )}
      </MapView>
      {empty && (
        <View style={styles.overlay} pointerEvents="none">
          <Text style={styles.overlayText}>Aguardando sinal do GPS…</Text>
        </View>
      )}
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
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.text },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(43,0,71,0.85)' },
  overlayText: { color: colors.muted, fontSize: 16 },
});
