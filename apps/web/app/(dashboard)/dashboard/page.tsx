"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search, Home, ChevronRight, ChevronDown, User, LogOut, Settings,
  ShieldCheck, BrainCircuit, Ship, CloudSun, Anchor, Globe, TrendingUp,
  MoreVertical, ArrowUpRight, ArrowDownRight, Map, Maximize2, RotateCw,
  Zap, Cpu, MapPin, ArrowDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

const metrics = [
  { title: "Global Risk Index", subtitle: "GSCPI ANALYSIS", value: "23.4", change: "+1.09%", positive: true, color: "#22c55e", icon: ShieldCheck, iconColor: "text-green-500", chart: "M 0 30 Q 10 25 20 30 T 40 20 T 60 10 T 80 20 T 100 5 V 40 H 0 Z" },
  { title: "Suez Canal", subtitle: "ROUTE STATUS", value: "67.8", change: "-12.5%", positive: false, color: "#ef4444", icon: Ship, iconColor: "text-red-400", chart: "M 0 10 Q 20 20 40 25 T 60 30 T 80 35 T 100 38 V 40 H 0 Z" },
  { title: "Agent Efficiency", subtitle: "7 AGENTS ACTIVE", value: "94.2%", change: "+2.10%", positive: true, color: "#22c55e", icon: BrainCircuit, iconColor: "text-indigo-400", chart: "M 0 30 Q 20 20 40 20 T 60 10 T 80 15 T 100 5 V 40 H 0 Z" },
  { title: "Weather Disruptions", subtitle: "STORM TRACKING", value: "3", change: "+1", positive: false, color: "#f59e0b", icon: CloudSun, iconColor: "text-amber-400", chart: "M 0 35 Q 15 20 30 30 T 50 15 T 70 25 T 100 10 V 40 H 0 Z" },
  { title: "Port Congestion", subtitle: "TOP 20 PORTS", value: "42.1", change: "+3.8%", positive: false, color: "#ef4444", icon: Anchor, iconColor: "text-rose-400", chart: "M 0 20 Q 20 30 40 25 T 60 35 T 80 30 T 100 35 V 40 H 0 Z" },
  { title: "Geopolitical Index", subtitle: "STABILITY MONITOR", value: "31.5", change: "-2.4%", positive: true, color: "#22c55e", icon: Globe, iconColor: "text-blue-400", chart: "M 0 25 Q 25 20 40 15 T 60 20 T 80 10 T 100 15 V 40 H 0 Z" },
  { title: "Trade Volume", subtitle: "GLOBAL THROUGHPUT", value: "$8.2T", change: "+4.5%", positive: true, color: "#22c55e", icon: TrendingUp, iconColor: "text-green-400", chart: "M 0 35 Q 15 30 30 20 T 50 15 T 70 10 T 100 5 V 40 H 0 Z" },
];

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
            <Input placeholder="Search nodes, routes, or agents..." className="w-full h-11 pl-11 bg-[#18181b] border-none rounded-2xl text-sm placeholder:text-[#52525b] focus-visible:ring-1 focus-visible:ring-zinc-500" />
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

        {/* Risk Intelligence */}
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
                <Button key={label} variant="outline" size="sm" className="h-8 border-[#27272a] bg-transparent text-[#a1a1aa] hover:text-white text-xs hover:border-white/20 transition-all">
                  {label} <ChevronDown className="ml-2 h-3 w-3" />
                </Button>
              ))}
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {metrics.map((m) => {
              const Icon = m.icon;
              return (
                <motion.div key={m.title} whileHover={{ y: -5, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="relative overflow-hidden rounded-[2rem] bg-[#09090b] border border-white/5 p-6 h-64 flex flex-col justify-between group cursor-pointer hover:shadow-[0_0_40px_-15px_rgba(255,255,255,0.15)] hover:border-white/10 transition-all duration-500">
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
                    <div className="text-3xl font-extrabold tracking-tight text-white">{m.value}</div>
                    <div className={cn("inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-full text-xs font-bold w-fit", m.positive ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400")}>
                      {m.positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {m.change}
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-24 z-0 opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                    <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id={`g-${m.title}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={m.color} stopOpacity="0.5" />
                          <stop offset="100%" stopColor={m.color} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={m.chart} fill={`url(#g-${m.title})`} />
                      <path d={m.chart.replace("V 40 H 0 Z", "")} fill="none" stroke={m.color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Supply Chain Nodes Table */}
        <div className="rounded-[2rem] bg-[#09090b] border border-white/5 p-6 overflow-hidden hover:border-white/10 transition-all duration-500">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-xs text-[#52525b] uppercase font-semibold tracking-wider">Live Monitoring</span>
              </div>
              <h3 className="text-xl font-bold text-white">Supply Chain Nodes</h3>
            </div>
            <div className="flex items-center gap-2">
              {filters.map((f) => {
                const key = f === "All Nodes" ? "all" : f.toLowerCase();
                return (
                  <Button key={f} variant="ghost" size="sm" onClick={() => setActiveFilter(key)} className={cn("rounded-full text-xs h-8 px-4", activeFilter === key ? "bg-[#3f3f46] text-white" : "text-[#71717a] hover:text-white hover:bg-[#27272a]")}>
                    {f === "Map" && <Map className="h-3 w-3 mr-1.5" />}
                    {f}
                  </Button>
                );
              })}
              <Button variant="ghost" size="sm" className="text-[#71717a] text-xs hover:text-white ml-2">View all →</Button>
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
                  <tr key={node.id} className="group/row cursor-pointer border-b border-[#1f1f22] last:border-0 hover:bg-[#18181b]/50 transition-all">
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
                      <span className={cn("text-sm font-mono font-bold", parseFloat(node.risk) > 50 ? "text-red-400" : parseFloat(node.risk) > 30 ? "text-amber-400" : "text-green-400")}>{node.risk}</span>
                    </td>
                    <td className="py-4 text-right">
                      <span className={cn("inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md", node.d24h.startsWith("+") ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400")}>
                        {node.d24h.startsWith("+") ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {node.d24h}%
                      </span>
                    </td>
                    <td className="py-4 text-right text-xs font-mono text-white">{node.d7d}</td>
                    <td className="py-4 text-right text-xs font-medium text-[#a1a1aa]">{node.throughput}</td>
                    <td className="py-4 text-right text-xs font-medium text-white">{node.impact}</td>
                    <td className="py-4 pr-4 text-right">
                      <span className={cn("inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold", node.status === "Critical" && "bg-red-500/20 text-red-400", node.status === "High" && "bg-red-500/10 text-red-300", node.status === "Elevated" && "bg-amber-500/20 text-amber-400", node.status === "Stable" && "bg-green-500/20 text-green-400")}>{node.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <aside className="fixed right-0 top-0 z-40 h-screen w-80 bg-background border-l border-[#1f1f22] flex flex-col p-6 overflow-y-auto custom-scrollbar">
        {/* Alert */}
        <div className="flex items-center justify-between mb-8 text-xs font-medium p-2 -m-2 rounded-xl hover:bg-red-500/5 cursor-pointer transition-all">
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
        <div className="rounded-[2rem] bg-[#09090b] p-1 border border-white/5 mb-6 hover:border-white/10 transition-all duration-500">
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
                <button key={tab} onClick={() => setActiveTab(tab.toLowerCase())} className={cn("flex-1 text-xs font-medium py-2 rounded-lg transition-all relative z-10", activeTab === tab.toLowerCase() ? "text-white bg-[#27272a] shadow-lg" : "text-[#71717a] hover:text-[#a1a1aa]")}>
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

            {/* City Inputs */}
            <div className="space-y-3 mb-6">
              <div className="bg-[#18181b] rounded-2xl p-4 border border-white/5 hover:border-white/15 transition-all">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-3 w-3 text-green-400" />
                  <span className="text-xs text-[#71717a]">Source City</span>
                </div>
                <Input placeholder="e.g. Shanghai" value={sourceCity} onChange={(e) => setSourceCity(e.target.value)} className="bg-[#09090b] border-white/5 rounded-xl text-sm text-white placeholder:text-[#3f3f46] focus-visible:ring-1 focus-visible:ring-zinc-500 h-10" />
              </div>

              <div className="relative flex justify-center -my-5 z-10">
                <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} className="h-8 w-8 rounded-full bg-[#27272a] border-4 border-[#09090b] flex items-center justify-center shadow-lg">
                  <ArrowDown className="h-4 w-4 text-indigo-400" />
                </motion.div>
              </div>

              <div className="bg-[#18181b] rounded-2xl p-4 border border-white/5 pt-6 hover:border-white/15 transition-all">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-3 w-3 text-red-400" />
                  <span className="text-xs text-[#71717a]">Destination City</span>
                </div>
                <Input placeholder="e.g. Rotterdam" value={destCity} onChange={(e) => setDestCity(e.target.value)} className="bg-[#09090b] border-white/5 rounded-xl text-sm text-white placeholder:text-[#3f3f46] focus-visible:ring-1 focus-visible:ring-zinc-500 h-10" />
              </div>
            </div>

            {/* Threshold Slider */}
            <div className="mb-6 px-1">
              <div className="flex justify-between text-xs mb-3">
                <span className="text-[#a1a1aa]">Alert Threshold</span>
                <span className="text-white font-mono">{riskThreshold}%</span>
              </div>
              <div className="relative h-2 bg-[#18181b] rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-zinc-700 via-zinc-400 to-white rounded-full" style={{ width: `${riskThreshold}%` }} />
                <input type="range" min="0" max="100" value={riskThreshold} onChange={(e) => setRiskThreshold(Number(e.target.value))} className="absolute inset-0 opacity-0 cursor-pointer" />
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
      </aside>
    </div>
  );
}
