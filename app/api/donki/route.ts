import { NextResponse } from "next/server";
import { fetchDonkiEvents, summarizeDonki } from "@/lib/nasa";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const startDate = searchParams.get("startDate") ?? new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString().split("T")[0];
  const endDate = searchParams.get("endDate") ?? new Date().toISOString().split("T")[0];

  try {
    const events = await fetchDonkiEvents(startDate, endDate);
    const summary = summarizeDonki(events);

    return NextResponse.json(
      { events, summary },
      {
        headers: {
          "Cache-Control": "s-maxage=600, stale-while-revalidate=1200"
        }
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "Unable to load NASA DONKI data",
        error: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
