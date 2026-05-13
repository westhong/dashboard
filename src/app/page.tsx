"use client";

import { useState, useEffect } from "react";
import { AstroReport } from "@/types/astro";
import { LocationCard } from "@/components/LocationCard";
import { Star, Sparkles, RefreshCw, ArrowDown } from "lucide-react";
import data from "./astro-data.json";

export default function Home() {
  const reports: AstroReport[] = Array.isArray(data) ? data : [data as AstroReport];
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showScrollHint, setShowScrollHint] = useState(true);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setShowScrollHint(false);
    window.location.reload();
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) setShowScrollHint(false);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden">

      {/* ── Animated starfield background ── */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="stars-layer-1" />
        <div className="stars-layer-2" />
        <div className="stars-layer-3" />
        {/* Aurora nebula glow */}
        <div className="aurora-1" />
        <div className="aurora-2" />
        <div className="aurora-3" />
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/60 to-slate-950" />
      </div>

      {/* ── Hero Section ── */}
      <section className="relative flex flex-col items-center justify-center text-center pt-16 pb-8 px-4">
        {/* Glowing orb behind icon */}
        <div className="relative mb-4">
          <div className="absolute inset-0 rounded-full bg-indigo-500/30 blur-3xl scale-150" />
          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_40px_rgba(139,92,246,0.5)]">
            <Star className="w-7 h-7 text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white mb-1">
          星空觀測
        </h1>
        <p className="text-sm text-slate-400 tracking-wide">
          Banff &amp; Kananaskis · 今晚
        </p>

        {/* Live badge */}
        <div className="mt-3 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-xs text-emerald-400 font-medium">即時數據</span>
        </div>
      </section>

      {/* ── Scroll-to-refresh hint (fades after scroll) ── */}
      {showScrollHint && (
        <div className="flex flex-col items-center gap-1 pb-4 animate-bounce">
          <ArrowDown className="w-4 h-4 text-slate-500" />
          <span className="text-xs text-slate-500">Scroll to refresh</span>
        </div>
      )}

      {/* ── Main Content ── */}
      <main className="max-w-7xl mx-auto px-4 pb-12">
        {/* Section label */}
        <div className="mb-6 flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <h2 className="text-sm font-medium text-slate-400 uppercase tracking-widest">
            今晚觀星條件
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-slate-700/50 to-transparent" />
        </div>

        {/* Location Grid */}
        {reports.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <div className="mb-4">
              <Star className="w-8 h-8 mx-auto opacity-30" />
            </div>
            暫無數據 — 請稍後再試
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {reports.map((report) => (
              <LocationCard key={report.location.id} report={report} />
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <p className="text-xs text-slate-600">
            數據來源：Open-Meteo · FireSmoke Canada · Light Pollution Map
          </p>
          {/* Refresh button */}
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs text-slate-400 border border-slate-700/50 hover:border-slate-500 hover:text-slate-200 transition-all duration-200 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin" : ""}`} />
            {isRefreshing ? "重新載入中..." : "重新整理"}
          </button>
        </div>
      </main>
    </div>
  );
}