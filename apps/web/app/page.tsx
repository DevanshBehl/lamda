"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, Play, Activity, ShieldCheck, BrainCircuit, Ship,
  CloudSun, Anchor, Globe, TrendingUp, ChevronRight, Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: ShieldCheck, title: "Route Risk Analysis", desc: "AI-powered risk scoring across 145+ global supply chain nodes in real-time." },
  { icon: BrainCircuit, title: "7 Specialized Agents", desc: "From weather to geopolitics — each agent monitors a critical risk domain." },
  { icon: Ship, title: "Route Optimization", desc: "Find the safest, fastest, and most cost-effective shipping routes instantly." },
  { icon: Globe, title: "Global Coverage", desc: "Monitor ports, straits, and corridors across every major trade route on Earth." },
];

const steps = [
  { num: "01", title: "Connect Data Sources", desc: "Integrate your shipping data, port feeds, and logistics APIs in minutes." },
  { num: "02", title: "AI Agents Analyze", desc: "Seven specialized agents process weather, geopolitics, congestion, and more." },
  { num: "03", title: "Get Predictions", desc: "Receive up to 72 hours advance warning before disruptions hit your routes." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">Lamda</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {["Features", "How it Works", "Pricing"].map((item) => (
              <a key={item} href="#" className="text-sm text-[#71717a] hover:text-white transition-colors">{item}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-[#a1a1aa] hover:text-white text-sm">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-white text-black hover:bg-zinc-200 text-sm font-semibold rounded-full px-5">
                Get Started <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_40%,transparent_100%)]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-indigo-500/25 bg-indigo-500/[0.07] mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
              </span>
              <span className="text-sm text-indigo-300 font-medium tracking-wide">Now Live — 145+ Global Nodes Monitored in Real-Time</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-[1.05] mb-8">
              <span className="text-white">Predict</span>
              <span className="text-[#52525b]"> supply chain</span>
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
                disruptions before they happen.
              </span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-lg sm:text-xl text-[#71717a] max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              Seven specialized AI agents and Temporal Graph Networks continuously monitor 145+ global nodes — giving you up to 72 hours of advance warning.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <Link href="/dashboard">
                <Button className="bg-white text-black hover:bg-zinc-200 rounded-full px-8 py-6 text-base font-semibold">
                  Start Predicting <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <button className="flex items-center gap-2.5 px-8 py-4 rounded-full border border-white/10 text-[#a1a1aa] hover:text-white hover:border-white/20 transition-all text-base font-medium">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                See How It Works
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 pt-10 border-t border-white/[0.05]">
              {[
                { value: "145+", label: "Nodes Monitored" },
                { value: "7", label: "AI Agents" },
                { value: "72h", label: "Advance Warning" },
                { value: "99.8%", label: "Uptime" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-black bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent font-mono">{stat.value}</div>
                  <div className="text-xs text-[#52525b] font-medium mt-1 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </section>

      {/* Features */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Intelligent Risk Monitoring</h2>
            <p className="text-lg text-[#71717a] max-w-xl mx-auto">Powered by seven specialized AI agents that never sleep.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="rounded-2xl bg-[#09090b] border border-white/5 p-6 hover:border-white/15 hover:shadow-[0_0_30px_-10px_rgba(255,255,255,0.1)] transition-all duration-500 group">
                <div className="h-12 w-12 rounded-xl bg-[#18181b] border border-white/5 flex items-center justify-center mb-4 group-hover:shadow-[0_0_15px_-5px_rgba(255,255,255,0.2)] transition-all">
                  <f.icon className="h-6 w-6 text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-[#71717a] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-lg text-[#71717a] max-w-xl mx-auto">Three steps to predictive supply chain intelligence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }} className="text-center">
                <div className="text-5xl font-black text-[#18181b] mb-4 font-mono">{s.num}</div>
                <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-[#71717a] leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to predict the
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">unpredictable?</span>
          </h2>
          <p className="text-lg text-[#71717a] max-w-xl mx-auto mb-10">Join teams already using Lamda to stay ahead of supply chain disruptions.</p>
          <Link href="/signup">
            <Button className="bg-white text-black hover:bg-zinc-200 rounded-full px-10 py-6 text-lg font-semibold">
              Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Activity className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-white">Lamda Analytics</span>
          </div>
          <p className="text-xs text-[#52525b]">© 2025 Lamda Analytics. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
