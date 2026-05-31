import * as turf from '@turf/turf';
import type { Feature, LineString, Polygon } from 'geojson';
import type { DetectedChokepoint } from './routing-types';

interface ChokepointDefinition {
  id: string;
  name: string;
  description: string;
  severity: DetectedChokepoint['severity'];
  center: [number, number]; // [lng, lat]
  bbox: [number, number, number, number]; // [minLng, minLat, maxLng, maxLat]
}

// Major maritime chokepoints defined as bounding boxes
const CHOKEPOINTS: ChokepointDefinition[] = [
  {
    id: 'strait-of-malacca',
    name: 'Strait of Malacca',
    description: '~80,000 vessels/year — gateway between Pacific and Indian Ocean',
    severity: 'critical',
    center: [103.5, 1.5],
    bbox: [99.5, -2.0, 106.5, 5.5],
  },
  {
    id: 'strait-of-hormuz',
    name: 'Strait of Hormuz',
    description: '~20% of global oil supply passes through this 50km-wide passage',
    severity: 'critical',
    center: [56.5, 26.5],
    bbox: [55.0, 25.0, 58.5, 28.0],
  },
  {
    id: 'suez-canal',
    name: 'Suez Canal',
    description: 'Connects Mediterranean to Red Sea — ~12% of global trade volume',
    severity: 'critical',
    center: [32.4, 30.2],
    bbox: [31.8, 27.5, 33.0, 32.0],
  },
  {
    id: 'bab-el-mandeb',
    name: 'Bab-el-Mandeb',
    description: 'Southern Red Sea gateway — critical for Europe–Asia traffic',
    severity: 'high',
    center: [43.3, 12.5],
    bbox: [42.0, 11.0, 45.0, 14.5],
  },
  {
    id: 'strait-of-gibraltar',
    name: 'Strait of Gibraltar',
    description: 'Atlantic–Mediterranean gateway — ~100,000 vessels/year',
    severity: 'high',
    center: [-5.4, 36.0],
    bbox: [-6.5, 35.0, -3.5, 37.0],
  },
  {
    id: 'panama-canal',
    name: 'Panama Canal',
    description: 'Pacific–Atlantic shortcut — saves ~15,000 km vs Cape Horn',
    severity: 'high',
    center: [-79.9, 9.0],
    bbox: [-80.5, 8.5, -79.0, 9.5],
  },
  {
    id: 'cape-of-good-hope',
    name: 'Cape of Good Hope',
    description: 'Africa southern bypass — Suez Canal alternative route',
    severity: 'medium',
    center: [18.5, -34.2],
    bbox: [16.5, -36.0, 21.0, -32.0],
  },
];

function bboxToPolygon(bbox: [number, number, number, number]): Feature<Polygon> {
  const [minLng, minLat, maxLng, maxLat] = bbox;
  return turf.polygon([[
    [minLng, minLat],
    [maxLng, minLat],
    [maxLng, maxLat],
    [minLng, maxLat],
    [minLng, minLat],
  ]]);
}

export class ChokepointService {
  detectChokepoints(route: Feature<LineString>): DetectedChokepoint[] {
    const detected: DetectedChokepoint[] = [];

    for (const cp of CHOKEPOINTS) {
      const polygon = bboxToPolygon(cp.bbox);
      if (turf.booleanIntersects(route, polygon)) {
        detected.push({
          id: cp.id,
          name: cp.name,
          center: cp.center,
          severity: cp.severity,
          description: cp.description,
        });
      }
    }

    // Sort by severity: critical first, then high, then medium
    const order: Record<DetectedChokepoint['severity'], number> = {
      critical: 0,
      high: 1,
      medium: 2,
    };
    return detected.sort((a, b) => order[a.severity] - order[b.severity]);
  }
}
