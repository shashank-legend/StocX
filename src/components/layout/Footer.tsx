import Link from "next/link";
import { TrendingUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-emerald-500" />
              <span className="text-2xl font-bold tracking-tighter text-white">
                Stoc<span className="text-emerald-500">X</span>
              </span>
            </Link>
            <p className="text-slate-400 max-w-sm mb-6">
              Practice investing, compete with friends, and master the market without risking real money.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors font-medium text-sm">
                Twitter
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors font-medium text-sm">
                GitHub
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors font-medium text-sm">
                LinkedIn
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-3">
              {["Markets", "Leaderboard", "Competitions", "Pricing"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {["About Us", "Careers", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} StocX. All rights reserved.
          </p>
          <div className="bg-slate-900/80 px-4 py-2 rounded-full border border-slate-800">
            <p className="text-xs text-slate-400 font-medium">
              <span className="text-emerald-500">Disclaimer:</span> This platform uses virtual money for educational purposes only.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
