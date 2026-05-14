import { NextRequest, NextResponse } from 'next/server';
import { MaritimeRoutingService } from '@/lib/maritime-routing-service';
import { ChokepointService } from '@/lib/chokepoint-service';
import type { RouteCalculationRequest, RouteCalculationResponse } from '@/lib/routing-types';

const routingService = new MaritimeRoutingService();
const chokepointService = new ChokepointService();

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: RouteCalculationRequest;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { origin, destination } = body;

  if (
    !Array.isArray(origin) || origin.length !== 2 ||
    !Array.isArray(destination) || destination.length !== 2 ||
    !isFinite(origin[0]) || !isFinite(origin[1]) ||
    !isFinite(destination[0]) || !isFinite(destination[1])
  ) {
    return NextResponse.json(
      { error: 'origin and destination must be [longitude, latitude] pairs' },
      { status: 422 }
    );
  }

  const originCoord  = origin  as [number, number];
  const destCoord    = destination as [number, number];

  try {
    const route = await routingService.calculateRoute(originCoord, destCoord);
    const detectedChokepoints = chokepointService.detectChokepoints(route);

    const response: RouteCalculationResponse = { route, detectedChokepoints };
    return NextResponse.json(response);
  } catch (err) {
    console.error('[/api/v1/routing/calculate] Error:', err);
    return NextResponse.json({ error: 'Route calculation failed' }, { status: 500 });
  }
}
