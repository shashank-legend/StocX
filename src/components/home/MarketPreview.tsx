"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

const mockStocks = [
  { name: "RELIANCE", price: "2,987.45", change: "+1.25%", isUp: true, color: "emerald" },
  { name: "TCS", price: "4,123.60", change: "-0.85%", isUp: false, color: "rose" },
  { name: "INFY", price: "1,678.90", change: "+2.10%", isUp: true, color: "emerald" },
  { name: "HDFCBANK", price: "1,456.20", change: "+0.45%", isUp: true, color: "emerald" },
  { name: "ICICIBANK", price: "1,089.75", change: "-1.12%", isUp: false, color: "rose" },
];

export function MarketPreview() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-slate-950/50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Market <span className="text-emerald-500">Movers</span></h2>
            <p className="text-slate-400">Track top Indian stocks in real-time.</p>
          </div>
          <button className="mt-4 md:mt-0 text-emerald-400 font-medium hover:text-emerald-300 transition-colors">
            View All Markets →
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-8 snap-x hide-scrollbar">
          {mockStocks.map((stock, index) => (
            <motion.div
              key={stock.name}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 min-w-[280px] snap-center flex-shrink-0 group cursor-pointer hover:border-emerald-500/30 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center font-bold text-slate-300 border border-slate-700">
                  {stock.name.charAt(0)}
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-md ${stock.isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                  {stock.isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stock.change}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-slate-200 mb-1">{stock.name}</h3>
                <div className="text-2xl font-bold text-white mb-4">₹{stock.price}</div>
              </div>

              {/* Minimal SVG Sparkline */}
              <svg viewBox="0 0 100 20" className={`w-full h-12 ${stock.isUp ? 'stroke-emerald-500' : 'stroke-rose-500'}`}>
                <path
                  d={stock.isUp 
                    ? "M0,15 L10,12 L20,18 L30,5 L40,10 L50,2 L60,8 L70,4 L80,10 L90,2 L100,0" 
                    : "M0,5 L10,8 L20,2 L30,15 L40,10 L50,18 L60,12 L70,16 L80,10 L90,18 L100,20"}
                  fill="none"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:stroke-[3px] transition-all"
                />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
