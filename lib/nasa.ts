import "server-only";

import type { ApodResponse, DonkiEvent, DonkiSummary } from "@/types/nasa";

const NASA_API_KEY = process.env.NASA_API_KEY ?? process.env.NEXT_PUBLIC_NASA_API_KEY ?? "DEMO_KEY";
const NASA_API_BASE = "https://api.nasa.gov";

async function fetchJson<T>(endpoint: string, searchParams?: Record<string, string>) {
  const params = new URLSearchParams({ api_key: NASA_API_KEY, ...searchParams });
  const options: RequestInit & { next: { revalidate: number } } = {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    next: { revalidate: 60 }
  };

  const response = await fetch(`${NASA_API_BASE}${endpoint}?${params.toString()}`, options);

  if (!response.ok) {
    throw new Error(`NASA API request failed: ${response.status} ${response.statusText}`);
  }

  return (await response.json()) as T;
}

export async function fetchApodImage(date?: string) {
  return fetchJson<ApodResponse>("/planetary/apod", date ? { date } : undefined);
}

export async function fetchDonkiEvents(startDate: string, endDate: string) {
  const params = {
    startDate,
    endDate
  };

  const [cme, gst, flr, sep] = await Promise.all([
    fetchJson<DonkiEvent[]>("/DONKI/CME", params).catch(() => []),
    fetchJson<DonkiEvent[]>("/DONKI/GST", params).catch(() => []),
    fetchJson<DonkiEvent[]>("/DONKI/FLR", params).catch(() => []),
    fetchJson<DonkiEvent[]>("/DONKI/SEP", params).catch(() => [])
  ]);

  return { cme, gst, flr, sep };
}

export function summarizeDonki(events: Awaited<ReturnType<typeof fetchDonkiEvents>>): DonkiSummary {
  const { cme, gst, flr, sep } = events;
  const timeline: DonkiSummary["timeline"] = [];

  const bucket = (collection: DonkiEvent[], label: string, intensityField: string) => {
    collection.slice(0, 6).forEach((event) => {
      const time = event.startTime ?? (event as never)[intensityField];
      const intensity = typeof (event as never)[intensityField] === "number" ? Number((event as never)[intensityField]) : 1;
      timeline.push({
        time: time ?? new Date().toISOString(),
        label,
        intensity: Number.isFinite(intensity) ? intensity : Math.random() * 3 + 1
      });
    });
  };

  bucket(cme, "CME", "speed");
  bucket(gst, "GST", "kpIndex" as never);
  bucket(flr, "FLR", "classType" as never);
  bucket(sep, "SEP", "eventTime" as never);

  timeline.sort(
    (a: DonkiSummary["timeline"][number], b: DonkiSummary["timeline"][number]) =>
      new Date(a.time).getTime() - new Date(b.time).getTime()
  );

  return {
    totalEvents: cme.length + gst.length + flr.length + sep.length,
    flareCount: flr.length,
    geomagneticStormCount: gst.length,
    protonEvents: sep.length,
    timeline
  };
}

export async function fetchDonkiSummary(startDate: string, endDate: string): Promise<DonkiSummary> {
  const events = await fetchDonkiEvents(startDate, endDate);
  return summarizeDonki(events);
}
