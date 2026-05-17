"use client";

import { motion } from "framer-motion";
import { Activity, BarChart3, LineChart, ShieldCheck, Trophy, Users } from "lucide-react";

const features = [
  {
    title: "Virtual Trading",
    description: "Start with ₹10,00,000 in virtual cash. Buy and sell stocks exactly like a real exchange.",
    icon: Activity,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Real-Time Market Data",
    description: "Experience the market with live price feeds, charts, and instant order execution.",
    icon: LineChart,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Portfolio Analytics",
    description: "Track your performance with deep insights, P&L statements, and advanced metrics.",
    icon: BarChart3,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    title: "Leaderboards",
    description: "See where you stand. Compete globally and climb the ranks to become the top trader.",
    icon: Trophy,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    title: "Campus Competitions",
    description: "Exclusive tournaments for IIITDM students. Trade your way to the top and win prizes.",
    icon: Users,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    title: "Risk-Free Learning",
    description: "Make mistakes without losing real money. The perfect environment to learn investing.",
    icon: ShieldCheck,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
];

export function Features() {
  return (
    <section className="py-24 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Everything you need to master <span className="text-gradient">the markets</span>
          </h2>
          <p className="text-lg text-slate-400">
            A comprehensive suite of tools designed to simulate a real trading environment, 
            giving you the edge before you invest real capital.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 group hover:border-emerald-500/50 transition-colors duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.bg} ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
