import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { MarketPreview } from "@/components/home/MarketPreview";
import { LeaderboardPreview } from "@/components/home/LeaderboardPreview";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 selection:bg-emerald-500/30">
      <Navbar />
      <Hero />
      <Features />
      <MarketPreview />
      <LeaderboardPreview />
      <Footer />
    </main>
  );
}
