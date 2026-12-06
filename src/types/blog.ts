/**
 * Types mirroring the Adagio blog API responses.
 * Source of truth: https://api.adagiostyle.ir/api/schema/ (OpenAPI) and live responses.
 */

export interface PostAuthor {
  full_name: string;
  avatar: string | null;
}

/** Item shape of GET /api/blog/posts/ (schema: PostList) */
export interface BlogPostListItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  featured: boolean;
  featured_image: string;
  category: string | null;
  author: PostAuthor;
  published_at: string | null;
  view_count: number;
}

/** Pagination envelope returned by the list endpoint (Django REST Framework). */
export interface PaginatedBlogPosts {
  count: number;
  next: string | null;
  previous: string | null;
  results: BlogPostListItem[];
}

/** Gallery item attached to a post (schema: PostMedia) */
export interface PostMedia {
  id: number;
  file: string;
  alt_text: string;
  is_video: boolean;
}

/** SEO block prepared by the backend for each post (schema: MetaTag) */
export interface PostMetaTag {
  title?: string;
  description?: string;
  canonical_url?: string;
  is_indexable?: boolean;
  og_title?: string;
  og_description?: string;
  og_image?: string | null;
  twitter_card?: string;
}

/** Item shape of GET /api/blog/posts/{slug}/ (schema: PostDetail) */
export interface BlogPostDetail extends BlogPostListItem {
  content_html: string;
  allow_comments: boolean;
  media: PostMedia[];
  meta_tag: PostMetaTag;
  json_ld: Record<string, unknown>;
  breadcrumb_ld: Record<string, unknown>;
  related_products: unknown[];
  updated_at: string;
}

/** Query options understood by GET /api/blog/posts/ */
export interface GetPostsParams {
  featured?: boolean;
  ordering?: string;
  page?: number;
  search?: string;
}
