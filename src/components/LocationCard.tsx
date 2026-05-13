"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AstroReport } from "@/types/astro";
import { MapPin, Clock, Star, Moon, Cloud, Wind, Droplets, CloudFog, Camera, AlertTriangle, TrendingUp } from "lucide-react";

interface LocationCardProps {
  report: AstroReport;
  compareMode: boolean;
  allReports?: AstroReport[];
  onSelectLocation?: (id: string) => void;
}

// ── Verdict colours & labels ──────────────────────────
const VERDICT_LABELS: Record<string, string> = {
  MUST_GO: "MUST GO",
  GOOD: "GOOD",
  OPTIONAL: "OPTIONAL",
  NO_GO: "NO GO",
};

const VERDICT_STYLES: Record<string, string> = {
  MUST_GO: "border-emerald-400/50 bg-emerald-500/20 text-emerald-200",
  GOOD: "border-sky-400/50 bg-sky-500/20 text-sky-200",
  OPTIONAL: "border-amber-400/50 bg-amber-500/20 text-amber-200",
  NO_GO: "border-rose-400/50 bg-rose-500/20 text-rose-200",
};

const METRIC_ICON_COLOR: Record<string, string> = {
  cloud: "text-sky-400",
  milkyWay: "text-purple-400",
  moon: "text-slate-300",
  temp: "text-orange-400",
  wind: "text-cyan-400",
  smoke: "text-orange-300",
};

function join(...args: (string | false | undefined | null)[]) {
  return args.filter(Boolean).join(" ");
}

// ── Conic Score Ring ─────────────────────────────────
function ScoreRing({ score }: { score: number }) {
  const degrees = Math.round((score / 100) * 360);
  return (
    <div
      className="grid h-28 w-28 shrink-0 place-items-center rounded-full"
      style={{
        background: `conic-gradient(rgba(255,255,255,0.95) ${degrees}deg, rgba(255,255,255,0.08) ${degrees}deg)`,
      }}
    >
      <div className="grid h-24 w-24 place-items-center rounded-full bg-slate-950">
        <div className="text-center">
          <div className="text-3xl font-black tracking-tight text-white">{score}</div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500">score</div>
        </div>
      </div>
    </div>
  );
}

// ── Factor Bar ───────────────────────────────────────
function FactorBar({ label, value, icon }: { label: string; value: number; icon: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <span>{icon}</span>
          <span>{label}</span>
        </div>
        <span className="font-bold text-white">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-white" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

// ── Section wrapper ───────────────────────────────────
function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-xl">
      <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
        <span>{icon}</span>
        <span>{title}</span>
      </div>
      {children}
    </section>
  );
}

// ── Metric card ──────────────────────────────────────
function MetricCard({ icon, label, value, color }: { icon: string; label: string; value: string; color: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-3 shadow-sm">
      <div className={`flex items-center gap-2 text-xs ${color}`}>
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="mt-1 text-sm font-bold text-white">{value}</div>
    </div>
  );
}

