import { NextResponse } from "next/server";
import { fetchApodImage } from "@/lib/nasa";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") ?? undefined;

  try {
    const apod = await fetchApodImage(date);
    return NextResponse.json(apod, {
      headers: {
        "Cache-Control": "s-maxage=300, stale-while-revalidate=600"
      }
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Unable to load NASA APOD data",
        error: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
