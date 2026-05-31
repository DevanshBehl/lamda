import type { Feature, LineString } from 'geojson';

// Key maritime passage waypoints [longitude, latitude]
const WP = {
  malacca:    [103.8, 1.4]  as [number, number],
  sunda:      [105.9, -6.0] as [number, number],  // Sunda Strait alternative
  ind_mid:    [68.0, -5.0]  as [number, number],  // Mid Indian Ocean
  aden:       [47.0, 12.0]  as [number, number],  // Gulf of Aden
  bab_mand:   [43.5, 11.5]  as [number, number],  // Bab-el-Mandeb
  red_sea_n:  [32.5, 28.0]  as [number, number],  // Red Sea north
  suez_med:   [32.3, 31.3]  as [number, number],  // Mediterranean exit of Suez
  med_e:      [27.0, 35.0]  as [number, number],  // Eastern Med
  med_w:      [4.5, 37.5]   as [number, number],  // Western Med
  gibraltar:  [-5.4, 36.0]  as [number, number],  // Strait of Gibraltar
  bay_biscay: [-4.0, 47.5]  as [number, number],  // Bay of Biscay / Celtic Sea
  atl_mid:    [-28.0, 30.0] as [number, number],  // North Atlantic mid
  atl_s:      [-24.0, 2.0]  as [number, number],  // South Atlantic crossing
  hormuz:     [56.8, 26.0]  as [number, number],  // Strait of Hormuz
  panama:     [-79.5, 8.9]  as [number, number],  // Panama Canal
  pac_mid:    [175.0, 12.0] as [number, number],  // Mid Pacific waypoint
  s_china:    [114.5, 17.0] as [number, number],  // South China Sea transit
  cape:       [19.0, -34.5] as [number, number],  // Cape of Good Hope
};

// Longitude bands to determine which sea lane to use
// A: East Asia / Western Pacific  (lng > 100)
// B: Indian Ocean / Middle East   (lng 40..100)
// C: Mediterranean / Europe       (lng -15..40)
// D: Americas East / Caribbean    (lng -90..-15)
// E: Americas West / East Pacific (lng <= -90)
function seaBand(lng: number): 'A' | 'B' | 'C' | 'D' | 'E' {
  if (lng > 100) return 'A';
  if (lng >= 40)  return 'B';
  if (lng >= -15) return 'C';
  if (lng >= -90) return 'D';
  return 'E';
}

// North Sea / Atlantic-facing ports need to exit the Mediterranean via Gibraltar.
// Mediterranean ports (Barcelona, Marseille, Piraeus) do NOT need Gibraltar.
function isAtlanticEurope(lng: number, lat: number): boolean {
  return lat > 49 || (lng < -2 && lat > 36);
}

function buildWaypointChain(
  origin: [number, number],
  destination: [number, number]
): [number, number][] {
  const fromBand = seaBand(origin[0]);
  const toBand   = seaBand(destination[0]);
  const key = `${fromBand}->${toBand}`;
  const chain: [number, number][] = [];

  // Extra Atlantic waypoints only used when dest/src is a North-Sea or Atlantic port
  const destAtlantic = toBand === 'C' && isAtlanticEurope(destination[0], destination[1]);
  const srcAtlantic  = fromBand === 'C' && isAtlanticEurope(origin[0], origin[1]);

  switch (key) {
    // Same band — direct path, no major chokepoints
    case 'A->A': break;
    case 'B->B': break;
    case 'C->C':
      // Both Atlantic-facing → trans-North-Sea
      if (srcAtlantic && destAtlantic) chain.push(WP.bay_biscay);
      break;
    case 'D->D': chain.push(WP.atl_mid); break;
    case 'E->E': break;

    // East Asia ↔ Indian Ocean / Middle East
    case 'A->B': chain.push(WP.s_china, WP.malacca); break;
    case 'B->A': chain.push(WP.malacca, WP.s_china); break;

    // East Asia → Europe
    case 'A->C':
      chain.push(WP.s_china, WP.malacca, WP.ind_mid, WP.aden, WP.bab_mand,
                 WP.red_sea_n, WP.suez_med, WP.med_e, WP.med_w);
      if (destAtlantic) chain.push(WP.gibraltar, WP.bay_biscay);
      break;
    case 'C->A':
      if (srcAtlantic) chain.push(WP.bay_biscay, WP.gibraltar);
      chain.push(WP.med_w, WP.med_e, WP.suez_med, WP.red_sea_n,
                 WP.bab_mand, WP.aden, WP.ind_mid, WP.malacca, WP.s_china);
      break;

    // East Asia ↔ Americas East (via Panama)
    case 'A->D':
      chain.push(WP.s_china, WP.pac_mid, WP.panama);
      break;
    case 'D->A':
      chain.push(WP.panama, WP.pac_mid, WP.s_china);
      break;

    // East Asia ↔ Americas West (direct Pacific)
    case 'A->E':
    case 'E->A':
      chain.push(WP.pac_mid);
      break;

    // Indian Ocean / Middle East → Europe
    case 'B->C':
      chain.push(WP.aden, WP.bab_mand, WP.red_sea_n, WP.suez_med, WP.med_e, WP.med_w);
      if (destAtlantic) chain.push(WP.gibraltar, WP.bay_biscay);
      break;
    case 'C->B':
      if (srcAtlantic) chain.push(WP.bay_biscay, WP.gibraltar);
      chain.push(WP.med_w, WP.med_e, WP.suez_med, WP.red_sea_n, WP.bab_mand, WP.aden);
      break;

    // Indian Ocean / Middle East ↔ Americas
    case 'B->D':
      chain.push(WP.aden, WP.bab_mand, WP.red_sea_n, WP.suez_med,
                 WP.med_e, WP.med_w, WP.gibraltar, WP.atl_mid);
      break;
    case 'D->B':
      chain.push(WP.atl_mid, WP.gibraltar, WP.med_w, WP.med_e,
                 WP.suez_med, WP.red_sea_n, WP.bab_mand, WP.aden);
      break;
    case 'B->E':
      chain.push(WP.ind_mid, WP.cape, WP.atl_s, WP.atl_mid,
                 [-60, 20] as [number, number], WP.panama);
      break;
    case 'E->B':
      chain.push(WP.panama, [-60, 20] as [number, number],
                 WP.atl_mid, WP.atl_s, WP.cape, WP.ind_mid);
      break;

    // Europe ↔ Americas East (trans-Atlantic)
    case 'C->D':
      chain.push(srcAtlantic ? WP.bay_biscay : WP.gibraltar, WP.atl_mid);
      break;
    case 'D->C':
      chain.push(WP.atl_mid, destAtlantic ? WP.bay_biscay : WP.gibraltar);
      break;

    // Europe ↔ Americas West (via Panama + Atlantic)
    case 'C->E':
      chain.push(WP.gibraltar, WP.atl_mid, WP.atl_s, WP.panama);
      break;
    case 'E->C':
      chain.push(WP.panama, WP.atl_s, WP.atl_mid, WP.gibraltar);
      if (destAtlantic) chain.push(WP.bay_biscay);
      break;

    // Americas East ↔ West (Panama)
    case 'D->E':
    case 'E->D':
      chain.push(WP.panama);
      break;
  }

  return chain;
}

