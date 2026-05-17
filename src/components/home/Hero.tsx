"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, TrendingDown, Activity } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-4000" />
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="text-sm font-medium text-slate-300">Live Market Data Active</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Trade Smarter with <br className="hidden md:block" />
            <span className="text-gradient">Virtual Money</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0">
            Practice investing, compete with friends, and master the market without risking real money. Experience the thrill of trading in a safe environment.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link href="/login">
              <Button size="lg" className="w-full sm:w-auto bg-emerald-500 text-slate-950 hover:bg-emerald-600 h-14 px-8 text-lg rounded-full">
                Start Trading <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/markets">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full border-slate-700 bg-slate-800/50 hover:bg-slate-800">
                Explore Markets
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Floating Elements Right Side */}
        <div className="relative hidden lg:block h-[600px] w-full perspective-1000">
          <motion.div
            initial={{ opacity: 0, y: 50, rotateY: -10 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md"
          >
            <div className="glass-card p-6 border-emerald-500/20">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-sm font-medium text-slate-400">NIFTY 50</h3>
                  <div className="text-3xl font-bold text-white mt-1">22,453.30</div>
                </div>
                <div className="flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-semibold">+1.24%</span>
                </div>
              </div>
              
              {/* Fake SVG Chart */}
              <svg viewBox="0 0 100 30" className="w-full h-24 stroke-emerald-500 fill-emerald-500/20">
                <path d="M0,30 L0,25 C10,25 15,20 20,22 C30,26 35,15 45,18 C55,21 60,10 70,12 C80,14 85,5 100,2 L100,30 Z" stroke="none" />
                <path d="M0,25 C10,25 15,20 20,22 C30,26 35,15 45,18 C55,21 60,10 70,12 C80,14 85,5 100,2" fill="none" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </motion.div>

          {/* SENSEX Floating Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, y: 20 }}
            animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
            transition={{ duration: 0.8, delay: 0.5, y: { repeat: Infinity, duration: 4, ease: "easeInOut" } }}
            className="absolute top-20 right-0 glass-card p-4 rounded-xl z-20 shadow-2xl shadow-emerald-500/10 w-48"
          >
            <h4 className="text-xs text-slate-400 font-medium">SENSEX</h4>
            <div className="text-lg font-bold text-white my-1">73,806.15</div>
            <div className="text-xs text-emerald-400 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +0.98%
            </div>
          </motion.div>

          {/* Top Loser Card to balance out */}
          <motion.div
            initial={{ opacity: 0, x: -50, y: -20 }}
            animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
            transition={{ duration: 0.8, delay: 0.7, y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 } }}
            className="absolute bottom-32 -left-10 glass-card p-4 rounded-xl z-20 shadow-2xl shadow-rose-500/10 w-48"
          >
            <h4 className="text-xs text-slate-400 font-medium">Top Loser</h4>
            <div className="text-lg font-bold text-white my-1">TCS</div>
            <div className="text-xs text-rose-400 flex items-center gap-1">
              <TrendingDown className="w-3 h-3" /> -1.45%
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
