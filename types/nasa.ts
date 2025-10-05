export interface ApodResponse {
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  date: string;
  media_type: "image" | "video";
}

export interface DonkiEvent {
  activityID: string;
  catalog: string;
  startTime: string;
  linkedEvents?: Array<{ activityID: string }>;
  instruments?: Array<{ displayName: string }>;
  sourceLocation?: string;
  note?: string;
  type: "CME" | "IPS" | "GST" | "FLR" | "SEP" | "MPC" | "RBE" | string;
  [key: string]: unknown;
}

export interface DonkiSummary {
  totalEvents: number;
  flareCount: number;
  geomagneticStormCount: number;
  protonEvents: number;
  timeline: Array<{
    time: string;
    label: string;
    intensity: number;
  }>;
}
