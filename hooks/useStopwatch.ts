import { useEffect, useRef, useState } from 'react';

/** Cronômetro baseado no relógio (não perde tempo se o JS atrasar). Mobile. */
export function useStopwatch(running: boolean) {
  const [elapsed, setElapsed] = useState(0);
  const startedAt = useRef<number | null>(null);
  const accumulated = useRef(0);

  useEffect(() => {
    if (!running) return;
    startedAt.current = Date.now();
    const tick = () => {
      if (startedAt.current !== null) {
        setElapsed(Math.floor((accumulated.current + Date.now() - startedAt.current) / 1000));
      }
    };
    const timer = setInterval(tick, 500);
    return () => {
      clearInterval(timer);
      if (startedAt.current !== null) accumulated.current += Date.now() - startedAt.current;
      startedAt.current = null;
    };
  }, [running]);

  return elapsed;
}
