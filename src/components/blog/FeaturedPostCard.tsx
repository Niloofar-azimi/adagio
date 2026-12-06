import Image from "next/image";
import Link from "next/link";
import { formatPersianDate, toIsoDateAttr } from "@/lib/format";
import type { BlogPostListItem } from "@/types/blog";

/**
 * Large two-column hero card for the first (most recent) featured article.
 */
export default function FeaturedPostCard({ post }: { post: BlogPostListItem }) {
  const date = formatPersianDate(post.published_at);
  const dateIso = toIsoDateAttr(post.published_at);

  return (
    <article className="group mb-10 md:mb-14">
      <Link
        href={`/blog/${post.slug}`}
        className="grid overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:border-white/20 hover:shadow-[0_16px_48px_rgba(0,0,0,0.35)] md:grid-cols-2"
      >
        <div className="relative aspect-16/10 overflow-hidden bg-muted md:aspect-auto md:min-h-[360px]">
          {post.featured_image ? (
            <Image
              src={post.featured_image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover grayscale-0 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 md:grayscale"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-muted" />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-70"
          />
          <span className="absolute top-4 right-4 rounded-full border border-white/25 bg-white/90 px-3 py-1 text-xs font-bold text-black backdrop-blur-md">
            پست ویژه
          </span>
        </div>

        <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {post.category && (
              <span className="rounded-full border border-border px-3 py-1">
                {post.category}
              </span>
            )}
            {date && dateIso && <time dateTime={dateIso}>{date}</time>}
          </div>

          <h3 className="text-2xl leading-[1.5] font-black text-foreground md:text-4xl">
            {post.title}
          </h3>
          <p className="line-clamp-3 text-sm leading-loose text-muted-foreground md:text-base">
            {post.excerpt}
          </p>

          <div className="mt-2 flex items-center justify-between border-t border-border pt-4">
            <span className="text-sm font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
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
      </Link>
    </article>
  );
}
