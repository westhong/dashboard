"use client";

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
  "MUST GO": "bg-emerald-500",
  GOOD: "bg-blue-500",
  OPTIONAL: "bg-amber-500",
  "NO GO": "bg-red-500",
};

const scoreBgLight = {
  "MUST GO": "bg-emerald-50 border-emerald-200",
  GOOD: "bg-blue-50 border-blue-200",
  OPTIONAL: "bg-amber-50 border-amber-200",
  "NO GO": "bg-red-50 border-red-200",
};

const cloudColors = {
  excellent: "text-emerald-500",
  good: "text-blue-500",
  usable: "text-amber-500",
  poor: "text-red-500",
};

const smokeColors = {
  excellent: "text-emerald-500",
  acceptable: "text-blue-500",
  poor: "text-amber-500",
  catastrophic: "text-red-500",
};

const riskColors = {
  low: "bg-emerald-100 text-emerald-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-red-100 text-red-700",
};

export function LocationCard({ report }: LocationCardProps) {
  const { location, finalScore, recommendation, bestWindow, milkyWay, moon, cloud, wind, dew, smoke, risks, photo } = report;

  return (
    <Card className="overflow-hidden border-0 shadow-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-sky-400" />
            <CardTitle className="text-lg font-semibold">{location.name}</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={`${scoreColors[recommendation]} text-white font-bold`}>
              {recommendation}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <span>Bortle {location.bortle}</span>
          <span>•</span>
          <span>{location.elevation}m</span>
          <span>•</span>
          <span className="text-slate-500">{report.date}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Score */}
        <div className={`rounded-xl p-4 ${scoreBgLight[recommendation]}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="6" className="text-slate-200" />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeDasharray={`${(finalScore / 100) * 175.9} 175.9`}
                    className={recommendation === "MUST GO" ? "text-emerald-500" : recommendation === "GOOD" ? "text-blue-500" : recommendation === "OPTIONAL" ? "text-amber-500" : "text-red-500"}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-slate-800">
                  {finalScore}
                </span>
              </div>
              <div className="text-slate-800">
                <div className="font-semibold">Astro Score</div>
                <div className="text-sm opacity-70">Out of 100</div>
              </div>
            </div>
            <div className="text-right text-slate-800">
              <div className="flex items-center gap-1 text-sm font-medium">
                <Clock className="w-4 h-4" />
                {bestWindow.darknessStart} – {bestWindow.darknessEnd}
              </div>
              <div className="text-xs opacity-70">{bestWindow.durationHours}h darkness</div>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-700" />

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Milky Way */}
          <div className="rounded-lg bg-slate-800/60 p-3">
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-slate-400">Milky Way</span>
            </div>
            <div className="text-lg font-semibold text-purple-300">
              {milkyWay.visibility === "excellent" ? "★★★★★" : milkyWay.visibility === "moderate" ? "★★★☆☆" : "★☆☆☆☆"}
            </div>
            <div className="text-xs text-slate-400">
              Peak {milkyWay.peakAltitude}° @ {milkyWay.peakTime}
            </div>
          </div>

          {/* Moon */}
          <div className="rounded-lg bg-slate-800/60 p-3">
            <div className="flex items-center gap-2 mb-1">
              <Moon className="w-4 h-4 text-slate-300" />
              <span className="text-xs text-slate-400">Moon</span>
            </div>
            <div className="text-lg font-semibold text-slate-200">
              {moon.illumination < 5 ? "Dark" : `${moon.illumination}%`}
            </div>
            <div className="text-xs text-slate-400">
              {moon.interference ? "⚠ Interference" : "✓ No interference"}
            </div>
          </div>

          {/* Cloud */}
          <div className="rounded-lg bg-slate-800/60 p-3">
            <div className="flex items-center gap-2 mb-1">
              <Cloud className="w-4 h-4 text-sky-400" />
              <span className="text-xs text-slate-400">Cloud</span>
            </div>
            <div className={`text-lg font-semibold ${cloudColors[cloud.rating]}`}>
              {cloud.rating.charAt(0).toUpperCase() + cloud.rating.slice(1)}
            </div>
            <div className="text-xs text-slate-400">
              {cloud.weightedCloud}% weighted
            </div>
          </div>

          {/* Smoke */}
          <div className="rounded-lg bg-slate-800/60 p-3">
            <div className="flex items-center gap-2 mb-1">
              <CloudFog className="w-4 h-4 text-orange-400" />
              <span className="text-xs text-slate-400">Smoke</span>
            </div>
            <div className={`text-lg font-semibold ${smokeColors[smoke.rating]}`}>
              {smoke.rating === "excellent" || smoke.rating === "acceptable" ? "Clear" : smoke.rating === "poor" ? "Hazy" : "Severe"}
            </div>
            <div className="text-xs text-slate-400">
              PM2.5: {smoke.pm25}
            </div>
          </div>
        </div>

        {/* Wind & Dew */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-slate-800/60 p-3">
            <div className="flex items-center gap-2 mb-1">
              <Wind className="w-4 h-4 text-cyan-400" />
              <span className="text-xs text-slate-400">Wind</span>
            </div>
            <div className="text-sm font-semibold text-cyan-300">
              {wind.speed} km/h
            </div>
            <div className="text-xs text-slate-400">
              Gusts {wind.gusts} km/h
            </div>
          </div>

          <div className="rounded-lg bg-slate-800/60 p-3">
            <div className="flex items-center gap-2 mb-1">
              <Droplets className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-slate-400">Dew</span>
            </div>
            <div className={`text-sm font-semibold ${dew.risk === "low" ? "text-emerald-400" : dew.risk === "moderate" ? "text-amber-400" : "text-red-400"}`}>
              {dew.risk.charAt(0).toUpperCase() + dew.risk.slice(1)}
            </div>
            <div className="text-xs text-slate-400">
              ΔT: {dew.deltaT}°C
            </div>
          </div>
        </div>

        <Separator className="bg-slate-700" />

        {/* Photo Settings */}
        <div className="rounded-lg bg-slate-800/60 p-3">
          <div className="flex items-center gap-2 mb-2">
            <Camera className="w-4 h-4 text-pink-400" />
            <span className="text-sm font-medium text-slate-200">Photo Settings</span>
          </div>
          <div className="flex gap-4 text-sm">
            <div>
              <span className="text-slate-400">ISO </span>
              <span className="font-semibold text-slate-200">{photo.iso}</span>
            </div>
            <div>
              <span className="text-slate-400">Shutter </span>
              <span className="font-semibold text-slate-200">{photo.shutter}s</span>
            </div>
            <div>
              <span className="text-slate-400">Aperture </span>
              <span className="font-semibold text-slate-200">f/{photo.aperture}</span>
            </div>
          </div>
        </div>

        {/* Risks */}
        {risks.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-medium text-slate-300">Risks</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {risks.map((risk, i) => (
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
