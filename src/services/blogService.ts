import { isValidSlug } from "@/lib/slug";
import type {
  BlogPostDetail,
  BlogPostListItem,
  GetPostsParams,
  PaginatedBlogPosts,
} from "@/types/blog";

/**
 * Layer 2 — Service layer.
 *
 * Components/pages never talk to the Adagio backend and never know its URL.
 * They call these functions, which in turn call OUR OWN Next.js route handlers
 * (Layer 3), which proxy to the external API (Layer 4).
 *
 *   Component -> blogService.ts -> route.ts -> Adagio Backend
 *
 * Server Components run on the server, where there is no browser origin, so
 * relative URLs like "/api/blog/posts" do not work. APP_BASE_URL provides the
 * absolute application URL for development and production.
 */

/** Thrown when the article does not exist (upstream 404). */
export class PostNotFoundError extends Error {
  constructor(slug: string) {
    super(`Blog post not found: ${slug}`);
    this.name = "PostNotFoundError";
  }
}

function getAppBaseUrl(): string {
  const base = process.env.APP_BASE_URL ??  "http://localhost:3000"
  if (!base) {
    throw new Error(
      "APP_BASE_URL is not configured. Set it in .env (see .env.example).",
    );
  }
  // Tolerate a trailing slash so `${base}/api/...` is always valid.
  return base.replace(/\/+$/, "");
}

async function fetchInternal<T>(path: string): Promise<T> {
  const url = `${getAppBaseUrl()}${path}`;

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    // Network-level failure while calling our own route handler.
    throw new Error(`Failed to reach application API at ${path}`, {
      cause: error,
    });
  }

  if (response.status === 404) {
    // Signalled separately so pages can call notFound().
    throw new PostNotFoundError(path);
  }

  if (!response.ok) {
    throw new Error(`Application API responded with ${response.status} for ${path}`);
  }

  return (await response.json()) as T;
}

function buildPostsQuery(params?: GetPostsParams): string {
  const search = new URLSearchParams();
  if (params?.featured !== undefined) search.set("featured", String(params.featured));
  if (params?.ordering) search.set("ordering", params.ordering);
  if (params?.page !== undefined) search.set("page", String(params.page));
  if (params?.search) search.set("search", params.search);

  const query = search.toString();
  return query ? `?${query}` : "";
}

/**
 * Get the paginated list of blog posts.
 * Proxied through /api/blog/posts with optional filters/ordering.
 */
export async function getPosts(
  params?: GetPostsParams,
): Promise<PaginatedBlogPosts> {
  return fetchInternal<PaginatedBlogPosts>(
    `/api/blog/posts${buildPostsQuery(params)}`,
  );
}

/**
 * Get a single post by its slug.
 * Returns null when the article does not exist (404) or the slug can never
 * address an article (fails the API's slug grammar).
 */
export async function getPostBySlug(
  slug: string,
): Promise<BlogPostDetail | null> {
  if (!isValidSlug(slug)) return null;

  try {
    return await fetchInternal<BlogPostDetail>(
      `/api/blog/posts/${encodeURIComponent(slug)}/`,
    );
  } catch (error) {
    if (error instanceof PostNotFoundError) return null;
    throw error;
  }
}

/**
 * Featured posts for the homepage "EDITOR'S PICKS" section,
 * sorted by published_at descending.
 */
export async function getFeaturedPosts(): Promise<BlogPostListItem[]> {
  const data = await getPosts({ featured: true, ordering: "-published_at" });
  return sortPostsByPublishedAt(data.results);
}

/**
 * Latest posts for the homepage "LATEST" section,
 * sorted by published_at descending.
 */
export async function getLatestPosts(limit?: number): Promise<BlogPostListItem[]> {
  const data = await getPosts({ ordering: "-published_at" });
  const sorted = sortPostsByPublishedAt(data.results);
  return limit ? sorted.slice(0, limit) : sorted;
}

/**
 * Most read posts for the homepage "MOST READ" section,
 * sorted by view_count descending.
 */
export async function getMostReadPosts(limit?: number): Promise<BlogPostListItem[]> {
  const data = await getPosts({ ordering: "-view_count" });
  const sorted = [...data.results].sort((a, b) => b.view_count - a.view_count);
  return limit ? sorted.slice(0, limit) : sorted;
}

/**
 * published_at may be a Gregorian ISO date or a Jalali year in ISO shape,
 * and Date.parse() rejects the latter (as does comparing mixed calendars as
 * timestamps). The upstream API orders the field as a plain string, and for
 * these values "descending string" is exactly "newest first", so we reproduce
 * that comparison. Nulls (unpublished) sort last.
 */
function sortPostsByPublishedAt(posts: BlogPostListItem[]): BlogPostListItem[] {
  return [...posts].sort((a, b) => {
    if (a.published_at === b.published_at) return 0;
    if (a.published_at === null) return 1;
    if (b.published_at === null) return -1;
    return a.published_at < b.published_at ? 1 : -1;
  });
}
