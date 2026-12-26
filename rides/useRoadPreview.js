import { useEffect, useState } from 'react';
import { loadRoadRoute } from './trip';

export function useRoadPreview(pickup, destination) {
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (!pickup || !destination) return;
    const request = new AbortController();
    let active = true;
    const timeout = setTimeout(() => request.abort(), 8500);
    loadRoadRoute(pickup.coordinate, destination.coordinate, request.signal)
      .catch(() => null)
      .then((road) => {
        if (active) setResult({ pickup, destination, road });
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      active = false;
      clearTimeout(timeout);
      request.abort();
    };
  }, [pickup, destination]);
  const current = result && result.pickup === pickup && result.destination === destination;
  const road = current ? result.road : null;
  const summary = road
    ? road.minutes + ' min · ' + road.km.toFixed(1) + ' km'
    : current
      ? 'Direct line · Road route unavailable'
      : 'Finding road route…';
  return { road, summary };
}
