"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search, Home, ChevronRight, ChevronDown,
  ShieldCheck, BrainCircuit, Ship, CloudSun, Anchor, Globe, TrendingUp,
  MoreVertical, ArrowUpRight, ArrowDownRight, Map, Maximize2, RotateCw,
  Zap, Cpu, ArrowDown, AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PortDropdown } from "@/components/dashboard/port-dropdown";
import { MapView } from "@/components/dashboard/map-view";
import type { AgentMetric } from "@/app/api/agent-metrics/route";
import type { RouteCalculationResponse, DetectedChokepoint } from "@/lib/routing-types";

// ---- Metric config (static, non-changing parts per metric) ----

const METRIC_CONFIG = [
  {
    id: "globalRiskIndex",
    title: "Global Risk Index",
    subtitle: "GSCPI ANALYSIS",
    icon: ShieldCheck,
    iconColor: "text-green-500",
    accentColor: "#22c55e",
    initialValue: "23.4",
    initialRaw: 23.4,
    initialChange: "+1.09%",
    initialPositive: true,
    seedHistory: [21.0, 22.5, 24.0, 23.0, 22.0, 23.5, 24.0, 23.4],
  },
  {
    id: "suezCanal",
    title: "Suez Canal",
    subtitle: "ROUTE STATUS",
    icon: Ship,
    iconColor: "text-red-400",
    accentColor: "#ef4444",
    initialValue: "67.8",
    initialRaw: 67.8,
    initialChange: "-12.5%",
    initialPositive: false,
    seedHistory: [72.0, 70.0, 68.0, 71.0, 69.0, 68.5, 67.0, 67.8],
  },
  {
    id: "agentEfficiency",
    title: "Agent Efficiency",
    subtitle: "7 AGENTS ACTIVE",
    icon: BrainCircuit,
    iconColor: "text-indigo-400",
    accentColor: "#22c55e",
    initialValue: "94.2%",
    initialRaw: 94.2,
    initialChange: "+2.10%",
    initialPositive: true,
    seedHistory: [90.0, 91.0, 93.0, 92.0, 94.0, 93.5, 94.5, 94.2],
  },
  {
    id: "weatherDisruptions",
    title: "Weather Disruptions",
    subtitle: "STORM TRACKING",
    icon: CloudSun,
    iconColor: "text-amber-400",
    accentColor: "#f59e0b",
    initialValue: "3",
    initialRaw: 3,
    initialChange: "+1",
    initialPositive: false,
    seedHistory: [2, 2, 3, 2, 3, 3, 4, 3],
  },
  {
    id: "portCongestion",
    title: "Port Congestion",
    subtitle: "TOP 20 PORTS",
    icon: Anchor,
    iconColor: "text-rose-400",
    accentColor: "#ef4444",
    initialValue: "42.1",
    initialRaw: 42.1,
    initialChange: "+3.8%",
    initialPositive: false,
    seedHistory: [38.0, 40.0, 41.0, 42.0, 40.0, 41.0, 42.0, 42.1],
  },
  {
    id: "geopoliticalIndex",
    title: "Geopolitical Index",
    subtitle: "STABILITY MONITOR",
    icon: Globe,
    iconColor: "text-blue-400",
    accentColor: "#22c55e",
    initialValue: "31.5",
    initialRaw: 31.5,
    initialChange: "-2.4%",
    initialPositive: true,
    seedHistory: [33.0, 32.5, 31.0, 32.0, 31.0, 31.5, 32.0, 31.5],
  },
  {
    id: "tradeVolume",
    title: "Trade Volume",
    subtitle: "GLOBAL THROUGHPUT",
    icon: TrendingUp,
    iconColor: "text-green-400",
    accentColor: "#22c55e",
    initialValue: "$8.2T",
    initialRaw: 8.2,
    initialChange: "+4.5%",
    initialPositive: true,
    seedHistory: [7.8, 7.9, 8.0, 8.1, 8.1, 8.2, 8.15, 8.2],
  },
] as const;

