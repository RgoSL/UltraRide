import * as Location from 'expo-location';

export type LocationPoint = {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  timestamp: number;
};

/** Pede permissão de localização com o app aberto (sem segundo plano). */
export async function requestLocationPermission(): Promise<boolean> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === 'granted';
}

export async function getCurrentPoint(): Promise<LocationPoint | null> {
  try {
    const { coords, timestamp } = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
    return { latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy, timestamp };
  } catch {
    return null;
  }
}

/** Acompanha a posição enquanto a tela está ligada. Chame `.remove()` para parar. */
export function watchLocation(onPoint: (point: LocationPoint) => void) {
  return Location.watchPositionAsync(
    { accuracy: Location.Accuracy.BestForNavigation, distanceInterval: 4, timeInterval: 1000 },
    ({ coords, timestamp }) =>
      onPoint({
        latitude: coords.latitude,
        longitude: coords.longitude,
        accuracy: coords.accuracy,
        timestamp,
      }),
  );
}
