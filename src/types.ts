export type GestureState = "STEERING" | "INSPECT" | "AUTO_ROTATING" | "NO_HAND" | "PAUSED";

export interface DroppedPin {
  lat: number;
  lng: number;
  time: string;
}

export interface GlobeStats {
  diameter: string;
  spin: string;
  tilt: string;
  citiesTracked: number;
}
