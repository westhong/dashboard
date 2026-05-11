import { getAllReports } from "@/data/reports";
import { LocationCard } from "@/components/LocationCard";
import { Star } from "lucide-react";

export default function Home() {
  const reports = getAllReports();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Star className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Astro Spots</h1>
            <p className="text-xs text-slate-400">Banff & Kananaskis · Tonight</p>
          </div>
          <div className="ml-auto text-right">
            <div className="text-sm font-medium text-emerald-400">Live Data</div>
            <div className="text-xs text-slate-500">Updated just now</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Section Title */}
        <div className="mb-4">
          <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider">
            Tonight&apos;s Conditions
          </h2>
        </div>

        {/* Location Grid */}
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {reports.map((report) => (
            <LocationCard key={report.location.id} report={report} />
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <p className="text-xs text-slate-500">
            Data sources: Open-Meteo · FireSmoke Canada · Light Pollution Map
          </p>
        </div>
      </main>
    </div>
  );
}