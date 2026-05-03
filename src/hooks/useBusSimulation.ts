import { useState, useEffect, useCallback } from 'react';
import { BusInstance, ROUTES, LatLng } from '../types';

// Simple linear interpolation between two points
const lerp = (start: number, end: number, t: number) => start + (end - start) * t;

const interpolatePath = (stops: { location: LatLng }[], progress: number): LatLng => {
  const totalSegments = stops.length - 1;
  const segmentIndex = Math.min(Math.floor(progress * totalSegments), totalSegments - 1);
  const segmentProgress = (progress * totalSegments) % 1;

  const start = stops[segmentIndex].location;
  const end = stops[segmentIndex + 1].location;

  return {
    lat: lerp(start.lat, end.lat, segmentProgress),
    lng: lerp(start.lng, end.lng, segmentProgress),
  };
};

export const useBusSimulation = () => {
  const [buses, setBuses] = useState<BusInstance[]>(() => {
    const fleet: BusInstance[] = [];
    ROUTES.forEach((route) => {
      // Create 2 buses for each route
      for (let i = 0; i < 2; i++) {
        fleet.push({
          id: `fleet-${route.id.split('-')[1]}-${i + 1}`,
          routeId: route.id,
          position: route.stops[0].location,
          progress: (i * 0.5) + (Math.random() * 0.2), // Stagger them
          speed: 0.0005 + Math.random() * 0.0015, 
          direction: 'forward' as const,
        });
      }
    });
    return fleet;
  });

  const updateBuses = useCallback(() => {
    setBuses(prevBuses => 
      prevBuses.map(bus => {
        const route = ROUTES.find(r => r.id === bus.routeId);
        if (!route) return bus;

        let newProgress = bus.progress + bus.speed;
        let newDirection = bus.direction;

        if (newProgress >= 1) {
          newProgress = 1;
          newDirection = 'backward';
        } else if (newProgress <= 0) {
          newProgress = 0;
          newDirection = 'forward';
        }

        // Adjust progress based on direction for ping-pong effect or simple loop
        // We'll do a simple continuous loop for this demo
        if (newProgress >= 1) newProgress = 0;

        const newPos = interpolatePath(route.stops, newProgress);

        return {
          ...bus,
          progress: newProgress,
          position: newPos,
        };
      })
    );
  }, []);

  useEffect(() => {
    const interval = setInterval(updateBuses, 100);
    return () => clearInterval(interval);
  }, [updateBuses]);

  return { buses };
};
