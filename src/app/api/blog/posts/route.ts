import { NextResponse } from "next/server";

/**
 * Layer 3 — proxy route handler for the post list.
 *
 * GET /api/blog/posts  ->  GET {ADAGIO_API_BASE_URL}/api/blog/posts/
 *
 * Responsibilities:
 *  - accept the incoming GET request from the Service layer
 *  - forward only the whitelisted query params (never arbitrary URLs)
 *  - call the external Adagio API using the server-only base URL
 *  - map upstream failures to proper HTTP status codes
 *  - keep ADAGIO_API_BASE_URL out of the browser
 */

/** Query parameters the external API supports and we allow to pass through. */
const ALLOWED_PARAMS = ["featured", "ordering", "page", "search"] as const;

export async function GET(request: Request) {
  const baseUrl = process.env.ADAGIO_API_BASE_URL;

  if (!baseUrl) {
    console.error("[api/blog/posts] ADAGIO_API_BASE_URL is not configured");
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 },
    );
  }

  // Rebuild a clean query string from the incoming request.
  const incoming = new URL(request.url).searchParams;
  const outbound = new URLSearchParams();
  for (const key of ALLOWED_PARAMS) {
    const value = incoming.get(key);
    if (value !== null) outbound.set(key, value);
  }

  const target = `${baseUrl}/api/blog/posts/?${outbound.toString()}`;

  try {
    const upstream = await fetch(target, {
      headers: { Accept: "application/json" },
      // SSR data should stay fresh; the page layer decides its own caching.
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });

    if (!upstream.ok) {
      // Forward the upstream status (404, 502, ...) instead of hiding it.
      return NextResponse.json(
        { error: "Upstream API error", status: upstream.status },
        { status: upstream.status },
      );
    }

    const data = await upstream.json();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
    });
  } catch (error) {
    console.error("[api/blog/posts] upstream request failed:", error);
    return NextResponse.json(
      { error: "Upstream API unreachable" },
      { status: 502 },
    );
  }
}
