import Image from "next/image";
import Link from "next/link";
import { formatPersianDate, formatPersianNumber, toIsoDateAttr } from "@/lib/format";
import type { BlogPostListItem } from "@/types/blog";

/**
 * Standard article card used in the LATEST grid and the featured grid.
 * Entire card is one link; image, badges, meta, excerpt, read-more row.
 */
export default function PostCard({ post }: { post: BlogPostListItem }) {
  const date = formatPersianDate(post.published_at);
  const dateIso = toIsoDateAttr(post.published_at);

  return (
    <article className="group h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_16px_48px_rgba(0,0,0,0.35)]"
      >
        <div className="relative aspect-16/10 overflow-hidden bg-muted">
          {post.featured_image ? (
            <Image
              src={post.featured_image}
              alt={post.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover grayscale-0 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 md:grayscale"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-muted" />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-70"
          />
          {post.category && (
            <span className="absolute top-4 right-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
              {post.category}
            </span>
          )}
          {post.featured && (
            <span className="absolute top-4 left-4 rounded-full border border-white/25 bg-white/90 px-3 py-1 text-xs font-bold text-black backdrop-blur-md">
              ویژه
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="mb-4 flex items-center gap-3 text-xs text-muted-foreground">
            {date && dateIso && <time dateTime={dateIso}>{date}</time>}
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted-foreground/50" />
            <span>{formatPersianNumber(post.view_count)} بازدید</span>
          </div>

          <h2 className="mb-3 line-clamp-2 text-lg leading-[1.7] font-bold text-foreground transition-colors duration-300 group-hover:text-white md:text-xl">
            {post.title}
          </h2>
          <p className="line-clamp-3 text-sm leading-loose text-muted-foreground md:text-[15px]">
            {post.excerpt}
          </p>

          <div className="mt-auto pt-6">
            <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
              <span className="text-xs font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                مطالعه مقاله
              </span>
              <span
                aria-hidden="true"
                className="text-lg text-muted-foreground transition-transform duration-300 group-hover:-translate-x-1"
              >
                ←
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
