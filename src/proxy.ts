/* ————————————————————————————————————————
   Advaita Archive · Edge Middleware
   Lightweight bot guard for /api routes.
   Runs at the Vercel Edge before serverless functions.
   Blocks obvious scrapers; real browsers pass through.
———————————————————————————————————————— */

import { NextRequest, NextResponse } from "next/server";

/** User-agent substrings that indicate automated scraping. */
const BLOCKED_AGENTS = [
  "python-requests",
  "python-urllib",
  "curl/",
  "wget/",
  "scrapy",
  "httpclient",
  "java/",
  "go-http-client",
  "axios/",
  "node-fetch",
  "undici",
];

export function proxy(request: NextRequest) {
  // Only guard API routes
  if (!request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  const ua = (request.headers.get("user-agent") ?? "").toLowerCase();

  // Block requests with no user-agent (most browsers always send one)
  if (!ua) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // Block known scraping libraries
  if (BLOCKED_AGENTS.some((bot) => ua.includes(bot))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};

