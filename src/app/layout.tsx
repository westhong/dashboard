import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "星空觀測",
  description: "Banff & Kananaskis 觀星條件即時分析",
  themeColor: "#0f172a",
};

// Version is baked in at build time — update this before each release
const VERSION = "v0.3.0";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-full flex flex-col antialiased">
        {/* Version badge — top right, always visible */}
        <div className="fixed top-4 right-4 z-[100]">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium
            bg-slate-900/70 backdrop-blur-md border border-slate-700/50 text-slate-400
            shadow-[0_0_12px_rgba(99,102,241,0.15)]">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            {VERSION}
          </span>
        </div>
        {children}
      </body>
    </html>
  );
}