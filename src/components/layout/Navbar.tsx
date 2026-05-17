"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 glass border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-emerald-500/20 p-2 rounded-lg group-hover:bg-emerald-500/30 transition-colors">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">
            Stoc<span className="text-emerald-500">X</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {["Markets", "Leaderboard", "Portfolio", "About"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="text-slate-300 hover:text-white">
              Log in
            </Button>
          </Link>
          <Link href="/login">
            <Button className="bg-emerald-500 text-slate-950 hover:bg-emerald-600">
              Start Trading
            </Button>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
