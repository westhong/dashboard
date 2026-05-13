"use client";

import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AstroReport } from "@/types/astro";
import {
  Star,
  Moon,
  Cloud,
  Wind,
  Droplets,
  CloudFog,
  Camera,
  AlertTriangle,
  Clock,
  MapPin,
} from "lucide-react";

interface LocationCardProps {
  report: AstroReport;
}

const scoreColors = {
  MUST_GO: "bg-emerald-500",
  GOOD: "bg-blue-500",
  OPTIONAL: "bg-amber-500",
  NO_GO: "bg-red-500",
};
const scoreLabels = {
  MUST_GO: "必去",
  GOOD: "推薦",
  OPTIONAL: "可選",
  NO_GO: "不宜",
};
const scoreBgLight = {
  MUST_GO: "bg-emerald-50 border-emerald-200",
  GOOD: "bg-blue-50 border-blue-200",
  OPTIONAL: "bg-amber-50 border-amber-200",
  NO_GO: "bg-red-50 border-red-200",
};
const scoreGlowColors = {
  MUST_GO: "shadow-[0_0_20px_rgba(16,185,129,0.4)]",
  GOOD: "shadow-[0_0_20px_rgba(59,130,246,0.4)]",
  OPTIONAL: "shadow-[0_0_20px_rgba(245,158,11,0.4)]",
  NO_GO: "shadow-[0_0_20px_rgba(239,68,68,0.4)]",
};
const scoreAccentColors = {
  MUST_GO: "border-emerald-500/30",
  GOOD: "border-blue-500/30",
  OPTIONAL: "border-amber-500/30",
  NO_GO: "border-red-500/30",
};

const cloudColors = {
  excellent: "text-emerald-400",
  good: "text-blue-400",
  usable: "text-amber-400",
  poor: "text-red-400",
};
const smokeColors = {
  excellent: "text-emerald-400",
  acceptable: "text-blue-400",
  poor: "text-amber-400",
  catastrophic: "text-red-400",
};
const riskColors = {
  low: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/20",
  medium: "bg-amber-500/20 text-amber-300 border border-amber-500/20",
  high: "bg-red-500/20 text-red-300 border border-red-500/20",
};

