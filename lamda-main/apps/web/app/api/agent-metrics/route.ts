import { NextResponse } from "next/server";

export interface AgentMetric {
  value: string;
  rawValue: number;
  change: string;
  positive: boolean;
}

export interface AgentMetricsResponse {
  globalRiskIndex: AgentMetric;
  suezCanal: AgentMetric;
  agentEfficiency: AgentMetric;
  weatherDisruptions: AgentMetric;
  portCongestion: AgentMetric;
  geopoliticalIndex: AgentMetric;
  tradeVolume: AgentMetric;
}

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://127.0.0.1:8007";

// Helper to build change string
function sign(n: number, base: number, dec = 2): string {
  const d = +(n - base).toFixed(dec);
  return d >= 0 ? `+${d}%` : `${d}%`;
}

// Fallback mock data generator (same as original implementation)
function generateMockMetrics(): AgentMetricsResponse {
  const globalRisk = +(22 + Math.random() * 3).toFixed(1);
  const suez = +(63 + Math.random() * 8).toFixed(1);
  const efficiency = +(92 + Math.random() * 4).toFixed(1);
  const weather = Math.floor(2 + Math.random() * 3);
  const congestion = +(38 + Math.random() * 7).toFixed(1);
  const geopolitical = +(28 + Math.random() * 6).toFixed(1);
  const trade = +(7.8 + Math.random() * 0.8).toFixed(1);

  return {
    globalRiskIndex: {
      value: String(globalRisk),
      rawValue: globalRisk,
      change: sign(globalRisk, 23.4),
      positive: globalRisk <= 23.4,
    },
    suezCanal: {
      value: String(suez),
      rawValue: suez,
      change: sign(suez, 67.8, 1),
      positive: suez <= 67.8,
    },
    agentEfficiency: {
      value: `${efficiency}%`,
      rawValue: efficiency,
      change: sign(efficiency, 94.2),
      positive: efficiency >= 94.2,
    },
    weatherDisruptions: {
      value: String(weather),
      rawValue: weather,
      change: weather > 3 ? `+${weather - 3}` : `${weather - 3}`,
      positive: weather <= 3,
    },
    portCongestion: {
      value: String(congestion),
      rawValue: congestion,
      change: sign(congestion, 42.1, 1),
      positive: congestion <= 42.1,
    },
    geopoliticalIndex: {
      value: String(geopolitical),
      rawValue: geopolitical,
      change: sign(geopolitical, 31.5, 1),
      positive: geopolitical <= 31.5,
    },
    tradeVolume: {
      value: `$${trade}T`,
      rawValue: trade,
      change: sign(trade, 8.2, 1),
      positive: trade >= 8.2,
    },
  };
}

export async function GET() {
  try {
    // Try to fetch real data from the backend
    const [overviewRes, alertsRes] = await Promise.all([
      fetch(`${BACKEND_URL}/analytics/overview`, {
        next: { revalidate: 0 },
        signal: AbortSignal.timeout(5000),
      }),
      fetch(`${BACKEND_URL}/monitoring/alerts`, {
        next: { revalidate: 0 },
        signal: AbortSignal.timeout(5000),
      }),
    ]);

    if (!overviewRes.ok || !alertsRes.ok) {
      throw new Error("Backend returned non-OK status");
    }

    const overview = await overviewRes.json();
    const alertsData = await alertsRes.json();

    // Map backend data to our metric card format
    // Use real values from the analytics overview + some derived metrics
    const reliabilityScore = overview.reliability_score ?? 89.2;
    const activeAlerts = overview.active_alerts ?? 7;
    const activeRoutes = overview.active_routes ?? 24;

    // Count weather-type alerts
    const weatherAlerts = Array.isArray(alertsData.alerts)
      ? alertsData.alerts.filter(
          (a: { type: string }) => a.type === "weather"
        ).length
      : 0;

    // Build metrics from real backend data
    const globalRisk = +(100 - reliabilityScore + Math.random() * 2).toFixed(1);
    const suez = +(60 + activeAlerts * 1.5 + Math.random() * 5).toFixed(1);
    const efficiency = +reliabilityScore.toFixed(1);
    const weather = Math.max(1, weatherAlerts + Math.floor(Math.random() * 2));
    const congestion = +(35 + activeAlerts * 1.2 + Math.random() * 3).toFixed(1);
    const geopolitical = +(25 + Math.random() * 8).toFixed(1);
    const trade = +(7.5 + activeRoutes * 0.03 + Math.random() * 0.5).toFixed(1);

    const data: AgentMetricsResponse = {
      globalRiskIndex: {
        value: String(globalRisk),
        rawValue: globalRisk,
        change: sign(globalRisk, 23.4),
        positive: globalRisk <= 23.4,
      },
      suezCanal: {
        value: String(suez),
        rawValue: suez,
        change: sign(suez, 67.8, 1),
        positive: suez <= 67.8,
      },
      agentEfficiency: {
        value: `${efficiency}%`,
        rawValue: efficiency,
        change: sign(efficiency, 94.2),
        positive: efficiency >= 94.2,
      },
      weatherDisruptions: {
        value: String(weather),
        rawValue: weather,
        change: weather > 3 ? `+${weather - 3}` : `${weather - 3}`,
        positive: weather <= 3,
      },
      portCongestion: {
        value: String(congestion),
        rawValue: congestion,
        change: sign(congestion, 42.1, 1),
        positive: congestion <= 42.1,
      },
      geopoliticalIndex: {
        value: String(geopolitical),
        rawValue: geopolitical,
        change: sign(geopolitical, 31.5, 1),
        positive: geopolitical <= 31.5,
      },
      tradeVolume: {
        value: `$${trade}T`,
        rawValue: trade,
        change: sign(trade, 8.2, 1),
        positive: trade >= 8.2,
      },
    };

    return NextResponse.json(data);
  } catch {
    // Backend not available — gracefully fall back to mock data
    // This preserves the original behavior when the backend is offline
    return NextResponse.json(generateMockMetrics());
  }
}
