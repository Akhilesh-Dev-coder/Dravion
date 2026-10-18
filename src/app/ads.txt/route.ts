import { NextResponse } from "next/server";

// AdSense removed — ads.txt intentionally empty.
export async function GET() {
  return new NextResponse("", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
