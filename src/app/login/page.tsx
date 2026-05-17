"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TrendingUp, ShieldCheck, Lock, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleMockGoogleLogin = () => {
    // In a real app, this would trigger Google OAuth
    // Here we're just mocking the flow for UI demonstration
    if (!email) {
      setError("Please enter an email to mock the Google login.");
      return;
    }
    
    setIsLoading(true);
    setTimeout(() => {
      if (email.endsWith("@iiitdm.ac.in")) {
        router.push("/onboarding");
      } else {
        setError("Only IIITDM institute accounts are allowed.");
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-slate-950 selection:bg-emerald-500/30">
      {/* Left Side - Animated Illustration */}
      <div className="hidden lg:flex w-1/2 relative bg-slate-900 border-r border-slate-800 overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-slate-900/50" />
        
        {/* Animated Background Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        />

        <div className="relative z-10 p-12 w-full max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-card p-8 border-emerald-500/20 shadow-2xl shadow-emerald-500/10 mb-8 relative">
              <div className="absolute -top-4 -right-4 bg-slate-800 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/30 flex items-center gap-1 shadow-lg">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live
              </div>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" /> Market Analytics
              </h3>
              
              {/* Fake Chart Animation */}
              <div className="h-40 w-full flex items-end gap-2 mb-4">
                {[40, 60, 45, 80, 55, 90, 75, 100].map((height, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                    className="flex-1 bg-gradient-to-t from-emerald-500/20 to-emerald-400/80 rounded-t-sm"
                  />
                ))}
              </div>
            </div>

            <h2 className="text-4xl font-bold text-white mb-4">Master the Art of Trading</h2>
            <p className="text-slate-400 text-lg">Join thousands of IIITDM students simulating real market conditions without the financial risk.</p>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
          <ChevronRight className="w-4 h-4 rotate-180" /> Back to Home
        </Link>
        
        <div className="absolute top-8 right-8 flex items-center gap-4">
          <div className="flex items-center gap-1 text-xs font-medium text-slate-400 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
            <Lock className="w-3 h-3" /> SSL Secured
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            <ShieldCheck className="w-3 h-3" /> JWT Auth
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 mb-6 shadow-xl shadow-emerald-500/5">
              <TrendingUp className="w-8 h-8 text-emerald-500" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-slate-400">Sign in using your IIITDM Google account</p>
          </div>

          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
            <div className="space-y-4">
              <div className="space-y-2">
                <input
                  type="email"
                  placeholder="name@iiitdm.ac.in"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              {error && (
                <motion.p 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="text-sm text-rose-500 font-medium bg-rose-500/10 px-3 py-2 rounded-lg border border-rose-500/20"
                >
                  {error}
                </motion.p>
              )}

              <Button
                onClick={handleMockGoogleLogin}
                disabled={isLoading}
                className="w-full h-12 bg-white hover:bg-slate-200 text-slate-900 font-semibold rounded-lg flex items-center justify-center gap-3 transition-all"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Continue with Google
                  </>
                )}
              </Button>
            </div>
          </div>
          
          <p className="text-center text-sm text-slate-500">
            By continuing, you agree to StocX's{" "}
            <a href="#" className="text-emerald-500 hover:underline">Terms of Service</a> and{" "}
            <a href="#" className="text-emerald-500 hover:underline">Privacy Policy</a>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
