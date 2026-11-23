import type { Coordinate } from '@/types/walk';
import { getCurrentPoint, requestLocationPermission, watchLocation, type LocationPoint } from '@/integration/device/location';
import { haversineKm } from '@/utils/distance';
import { useEffect, useRef, useState } from 'react';

const MAX_ACCURACY_M = 30; // ignora pontos muito imprecisos
const MAX_SPEED_MS = 8; // ~29 km/h: acima disso é salto do GPS, não caminhada

type TrackerStatus = 'requesting' | 'tracking' | 'denied' | 'error';

/** GPS → pontos → distância total (km). Só com a tela ligada. Mobile. */
export function useWalkTracker(enabled: boolean) {
  const [route, setRoute] = useState<Coordinate[]>([]);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState<LocationPoint | null>(null);
  const [status, setStatus] = useState<TrackerStatus>('requesting');
  const last = useRef<Coordinate | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let subscription: { remove: () => void } | null = null;
    let cancelled = false;

    const handlePoint = (point: LocationPoint) => {
      setCurrent(point);
      if (point.accuracy !== null && point.accuracy > MAX_ACCURACY_M) return;

      const next: Coordinate = {
        latitude: point.latitude,
        longitude: point.longitude,
        timestamp: point.timestamp,
      };
      const prev = last.current;
      if (prev) {
        const stepKm = haversineKm(prev, next);
        const seconds = (next.timestamp - prev.timestamp) / 1000;
        if (seconds > 0 && (stepKm * 1000) / seconds > MAX_SPEED_MS) return;
        setDistance((d) => d + stepKm);
      }
      last.current = next;
      setRoute((r) => [...r, next]);
    };

    (async () => {
      const granted = await requestLocationPermission();
      if (cancelled) return;
      if (!granted) return setStatus('denied');
      try {
        const first = await getCurrentPoint();
        if (first && !cancelled) setCurrent(first);
        subscription = await watchLocation(handlePoint);
        if (cancelled) subscription.remove();
        else setStatus('tracking');
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();

    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, [enabled]);

  return { route, distance, current, status };
}
