import { NextResponse } from "next/server";
import { isValidSlug } from "@/lib/slug";

/**
 * Layer 3 — proxy route handler for a single post.
 *
 * GET /api/blog/posts/{slug}  ->  GET {ADAGIO_API_BASE_URL}/api/blog/posts/{slug}/
 *
 * Same responsibilities as the list handler, plus slug validation so arbitrary
 * strings can never be injected into the upstream URL.
 */

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(request: Request, { params }: RouteContext) {
  const baseUrl = process.env.ADAGIO_API_BASE_URL;

  if (!baseUrl) {
    console.error("[api/blog/posts/[slug]] ADAGIO_API_BASE_URL is not configured");
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 },
    );
  }

  const { slug } = await params;

  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
  }

  const target = `${baseUrl}/api/blog/posts/${encodeURIComponent(slug)}/`;

  try {
    const upstream = await fetch(target, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });

    // 404 from the backend means "no such article" — forward it unchanged.
    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Post not found", status: upstream.status },
        { status: upstream.status },
      );
    }

    const data = await upstream.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("[api/blog/posts/[slug]] upstream request failed:", error);
    return NextResponse.json(
      { error: "Upstream API unreachable" },
      { status: 502 },
    );
  }
}
