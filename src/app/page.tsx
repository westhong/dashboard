"use client";

import { useState, useMemo } from "react";
import { LocationCard } from "@/components/LocationCard";
import { Star } from "lucide-react";
import data from "./astro-data.json";

const VERSION = "v0.4.1";

export default function Home() {
  const reports = Array.isArray(data) ? data : [data as import("@/types/astro").AstroReport];
  const [selectedId, setSelectedId] = useState(reports[0]?.location.id ?? "");
  const [mode, setMode] = useState<"overview" | "compare">("overview");

  const selected = useMemo(
    () => reports.find((r) => r.location.id === selectedId) ?? reports[0],
    [selectedId, reports]
  );

  const topRanked = useMemo(
    () => [...reports].sort((a, b) => b.finalScore - a.finalScore).slice(0, 3),
    [reports]
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto min-h-screen max-w-2xl overflow-hidden pb-28"
        style={{
          background:
            "radial-gradient(circle at 50% -5%, rgba(96,165,250,0.22), transparent 40%), " +
            "radial-gradient(circle at 10% 15%, rgba(168,85,247,0.15), transparent 35%), " +
            "linear-gradient(180deg, #020617 0%, #0f172a 55%, #020617 100%)",
        }}
      >
        {/* ── Sticky Header ── */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 px-4 pb-3 pt-4 backdrop-blur-xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
                <Star className="w-3 h-3 text-indigo-400" />
                星空觀測
              </div>
              <h1 className="mt-1 text-2xl font-black tracking-tight">今晚精選</h1>
              <p className="mt-0.5 text-xs text-slate-500">Banff &amp; Kananaskis · 5月13日</p>
            </div>
            <div className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold text-slate-300">
              {VERSION}
            </div>
          </div>

          {/* Overview / Compare toggle */}
          <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-black/30 p-1">
            {(["overview", "compare"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  mode === m
                    ? "bg-white text-slate-950 shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {m === "overview" ? "概覽" : "比較"}
              </button>
            ))}
          </div>
        </header>

        <main className="space-y-4 px-4 pt-4">
          {/* ── Horizontal Location Tabs ── */}
          <div className="-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 scrollbar-hide">
            {reports.map((report) => {
              const rec = report.recommendation.replace(" ", "_") as "MUST_GO" | "GOOD" | "OPTIONAL" | "NO_GO";
              const verdictColors: Record<string, string> = {
                MUST_GO: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
                GOOD: "border-sky-400/40 bg-sky-500/15 text-sky-200",
                OPTIONAL: "border-amber-400/40 bg-amber-500/15 text-amber-200",
                NO_GO: "border-rose-400/40 bg-rose-500/15 text-rose-200",
              };
              const verdictLabels: Record<string, string> = {
                MUST_GO: "必去",
                GOOD: "推薦",
                OPTIONAL: "可選",
                NO_GO: "不宜",
              };
              return (
                <button
                  key={report.location.id}
                  onClick={() => { setSelectedId(report.location.id); setMode("overview"); }}
                  className={`min-w-[160px] shrink-0 rounded-3xl border p-3 text-left transition-all ${
                    report.location.id === selectedId
                      ? "border-white/30 bg-white/15 shadow-xl"
                      : "border-white/10 bg-white/5 opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-white">{report.location.name}</div>
                      <div className="mt-0.5 text-xs text-slate-500">Bortle {report.location.bortle}</div>
                    </div>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-black ${verdictColors[rec]}`}>
                      {report.finalScore}
                    </span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-500">
                    ↗ {report.bestWindow.darknessStart}–{report.bestWindow.darknessEnd}
                  </div>
                </button>
              );
            })}
          </div>

          {/* ── Compare Mode ── */}
          {mode === "compare" ? (
            <div className="space-y-4">
              {/* Top 3 ranked */}
              <section className="rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-xl">
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
                  <span>★</span> 今晚最佳地點
                </div>
                <div className="space-y-3">
                  {topRanked.map((report, i) => (
                    <button
                      key={report.location.id}
                      onClick={() => { setSelectedId(report.location.id); setMode("overview"); }}
                      className="flex w-full items-center gap-3 rounded-3xl border border-white/10 bg-black/25 p-3 text-left transition hover:bg-white/10"
                    >
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-white text-sm font-black text-slate-950">
                        {i + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="truncate text-sm font-bold text-white">{report.location.name}</div>
                          <div className="shrink-0 text-sm font-black text-white">{report.finalScore}</div>
                        </div>
                        <div className="mt-1 truncate text-xs text-slate-500">
                          {report.bestWindow.darknessStart}–{report.bestWindow.darknessEnd} · Bortle {report.location.bortle}
                        </div>
                      </div>
                      <span className="shrink-0 text-slate-600">›</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Comparison Matrix */}
              <section className="rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-xl">
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
                  <span>◎</span> 比較總覽
                </div>
                <div className="space-y-3">
                  {[...reports].sort((a, b) => b.finalScore - a.finalScore).map((report) => {
                    const rec = report.recommendation.replace(" ", "_") as "MUST_GO" | "GOOD" | "OPTIONAL" | "NO_GO";
                    const verdictColors: Record<string, string> = {
                      MUST_GO: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
                      GOOD: "border-sky-400/40 bg-sky-500/15 text-sky-200",
                      OPTIONAL: "border-amber-400/40 bg-amber-500/15 text-amber-200",
                      NO_GO: "border-rose-400/40 bg-rose-500/15 text-rose-200",
                    };
                    const verdictLabels: Record<string, string> = {
                      MUST_GO: "必去",
                      GOOD: "推薦",
                      OPTIONAL: "可選",
                      NO_GO: "不宜",
                    };
                    return (
                      <div key={report.location.id} className="rounded-3xl bg-black/25 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="text-sm font-bold text-white">{report.location.name}</div>
                            <div className="text-xs text-slate-500">
                              {report.bestWindow.darknessStart}–{report.bestWindow.darknessEnd}
                            </div>
                          </div>
                          <span className={`rounded-full border px-2.5 py-1 text-[10px] font-black ${verdictColors[rec]}`}>
                            {verdictLabels[rec]}
                          </span>
                        </div>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-white"
                            style={{ width: `${report.finalScore}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          ) : (
            /* ── Overview Mode ── */
            selected && <LocationCard key={selectedId} report={selected} compareMode={false} allReports={reports} onSelectLocation={setSelectedId} />
          )}
        </main>

        {/* ── Bottom Nav ── */}
        <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-2xl border-t border-white/10 bg-slate-950/90 px-4 py-3 backdrop-blur-xl">
          <div className="grid grid-cols-4 gap-2 text-[11px] font-semibold text-slate-400">
            {[
              { icon: "✦", label: "今晚", active: true },
              { icon: "⌖", label: "地點" },
              { icon: "◎", label: "星空圖" },
              { icon: "◉", label: "器材" },
            ].map((item) => (
              <button
                key={item.label}
                className={`flex flex-col items-center gap-1 rounded-2xl py-2 transition-all ${
                  item.active ? "bg-white text-slate-950" : ""
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}