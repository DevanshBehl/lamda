import type { Feature, LineString } from 'geojson';

export interface DetectedChokepoint {
  id: string;
  name: string;
  center: [number, number]; // [lng, lat]
  severity: 'critical' | 'high' | 'medium';
  description: string;
}

export interface RouteCalculationRequest {
  origin: [number, number]; // [lng, lat]
  destination: [number, number]; // [lng, lat]
}

export interface RouteCalculationResponse {
  route: Feature<LineString>;
  detectedChokepoints: DetectedChokepoint[];
}
