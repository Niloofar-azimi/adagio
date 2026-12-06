import Image from "next/image";
import Link from "next/link";
import { formatPersianDate, formatPersianNumber, toIsoDateAttr } from "@/lib/format";
import type { BlogPostListItem } from "@/types/blog";

/**
 * Compact ranked row for the MOST READ list: position number, thumbnail,
 * title and meta. `rank` is 1-based and rendered with Persian digits.
 */
export default function PopularPostItem({
  post,
  rank,
}: {
  post: BlogPostListItem;
  rank: number;
}) {
  const date = formatPersianDate(post.published_at);
  const dateIso = toIsoDateAttr(post.published_at);

  return (
    <li className="group h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="flex h-full items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.03]"
      >
        <span
          aria-hidden="true"
          className="w-8 shrink-0 text-center text-2xl font-black tabular-nums text-muted-foreground/50 transition-colors duration-300 group-hover:text-foreground md:text-3xl"
        >
          {formatPersianNumber(rank)}
        </span>

        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted md:h-20 md:w-20">
          {post.featured_image ? (
            <Image
              src={post.featured_image}
              alt={post.title}
              fill
              sizes="80px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-muted" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-sm leading-[1.8] font-bold text-foreground md:text-base">
            {post.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {date && dateIso && <time dateTime={dateIso}>{date}</time>}
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted-foreground/50" />
            <span>{formatPersianNumber(post.view_count)} بازدید</span>
          </div>
        </div>
      </Link>
    </li>
  );
}
