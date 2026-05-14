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

export async function GET() {
  // TODO: Replace with real backend call, e.g.:
  // const res = await fetch(`${process.env.BACKEND_URL}/api/metrics`);
  // return NextResponse.json(await res.json());

  const globalRisk = +(22 + Math.random() * 3).toFixed(1);
  const suez = +(63 + Math.random() * 8).toFixed(1);
  const efficiency = +(92 + Math.random() * 4).toFixed(1);
  const weather = Math.floor(2 + Math.random() * 3);
  const congestion = +(38 + Math.random() * 7).toFixed(1);
  const geopolitical = +(28 + Math.random() * 6).toFixed(1);
  const trade = +(7.8 + Math.random() * 0.8).toFixed(1);

  const sign = (n: number, base: number, dec = 2) => {
    const d = +(n - base).toFixed(dec);
    return d >= 0 ? `+${d}%` : `${d}%`;
  };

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
}