// ---- SVG chart path from history array ----

function generateChartPaths(history: number[]): { fill: string; line: string } {
  if (history.length < 2) {
    return { fill: "M 0 30 V 40 H 0 Z", line: "M 0 30" };
  }
  const min = Math.min(...history);
  const max = Math.max(...history);
  const range = max - min || 0.001;
  const step = 100 / (history.length - 1);

  const pts = history.map((v, i) => ({
    x: i * step,
    y: 40 - ((v - min) / range) * 30 - 5,
  }));

  const first = pts[0]!;
  let line = `M ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1]!;
    const curr = pts[i]!;
    const cp = (prev.x + curr.x) / 2;
    line += ` C ${cp.toFixed(1)} ${prev.y.toFixed(1)} ${cp.toFixed(1)} ${curr.y.toFixed(1)} ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }
  return { fill: line + " V 40 H 0 Z", line };
}

// ---- Nodes table data ----

const nodes = [
  { id: 1, name: "Shanghai Port", region: "Asia Pacific", risk: "87.4", d24h: "+5.24", d7d: "-2.1%", throughput: "49.3M TEU", impact: "$2.05B", status: "Critical" },
  { id: 2, name: "Rotterdam Hub", region: "Europe", risk: "23.1", d24h: "+0.18", d7d: "+0.2%", throughput: "35.8M TEU", impact: "$1.2B", status: "Stable" },
  { id: 3, name: "Los Angeles Port", region: "North America", risk: "45.2", d24h: "+3.90", d7d: "+1.5%", throughput: "21.7M TEU", impact: "$980M", status: "Elevated" },
  { id: 4, name: "Singapore Terminal", region: "Asia Pacific", risk: "18.8", d24h: "-1.44", d7d: "+0.9%", throughput: "62.3M TEU", impact: "$3.1B", status: "Stable" },
  { id: 5, name: "Hamburg Port", region: "Europe", risk: "33.5", d24h: "+1.75", d7d: "+1.0%", throughput: "22.4M TEU", impact: "$850M", status: "Elevated" },
  { id: 6, name: "Jebel Ali Terminal", region: "Middle East", risk: "52.2", d24h: "-4.02", d7d: "-2.2%", throughput: "18.7M TEU", impact: "$1.8B", status: "High" },
];

