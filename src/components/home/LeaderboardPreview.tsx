"use client";

import { motion } from "framer-motion";
import { Trophy, Medal } from "lucide-react";

const topTraders = [
  { rank: 1, name: "Arjun K.", profit: "+45.2%", avatar: "A", color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/50" },
  { rank: 2, name: "Priya S.", profit: "+38.7%", avatar: "P", color: "text-slate-300", bg: "bg-slate-300/10", border: "border-slate-300/50" },
  { rank: 3, name: "Rahul M.", profit: "+32.1%", avatar: "R", color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/50" },
];

export function LeaderboardPreview() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Compete to be the <span className="text-gradient">Top Trader</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8">
              Join weekly and monthly tournaments. Test your strategies against top students and climb the leaderboard to win exclusive campus rewards.
            </p>
            <ul className="space-y-4 mb-8">
              {["Real-time ranking updates", "Campus-wide competitions", "Verified performance badges"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-medium transition-colors border border-slate-700">
              View Full Leaderboard
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 border-emerald-500/20 relative"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-500/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl" />
            
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="w-8 h-8 text-emerald-400" />
              <h3 className="text-2xl font-bold text-white">This Week's Leaders</h3>
            </div>

            <div className="space-y-4">
              {topTraders.map((trader) => (
                <div key={trader.rank} className="flex items-center justify-between p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-600 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-8 font-bold text-lg ${trader.color}`}>
                      #{trader.rank}
                    </div>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white border ${trader.border} ${trader.bg}`}>
                      {trader.avatar}
                    </div>
                    <div className="font-semibold text-slate-200">{trader.name}</div>
                  </div>
                  <div className="text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-md">
                    {trader.profit}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-slate-400 border border-slate-700">
                  U
                </div>
                <div>
                  <div className="text-sm text-slate-400">Your Rank</div>
                  <div className="font-semibold text-slate-200">#1,452</div>
                </div>
              </div>
              <div className="text-slate-400 font-medium">
                +2.4%
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
