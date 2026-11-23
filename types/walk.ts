export type Coordinate = { latitude: number; longitude: number; timestamp: number };

export type WalkSummary = {
  id: string;
  date: string;
  distance: number; // KM
  duration: number; // segundos
  pace: number; // min/KM
  goal: number; // KM
  goalReached: boolean;
};

export type Walk = WalkSummary & { route: Coordinate[] };