export default function DashboardPage() {
  const [sourceCity, setSourceCity] = useState("");
  const [destCity, setDestCity] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("monitor");
  const [riskThreshold, setRiskThreshold] = useState(62);
  const [routeData, setRouteData] = useState<RouteCalculationResponse | null>(null);

  const handleRouteCalculated = useCallback((data: RouteCalculationResponse | null) => {
    setRouteData(data);
  }, []);

  // Dynamic metric values (updated from backend)
  const [metricValues, setMetricValues] = useState<Record<string, AgentMetric>>(
    () =>
      Object.fromEntries(
        METRIC_CONFIG.map((m) => [
          m.id,
          { value: m.initialValue, rawValue: m.initialRaw, change: m.initialChange, positive: m.initialPositive },
        ])
      )
  );

  // Rolling history for chart generation (last 12 data points per metric)
  const [metricHistories, setMetricHistories] = useState<Record<string, number[]>>(
    () => Object.fromEntries(METRIC_CONFIG.map((m) => [m.id, [...m.seedHistory]]))
  );

  // Poll /api/agent-metrics every 30 seconds
  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch("/api/agent-metrics");
        if (!res.ok) return;
        const data: Record<string, AgentMetric> = await res.json();

        setMetricValues((prev) => ({ ...prev, ...data }));
        setMetricHistories((prev) => {
          const next = { ...prev };
          for (const [id, metric] of Object.entries(data)) {
            const existing = prev[id] ?? [];
            next[id] = [...existing, metric.rawValue].slice(-12);
          }
          return next;
        });
      } catch {
        // Backend not available yet — keep showing existing values
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 30_000);
    return () => clearInterval(interval);
  }, []);

  const filters = ["All Nodes", "Critical", "Stable", "Trends", "Map"];

  return (
    <div className="flex min-h-screen bg-black">
      {/* Center Content */}
      <div className="flex-1 p-8 mr-80 max-w-[1600px]">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 text-sm text-[#71717a]">
            <Home className="h-4 w-4" />
            <ChevronRight className="h-4 w-4 opacity-50" />
            <span className="hover:text-white transition-colors cursor-pointer">Supply Chain</span>
            <ChevronRight className="h-4 w-4 opacity-50" />
            <span className="text-white font-medium">Risk Dashboard</span>
          </div>
          <div className="flex-1 max-w-xl mx-8 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#71717a] group-focus-within:text-zinc-300 transition-colors" />
            <Input
              placeholder="Search nodes, routes, or agents..."
              className="w-full h-11 pl-11 bg-[#18181b] border-none rounded-2xl text-sm placeholder:text-[#52525b] focus-visible:ring-1 focus-visible:ring-zinc-500"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
              <kbd className="pointer-events-none inline-flex h-6 select-none items-center gap-1 rounded bg-[#27272a] px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-[#18181b] px-3 py-1.5 rounded-xl border border-white/5 cursor-pointer hover:border-white/15 transition-all">
            <div className="text-right">
              <div className="text-xs font-bold text-white">Devansh Behl</div>
              <div className="text-[10px] text-[#52525b]">Admin</div>
            </div>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-zinc-500 to-zinc-300 border-2 border-[#18181b] flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">DB</span>
            </div>
          </div>
        </header>

        {/* Risk Intelligence — 7 dynamic agent metric cards */}
        <div className="mb-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-xs text-[#52525b] font-medium">Real-time • Last sync: 30s ago</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Risk <span className="text-gradient">Intelligence</span>
              </h2>
            </div>
            <div className="flex gap-2">
              {["All Regions", "Critical Routes", "24H"].map((label) => (
                <Button
                  key={label}
                  variant="outline"
                  size="sm"
                  className="h-8 border-[#27272a] bg-transparent text-[#a1a1aa] hover:text-white text-xs hover:border-white/20 transition-all"
                >
                  {label} <ChevronDown className="ml-2 h-3 w-3" />
                </Button>
              ))}
            </div>
          </div>

          {/* Agent Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {METRIC_CONFIG.map((m) => {
              const Icon = m.icon;
              const metric = metricValues[m.id] ?? {
                value: m.initialValue,
                rawValue: m.initialRaw,
                change: m.initialChange,
                positive: m.initialPositive,
              };
              const history = metricHistories[m.id] ?? [...m.seedHistory];
              const { fill: fillPath, line: linePath } = generateChartPaths(history);

              return (
                <motion.div
                  key={m.id}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative overflow-hidden rounded-[2rem] bg-[#09090b] border border-white/5 p-6 h-64 flex flex-col justify-between group cursor-pointer hover:shadow-[0_0_40px_-15px_rgba(255,255,255,0.15)] hover:border-white/10 transition-all duration-500"
                >
                  <div className="flex justify-between items-start z-10">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-[#18181b] border border-white/5 flex items-center justify-center">
                        <Icon className={cn("h-5 w-5", m.iconColor)} />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{m.subtitle}</div>
                        <div className="text-sm font-bold text-white">{m.title}</div>
                      </div>
                    </div>
                    <button className="text-muted-foreground hover:text-white transition-colors">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="z-10 mt-4">
                    <div className="text-xs text-muted-foreground mb-1">Risk Score</div>
                    <motion.div
                      key={metric.value}
                      initial={{ opacity: 0.4, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="text-3xl font-extrabold tracking-tight text-white"
                    >
                      {metric.value}
                    </motion.div>
                    <div
                      className={cn(
                        "inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-full text-xs font-bold w-fit",
                        metric.positive ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                      )}
                    >
                      {metric.positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {metric.change}
                    </div>
                  </div>

                  {/* Dynamic background chart — updates with each API response */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 z-0 opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                    <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id={`g-${m.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={m.accentColor} stopOpacity="0.5" />
                          <stop offset="100%" stopColor={m.accentColor} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={fillPath} fill={`url(#g-${m.id})`} />
                      <path d={linePath} fill="none" stroke={m.accentColor} strokeWidth="2" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Route Visualization Map — driven by the right-panel dropdowns */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                <span className="text-xs text-[#52525b] uppercase font-semibold tracking-wider">Live Route Visualization</span>
              </div>
              <h3 className="text-xl font-bold text-white">Route Map</h3>
            </div>
          </div>
          <MapView
            sourceCity={sourceCity}
            destCity={destCity}
            className="h-96"
            onRouteCalculated={handleRouteCalculated}
          />
        </div>

        {/* Supply Chain Nodes Table */}
        <div className="rounded-[2rem] bg-[#09090b] border border-white/5 p-6 overflow-hidden hover:border-white/10 transition-all duration-500">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="h-2 w-2 rounded-full bg-green-500"
                />
                <span className="text-xs text-[#52525b] uppercase font-semibold tracking-wider">Live Monitoring</span>
              </div>
              <h3 className="text-xl font-bold text-white">Supply Chain Nodes</h3>
            </div>
            <div className="flex items-center gap-2">
              {filters.map((f) => {
                const key = f === "All Nodes" ? "all" : f.toLowerCase();
                return (
                  <Button
                    key={f}
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveFilter(key)}
                    className={cn(
                      "rounded-full text-xs h-8 px-4",
                      activeFilter === key
                        ? "bg-[#3f3f46] text-white"
                        : "text-[#71717a] hover:text-white hover:bg-[#27272a]"
                    )}
                  >
                    {f === "Map" && <Map className="h-3 w-3 mr-1.5" />}
                    {f}
                  </Button>
                );
              })}
              <Button variant="ghost" size="sm" className="text-[#71717a] text-xs hover:text-white ml-2">
                View all →
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-[#52525b] border-b border-[#1f1f22]">
                  <th className="text-left py-4 pl-4 font-medium w-12">#</th>
                  <th className="text-left py-4 font-medium">Node</th>
                  <th className="text-right py-4 font-medium">Risk Score</th>
                  <th className="text-right py-4 font-medium">24h Δ</th>
                  <th className="text-right py-4 font-medium">7d Trend</th>
                  <th className="text-right py-4 font-medium">Throughput</th>
                  <th className="text-right py-4 font-medium">Est. Impact</th>
                  <th className="text-right py-4 pr-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {nodes.map((node, i) => (
                  <tr
                    key={node.id}
                    className="group/row cursor-pointer border-b border-[#1f1f22] last:border-0 hover:bg-[#18181b]/50 transition-all"
                  >
                    <td className="py-4 pl-4 text-xs text-[#71717a] font-mono">#{i + 1}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[#18181b] flex items-center justify-center border border-white/5">
                          <Ship className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">{node.name}</div>
                          <div className="text-[10px] text-[#71717a] mt-1">{node.region}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <span
                        className={cn(
                          "text-sm font-mono font-bold",
                          parseFloat(node.risk) > 50
                            ? "text-red-400"
                            : parseFloat(node.risk) > 30
                              ? "text-amber-400"
                              : "text-green-400"
                        )}
                      >
                        {node.risk}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md",
                          node.d24h.startsWith("+") ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                        )}
                      >
                        {node.d24h.startsWith("+") ? (
                          <ArrowUpRight className="h-3 w-3" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3" />
                        )}
                        {node.d24h}%
                      </span>
                    </td>
                    <td className="py-4 text-right text-xs font-mono text-white">{node.d7d}</td>
                    <td className="py-4 text-right text-xs font-medium text-[#a1a1aa]">{node.throughput}</td>
                    <td className="py-4 text-right text-xs font-medium text-white">{node.impact}</td>
                    <td className="py-4 pr-4 text-right">
                      <span
                        className={cn(
                          "inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold",
                          node.status === "Critical" && "bg-red-500/20 text-red-400",
                          node.status === "High" && "bg-red-500/10 text-red-300",
                          node.status === "Elevated" && "bg-amber-500/20 text-amber-400",
                          node.status === "Stable" && "bg-green-500/20 text-green-400"
                        )}
                      >
                        {node.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Panel — source/dest dropdowns here drive the map above */}
      <aside className="fixed right-0 top-0 z-40 h-screen w-80 bg-background border-l border-[#1f1f22] flex flex-col p-6 overflow-y-auto">
        {/* Alert */}
        <div className="flex items-center justify-between mb-8 text-xs font-medium p-2 -m-2 rounded-xl hover:bg-red-500/5 cursor-pointer transition-all flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <span className="text-red-400">Suez Canal: Congestion Alert</span>
          </div>
          <span className="text-[#52525b] font-mono">16:09:46</span>
        </div>

        {/* Route Analysis Card */}
        <div className="rounded-[2rem] bg-[#09090b] p-1 border border-white/5 hover:border-white/10 transition-all duration-500 flex-shrink-0">
          <div className="p-5">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Route Analysis</h3>
                <p className="text-xs text-[#52525b] mt-1">Source & Destination</p>
              </div>
              <Button size="icon" variant="ghost" className="h-8 w-8 text-[#52525b] hover:text-white rounded-lg hover:bg-[#18181b]">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Tabs */}
            <div className="bg-[#18181b] p-1 rounded-xl flex items-center mb-6">
              {["Monitor", "Deploy", "Analyze"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={cn(
                    "flex-1 text-xs font-medium py-2 rounded-lg transition-all relative z-10",
                    activeTab === tab.toLowerCase()
                      ? "text-white bg-[#27272a] shadow-lg"
                      : "text-[#71717a] hover:text-[#a1a1aa]"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Agent Status */}
            <div className="flex items-center justify-between mb-6 px-1">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 bg-[#18181b] rounded-lg flex items-center justify-center border border-white/5">
                  <Cpu className="h-4 w-4 text-indigo-400" />
                </div>
                <div>
                  <div className="text-[10px] text-[#52525b] font-medium uppercase">Active Agents</div>
                  <div className="text-sm font-bold text-white">7 / 7 Online</div>
                </div>
              </div>
              <Button size="icon" variant="outline" className="h-8 w-8 rounded-lg border-[#27272a] bg-transparent hover:bg-[#27272a]">
                <RotateCw className="h-3 w-3 text-[#71717a]" />
              </Button>
            </div>

            {/* Port Dropdowns — selecting here updates the map in main content */}
            <div className="space-y-3 mb-6">
              <PortDropdown
                value={sourceCity}
                onChange={setSourceCity}
                placeholder="Select source port..."
                markerColor="#22c55e"
                label="Source City"
              />

              <div className="relative flex justify-center -my-5 z-10">
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="h-8 w-8 rounded-full bg-[#27272a] border-4 border-[#09090b] flex items-center justify-center shadow-lg"
                >
                  <ArrowDown className="h-4 w-4 text-indigo-400" />
                </motion.div>
              </div>

              <PortDropdown
                value={destCity}
                onChange={setDestCity}
                placeholder="Select destination port..."
                markerColor="#ef4444"
                label="Destination City"
              />
            </div>

            {/* Threshold Slider */}
            <div className="mb-6 px-1">
              <div className="flex justify-between text-xs mb-3">
                <span className="text-[#a1a1aa]">Alert Threshold</span>
                <span className="text-white font-mono">{riskThreshold}%</span>
              </div>
              <div className="relative h-2 bg-[#18181b] rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-zinc-700 via-zinc-400 to-white rounded-full"
                  style={{ width: `${riskThreshold}%` }}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={riskThreshold}
                  onChange={(e) => setRiskThreshold(Number(e.target.value))}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
              <div className="flex justify-between text-[10px] text-[#52525b] mt-2 font-mono">
                <span>LOW RISK</span>
                <span>HIGH RISK</span>
              </div>
            </div>

            {/* TGN Sync */}
            <div className="flex justify-between items-center text-xs mb-6 px-1">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                <span className="text-[#71717a]">TGN Sync Interval</span>
              </div>
              <span className="text-white font-mono">~30 min</span>
            </div>

            {/* Run Analysis */}
            <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white h-12 rounded-xl font-bold shadow-lg border border-white/10 hover:border-white/20">
              <span className="flex items-center gap-2">
                Run Analysis <Zap className="h-4 w-4" />
              </span>
            </Button>
          </div>
        </div>

        {/* ── Detected Chokepoints Panel ── */}
        <AnimatePresence>
          {routeData && (
            <motion.div
              key="chokepoints"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mt-4 rounded-[2rem] bg-[#09090b] border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden"
            >
              <div className="p-5">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle className="h-3 w-3 text-orange-400" />
                      <span className="text-[10px] text-[#52525b] uppercase font-semibold tracking-wider">
                        Route Risk Analysis
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white">Detected Chokepoints</h4>
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-1 rounded-full",
                    routeData.detectedChokepoints.length === 0
                      ? "bg-green-500/15 text-green-400"
                      : routeData.detectedChokepoints.some(c => c.severity === "critical")
                        ? "bg-red-500/15 text-red-400"
                        : "bg-amber-500/15 text-amber-400"
                  )}>
                    {routeData.detectedChokepoints.length === 0
                      ? "Clear"
                      : `${routeData.detectedChokepoints.length} found`}
                  </span>
                </div>

                {/* Empty state */}
                {routeData.detectedChokepoints.length === 0 && (
                  <div className="flex flex-col items-center gap-2 py-4">
                    <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center">
                      <ShieldCheck className="h-4 w-4 text-green-400" />
                    </div>
                    <p className="text-xs text-[#52525b] text-center">No major chokepoints on this route.</p>
                  </div>
                )}

                {/* Chokepoint list */}
                {routeData.detectedChokepoints.length > 0 && (
                  <ul className="space-y-2">
                    {routeData.detectedChokepoints.map((cp: DetectedChokepoint, idx) => {
                      const dotColor = cp.severity === "critical"
                        ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.7)]"
                        : cp.severity === "high"
                          ? "bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.7)]"
                          : "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.7)]";
                      const labelColor = cp.severity === "critical"
                        ? "text-red-400"
                        : cp.severity === "high"
                          ? "text-orange-400"
                          : "text-amber-400";
                      const badgeBg = cp.severity === "critical"
                        ? "bg-red-500/10 text-red-400"
                        : cp.severity === "high"
                          ? "bg-orange-500/10 text-orange-400"
                          : "bg-amber-500/10 text-amber-400";

                      return (
                        <motion.li
                          key={cp.id}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.06 }}
                          className="flex items-start gap-3 rounded-xl bg-[#18181b] border border-white/5 p-3"
                        >
                          <div className="mt-1 flex-shrink-0">
                            <span className={`block w-2 h-2 rounded-full ${dotColor}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <span className={`text-[11px] font-bold truncate ${labelColor}`}>
                                {cp.name}
                              </span>
                              <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full flex-shrink-0 ${badgeBg}`}>
                                {cp.severity}
                              </span>
                            </div>
                            <p className="text-[10px] text-[#52525b] leading-tight">
                              {cp.description}
                            </p>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>
    </div>
  );
}
