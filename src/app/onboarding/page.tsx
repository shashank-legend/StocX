"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, ShieldAlert, ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function OnboardingPage() {
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleContinue = () => {
    if (phone.length < 10) return;
    
    setIsLoading(true);
    // Mock save profile
    setTimeout(() => {
      router.push("/portfolio");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 selection:bg-emerald-500/30 overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-96 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      {/* Minimal Header */}
      <header className="px-8 py-6 relative z-10 flex justify-center">
        <Link href="/" className="flex items-center gap-2 group">
          <TrendingUp className="w-6 h-6 text-emerald-500" />
          <span className="text-2xl font-bold tracking-tighter text-white">
            Stoc<span className="text-emerald-500">X</span>
          </span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="w-full max-w-md"
        >
          <div className="glass-card p-8 md:p-10 border-slate-800 shadow-2xl">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shadow-inner">
                <Phone className="w-8 h-8 text-emerald-400" />
              </div>
            </div>
            
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white mb-2">Secure Your Account</h1>
              <p className="text-slate-400 text-sm">
                Please provide your phone number to complete registration.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Phone Number
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 rounded-l-lg border border-r-0 border-slate-700 bg-slate-900 text-slate-400 font-medium">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 10 digit number"
                    className="flex-1 min-w-0 block w-full px-4 py-3 rounded-none rounded-r-lg bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                  />
                </div>
              </div>

              <div className="flex gap-3 p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                <ShieldAlert className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-400 leading-relaxed">
                  We use your phone number exclusively for account verification, security alerts, and coordinating campus trading competitions. We will never spam you.
                </p>
              </div>

              <Button
                onClick={handleContinue}
                disabled={phone.length < 10 || isLoading}
                className="w-full h-12 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Continue to Dashboard
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