function ShimmerCard({ report, recKey }: { report: AstroReport; recKey: keyof typeof scoreColors }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <Card
      ref={ref}
      className={`
        relative overflow-hidden
        bg-gradient-to-br from-slate-900 via-slate-800/90 to-slate-900
        border-0 shadow-xl
        ${scoreGlowColors[recKey]}
        transition-all duration-500
        hover:scale-[1.02] hover:-translate-y-1
        before:absolute before:inset-0
        before:bg-gradient-to-r before:from-transparent
        before:via-white/5 before:to-transparent
        before:-translate-x-full before:animate-[shimmer_3s_infinite]
        after:absolute after:inset-0
        after:border ${scoreAccentColors[recKey]} after:rounded-xl
      `}
    >
      {/* Glow accent top */}
      <div className={`absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent
        via-${recKey === "MUST_GO" ? "emerald" : recKey === "GOOD" ? "blue" : recKey === "OPTIONAL" ? "amber" : "red"}-400/60 to-transparent`} />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <MapPin className="w-4 h-4 text-sky-400" />
              <div className="absolute inset-0 blur-sm bg-sky-400/30 rounded-full" />
            </div>
            <CardTitle className="text-lg font-semibold text-white">{report.location.name}</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={`${scoreColors[recKey]} text-white font-bold`}>
              {scoreLabels[recKey]}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <span className="inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400/60" />
            Bortle {report.location.bortle}
          </span>
          <span>•</span>
          <span>{report.location.elevation}m</span>
          <span>•</span>
          <span className="text-slate-500">{report.date}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Score */}
        <div className={`rounded-xl p-4 ${scoreBgLight[recKey]}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="6" className="text-slate-700" />
                  <circle
                    cx="32" cy="32" r="28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeDasharray={`${(report.finalScore / 100) * 175.9} 175.9`}
                    className={
                      recKey === "MUST_GO" ? "text-emerald-500" :
                      recKey === "GOOD" ? "text-blue-500" :
                      recKey === "OPTIONAL" ? "text-amber-500" : "text-red-500"
                    }
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-slate-800">
                  {report.finalScore}
                </span>
              </div>
              <div className="text-slate-800">
                <div className="font-semibold">觀星評分</div>
                <div className="text-sm opacity-70">滿分 100</div>
              </div>
            </div>
            <div className="text-right text-slate-800">
              <div className="flex items-center gap-1 text-sm font-medium">
                <Clock className="w-4 h-4" />
                {report.bestWindow.darknessStart} – {report.bestWindow.darknessEnd}
              </div>
              <div className="text-xs opacity-70">{report.bestWindow.durationHours}小時黑暗時段</div>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-700/50" />

        {/* Key Metrics — cosmic grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Milky Way */}
          <div className="relative rounded-lg bg-slate-800/50 border border-slate-700/40 p-3 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent" />
            <div className="relative flex items-center gap-2 mb-1">
              <div className="relative">
                <Star className="w-4 h-4 text-purple-400" />
                <div className="absolute inset-0 blur-sm bg-purple-400/30 rounded-full" />
              </div>
              <span className="text-xs text-slate-400">銀河</span>
            </div>
            <div className="text-lg font-semibold text-purple-300">
              {report.milkyWay.visibility === "excellent" ? "極佳" : report.milkyWay.visibility === "moderate" ? "中等" : "一般"}
            </div>
            <div className="text-xs text-slate-500">
              峰值 {report.milkyWay.peakAltitude}° @ {report.milkyWay.peakTime}
            </div>
          </div>

          {/* Moon */}
          <div className="relative rounded-lg bg-slate-800/50 border border-slate-700/40 p-3 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-400/5 to-transparent" />
            <div className="relative flex items-center gap-2 mb-1">
              <div className="relative">
                <Moon className="w-4 h-4 text-slate-300" />
                <div className="absolute inset-0 blur-sm bg-slate-300/20 rounded-full" />
              </div>
              <span className="text-xs text-slate-400">月亮</span>
            </div>
            <div className="text-lg font-semibold text-slate-200">
              {report.moon.illumination < 5 ? "黑暗" : `${report.moon.illumination}%`}
            </div>
            <div className="text-xs text-slate-500">
              {report.moon.interference ? "⚠ 受干擾" : "✓ 無干擾"}
            </div>
          </div>

          {/* Cloud */}
          <div className="relative rounded-lg bg-slate-800/50 border border-slate-700/40 p-3 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent" />
            <div className="relative flex items-center gap-2 mb-1">
              <div className="relative">
                <Cloud className="w-4 h-4 text-sky-400" />
                <div className="absolute inset-0 blur-sm bg-sky-400/30 rounded-full" />
              </div>
              <span className="text-xs text-slate-400">雲量</span>
            </div>
            <div className={`text-lg font-semibold ${cloudColors[report.cloud.rating]}`}>
              {report.cloud.rating === "excellent" ? "極佳" : report.cloud.rating === "good" ? "良好" : report.cloud.rating === "usable" ? "尚可" : "惡劣"}
            </div>
            <div className="text-xs text-slate-500">
              加權雲量 {report.cloud.weightedCloud}%
            </div>
          </div>

          {/* Smoke */}
          <div className="relative rounded-lg bg-slate-800/50 border border-slate-700/40 p-3 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent" />
            <div className="relative flex items-center gap-2 mb-1">
              <div className="relative">
                <CloudFog className="w-4 h-4 text-orange-400" />
                <div className="absolute inset-0 blur-sm bg-orange-400/30 rounded-full" />
              </div>
              <span className="text-xs text-slate-400">煙霧</span>
            </div>
            <div className={`text-lg font-semibold ${smokeColors[report.smoke.rating]}`}>
              {report.smoke.rating === "excellent" || report.smoke.rating === "acceptable" ? "清晰" : report.smoke.rating === "poor" ? "朦朧" : "嚴重"}
            </div>
            <div className="text-xs text-slate-500">
              PM2.5: {report.smoke.pm25}
            </div>
          </div>
        </div>

        {/* Wind & Dew */}
        <div className="grid grid-cols-2 gap-3">
          <div className="relative rounded-lg bg-slate-800/50 border border-slate-700/40 p-3 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent" />
            <div className="relative flex items-center gap-2 mb-1">
              <div className="relative">
                <Wind className="w-4 h-4 text-cyan-400" />
                <div className="absolute inset-0 blur-sm bg-cyan-400/30 rounded-full" />
              </div>
              <span className="text-xs text-slate-400">風速</span>
            </div>
            <div className="text-sm font-semibold text-cyan-300">
              {report.wind.speed} km/h
            </div>
            <div className="text-xs text-slate-500">
              陣風 {report.wind.gusts} km/h
            </div>
          </div>

          <div className="relative rounded-lg bg-slate-800/50 border border-slate-700/40 p-3 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent" />
            <div className="relative flex items-center gap-2 mb-1">
              <div className="relative">
                <Droplets className="w-4 h-4 text-blue-400" />
                <div className="absolute inset-0 blur-sm bg-blue-400/30 rounded-full" />
              </div>
              <span className="text-xs text-slate-400">結露</span>
            </div>
            <div className={`text-sm font-semibold ${
              report.dew.risk === "low" ? "text-emerald-400" :
              report.dew.risk === "moderate" ? "text-amber-400" : "text-red-400"
            }`}>
              {report.dew.risk === "low" ? "低" : report.dew.risk === "moderate" ? "中等" : "高"}
            </div>
            <div className="text-xs text-slate-500">
              ΔT: {report.dew.deltaT}°C
            </div>
          </div>
        </div>

        <Separator className="bg-slate-700/50" />

        {/* Photo Settings */}
        <div className="relative rounded-lg bg-slate-800/50 border border-slate-700/40 p-3 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent" />
          <div className="relative flex items-center gap-2 mb-3">
            <div className="relative">
              <Camera className="w-4 h-4 text-pink-400" />
              <div className="absolute inset-0 blur-sm bg-pink-400/30 rounded-full" />
            </div>
            <span className="text-sm font-medium text-slate-200">拍攝參數</span>
          </div>
          <div className="flex gap-4 text-sm">
            <div>
              <span className="text-slate-400">ISO </span>
              <span className="font-semibold text-slate-200">{report.photo.iso}</span>
            </div>
            <div>
              <span className="text-slate-400">快門 </span>
              <span className="font-semibold text-slate-200">{report.photo.shutter}秒</span>
            </div>
            <div>
              <span className="text-slate-400">光圈 </span>
              <span className="font-semibold text-slate-200">f/{report.photo.aperture}</span>
            </div>
          </div>
        </div>

        {/* Risks */}
        {report.risks.length > 0 && (
          <div className="relative space-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent rounded-lg" />
            <div className="relative flex items-center gap-2">
              <div className="relative">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <div className="absolute inset-0 blur-sm bg-amber-400/30 rounded-full" />
              </div>
              <span className="text-sm font-medium text-slate-300">風險提示</span>
            </div>
            <div className="relative flex flex-wrap gap-2">
              {report.risks.map((risk, i) => (
                <Badge key={i} className={`${riskColors[risk.level]} text-xs`}>
                  {risk.label}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function LocationCard({ report }: LocationCardProps) {
  const recKey = report.recommendation.replace(" ", "_") as keyof typeof scoreColors;
  return <ShimmerCard report={report} recKey={recKey} />;
}