// Interpolate smooth path between waypoints with a fixed number of segments each
function interpolate(waypoints: [number, number][], stepsPerSeg = 12): [number, number][] {
  if (waypoints.length < 2) return waypoints;
  const result: [number, number][] = [];

  for (let i = 0; i < waypoints.length - 1; i++) {
    const [x0, y0] = waypoints[i]!;
    const [x1, y1] = waypoints[i + 1]!;
    for (let s = i === 0 ? 0 : 1; s <= stepsPerSeg; s++) {
      const t = s / stepsPerSeg;
      // Slight cubic ease to add natural curvature
      const smooth = t * t * (3 - 2 * t);
      result.push([x0 + (x1 - x0) * smooth, y0 + (y1 - y0) * smooth]);
    }
  }

  return result;
}

export class MaritimeRoutingService {
  private readonly apiKey: string | undefined;

  constructor() {
    this.apiKey = process.env.SEAROUTES_API_KEY;
  }

  async calculateRoute(
    origin: [number, number],
    destination: [number, number]
  ): Promise<Feature<LineString>> {
    if (this.apiKey) {
      try {
        return await this.fetchFromSearoutes(origin, destination);
      } catch (err) {
        console.warn('[MaritimeRoutingService] Searoutes API failed, using mock:', err);
      }
    }
    return this.generateMockRoute(origin, destination);
  }

  private async fetchFromSearoutes(
    origin: [number, number],
    destination: [number, number]
  ): Promise<Feature<LineString>> {
    // Searoutes API endpoint: https://api.searoutes.com/route/v2/sea/{lat0},{lng0};{lat1},{lng1}
    const url =
      `https://api.searoutes.com/route/v2/sea/` +
      `${origin[1]},${origin[0]};${destination[1]},${destination[0]}`;

    const res = await fetch(url, {
      headers: { 'x-api-key': this.apiKey!, Accept: 'application/json' },
      next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error(`Searoutes HTTP ${res.status}`);

    const geojson = await res.json();
    const lineFeature = (geojson.features as Feature[]).find(
      (f) => f.geometry.type === 'LineString'
    );
    if (!lineFeature) throw new Error('No LineString in Searoutes response');
    return lineFeature as Feature<LineString>;
  }

  // Waypoint-based mock that respects real maritime corridors
  private generateMockRoute(
    origin: [number, number],
    destination: [number, number]
  ): Feature<LineString> {
    const chain = buildWaypointChain(origin, destination);
    const allPoints: [number, number][] = [origin, ...chain, destination];
    const coordinates = interpolate(allPoints, 14);

    return {
      type: 'Feature',
      properties: { source: 'mock' },
      geometry: {
        type: 'LineString',
        coordinates,
      },
    };
  }
}
