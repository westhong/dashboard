export interface AstroLocation {
  id: string;
  name: string;
  nameZh?: string;
  lat: number;
  lon: number;
  elevation: number;
  timezone: string;
  bortle: number;
}

export interface AstronomicalWindow {
  darknessStart: string;
  darknessEnd: string;
  durationHours: number;
}

export interface MilkyWayData {
  riseTime: string;
  setTime: string;
  peakAltitude: number;
  peakTime: string;
  azimuth: number;
  visibility: "excellent" | "moderate" | "poor";
  visibilityZh?: string;
  directionZh?: string;
}

export interface MoonData {
  phase: number;
  illumination: number;
  rise: string;
  set: string;
  maxAltitude: number;
  interference: boolean;
  illuminationZh?: string;
  interferenceZh?: string;
}

export interface CloudData {
  rating: "excellent" | "good" | "usable" | "poor";
  ratingZh?: string;
  weightedCloud: number;
  hourly: number[];
  labels: string[];
}

export interface WindData {
  speed: number;
  gusts: number;
  tripodRisk: "low" | "medium" | "high";
  tripodRiskZh?: string;
}

export interface DewData {
  temp: number;
  dewPoint: number;
  deltaT: number;
  risk: "low" | "moderate" | "extreme";
  riskZh?: string;
}

export interface SmokeData {
  pm25: number;
  aqi: number;
  rating: "excellent" | "acceptable" | "poor" | "catastrophic";
  ratingZh?: string;
}

export interface RiskItem {
  label: string;
  labelZh?: string;
  level: "low" | "medium" | "high";
  levelZh?: string;
}

export interface PhotoSettings {
  iso: number;
  shutter: number;
  aperture: number;
  advice: string;
  isoZh?: string;
  shutterZh?: string;
  apertureZh?: string;
}

export interface AstroReport {
  location: AstroLocation;
  date: string;
  updatedAt: string;
  finalScore: number;
  recommendation: "MUST GO" | "GOOD" | "OPTIONAL" | "NO GO";
  recommendationZh?: string;
  summary: string[];
  bestWindow: AstronomicalWindow;
  milkyWay: MilkyWayData;
  moon: MoonData;
  cloud: CloudData;
  wind: WindData;
  dew: DewData;
  smoke: SmokeData;
  lightPollution: number;
  risks: RiskItem[];
  photo: PhotoSettings;
}