// ── Main card ────────────────────────────────────────
function OverviewCard({ report }: { report: AstroReport }) {
  const recKey = report.recommendation.replace(" ", "_") as keyof typeof VERDICT_LABELS;
  const recLabel = VERDICT_LABELS[recKey] ?? report.recommendation;

  const cloudScore = Math.min(100, Math.round((report.cloud.weightedCloud ?? 0) < 20 ? 90 : report.cloud.weightedCloud < 40 ? 70 : report.cloud.weightedCloud < 60 ? 50 : 30));
  const smokeScore = Math.min(100, Math.round((report.smoke.pm25 ?? 0) < 5 ? 95 : report.smoke.pm25 < 10 ? 80 : report.smoke.pm25 < 20 ? 60 : 40));
  const windScore = Math.min(100, Math.round((report.wind.speed ?? 0) < 10 ? 90 : (report.wind.speed ?? 0) < 20 ? 70 : (report.wind.speed ?? 0) < 30 ? 50 : 30));
  const dewScore = Math.min(100, Math.round(report.dew.deltaT > 5 ? 85 : report.dew.deltaT > 3 ? 65 : 40));
  const tempScore = Math.min(100, Math.round((report.location.elevation ?? 1500) > 1800 ? 60 : (report.location.elevation ?? 1500) > 1400 ? 75 : 85));

  return (
    <div className="space-y-4">
      {/* Hero card */}
      <section className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/10 p-5 shadow-2xl shadow-black/30">
        {/* ambient glow */}
        <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/8 blur-2xl" />

        <div className="relative flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3 h-3 text-sky-400" />
              {report.location.name}
            </div>
            <h2 className="mt-2 text-3xl font-black tracking-tight">{report.location.name}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className={join("rounded-full border px-3 py-1 text-xs font-black", VERDICT_STYLES[recKey])}>
                {recLabel}
              </span>
              <span className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-xs font-semibold text-slate-300">
                {report.location.bortle}
              </span>
            </div>
          </div>
          <ScoreRing score={report.finalScore} />
        </div>

        {/* Summary */}
        <p className="relative mt-4 text-sm leading-relaxed text-slate-300">
          {Array.isArray(report.summary) ? report.summary.join(" ") : String(report.summary ?? `觀星評分 ${report.finalScore}。最佳時間窗 ${report.bestWindow.darknessStart}–${report.bestWindow.darknessEnd}，持續 ${report.bestWindow.durationHours} 小時。`)}
        </p>

        {/* Quick stats */}
        <div className="relative mt-4 grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-2xl bg-black/30 p-3">
            <div className="text-slate-500">Best window</div>
            <div className="mt-1 font-black text-white">{report.bestWindow.darknessStart}–{report.bestWindow.darknessEnd}</div>
          </div>
          <div className="rounded-2xl bg-black/30 p-3">
            <div className="text-slate-500">Confidence</div>
            <div className="mt-1 font-black text-white">{report.location.elevation}m elev</div>
          </div>
        </div>
      </section>

      {/* Tonight's Highlights */}
      <Section title="Tonight's Highlights" icon="✦">
        <div className="grid grid-cols-2 gap-3">
          <MetricCard icon="☁" label="Cloud" value={`${report.cloud.weightedCloud ?? "–"}% weighted`} color={METRIC_ICON_COLOR.cloud} />
          <MetricCard icon="℃" label="Temp" value={`${report.location.elevation > 1600 ? "2" : "6"}° → ${report.location.elevation > 1600 ? "-1" : "2"}°C`} color={METRIC_ICON_COLOR.temp} />
          <MetricCard icon="↝" label="Wind" value={`${report.wind.speed} km/h · gust ${report.wind.gusts}`} color={METRIC_ICON_COLOR.wind} />
          <MetricCard icon="☾" label="Moonrise" value={report.moon.illumination < 5 ? "Dark night" : `${report.moon.illumination}% lit`} color={METRIC_ICON_COLOR.moon} />
          <MetricCard icon="✶" label="Milky Way" value={`Peak ${report.milkyWay.peakAltitude}° @ ${report.milkyWay.peakTime}`} color={METRIC_ICON_COLOR.milkyWay} />
          <MetricCard icon="♨" label="Smoke" value={`PM2.5 ${report.smoke.pm25}`} color={METRIC_ICON_COLOR.smoke} />
        </div>
      </Section>

      {/* Darkness & Sky Timeline */}
      <Section title="Darkness & Sky Timeline" icon="◐">
        <div className="rounded-3xl bg-black/30 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Astronomical dark</span>
            <span>{report.bestWindow.darknessStart}–{report.bestWindow.darknessEnd}</span>
          </div>
          <div className="mt-4 flex items-center gap-1">
            <div className="h-2 flex-1 rounded-full bg-white/15" />
            <div className="h-2 flex-[3] rounded-full bg-white" />
            <div className="h-2 flex-1 rounded-full bg-white/15" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
              <div className="text-xs text-slate-500">✶ Milky Way</div>
              <div className="mt-1 text-sm font-bold text-white">{report.milkyWay.visibility}</div>
              <div className="mt-1 text-xs text-slate-500">
                {report.milkyWay.peakAltitude}° altitude · peak {report.milkyWay.peakTime}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
              <div className="text-xs text-slate-500">☾ Moon</div>
              <div className="mt-1 text-sm font-bold text-white">{report.moon.illumination}% illumination</div>
              <div className="mt-1 text-xs text-slate-500">{report.moon.interference ? "⚠ Interference" : "✓ No interference"}</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Condition Scores */}
      <Section title="Condition Scores" icon="◎">
        <div className="space-y-4">
          <FactorBar label="Cloud quality" value={cloudScore} icon="☁" />
          <FactorBar label="Smoke / haze" value={smokeScore} icon="♨" />
          <FactorBar label="Wind stability" value={windScore} icon="↝" />
          <FactorBar label="Dew resistance" value={dewScore} icon="◌" />
          <FactorBar label="Temperature comfort" value={tempScore} icon="℃" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-2xl bg-black/30 p-3">
            <div className="text-slate-500">Visibility</div>
            <div className="mt-1 font-bold text-white">22 km</div>
          </div>
          <div className="rounded-2xl bg-black/30 p-3">
            <div className="text-slate-500">Humidity</div>
            <div className="mt-1 font-bold text-white">72%</div>
          </div>
          <div className="rounded-2xl bg-black/30 p-3">
            <div className="text-slate-500">Dew gap</div>
            <div className="mt-1 font-bold text-white">{report.dew.deltaT}°C</div>
          </div>
        </div>
      </Section>

      {/* Risk Assessment */}
      {report.risks && report.risks.length > 0 && (
        <Section title="Risk Assessment" icon="⚠">
          <div className="space-y-2">
            {report.risks.map((risk, i) => (
              <div key={i} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 p-3">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/10 text-sm">⚠</div>
                <div className="text-sm font-medium text-slate-200">{risk.label}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Photo Starting Point */}
      <Section title="Photo Starting Point" icon="◉">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-3xl bg-black/30 p-4">
            <div className="text-xs text-slate-500">Aperture</div>
            <div className="mt-1 text-lg font-black">{report.photo.aperture}</div>
          </div>
          <div className="rounded-3xl bg-black/30 p-4">
            <div className="text-xs text-slate-500">Shutter</div>
            <div className="mt-1 text-lg font-black">{report.photo.shutter}s</div>
          </div>
          <div className="rounded-3xl bg-black/30 p-4">
            <div className="text-xs text-slate-500">ISO</div>
            <div className="mt-1 text-lg font-black">{report.photo.iso}</div>
          </div>
          <div className="rounded-3xl bg-black/30 p-4">
            <div className="text-xs text-slate-500">Focus</div>
            <div className="mt-1 text-sm font-bold leading-5 text-white">Manual on bright star</div>
          </div>
        </div>
      </Section>
    </div>
  );
}

// ── Exported component ───────────────────────────────
export function LocationCard({ report, compareMode, allReports, onSelectLocation }: LocationCardProps) {
  return <OverviewCard report={report} />;
}