import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import ArticleContent from "@/components/blog/ArticleContent";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import { formatPersianDate, formatPersianNumber, toIsoDateAttr } from "@/lib/format";
import { getPostBySlug } from "@/services/blogService";
import type { BlogPostDetail } from "@/types/blog";

type PageProps = { params: Promise<{ slug: string }> };

/**
 * Deduplicates the article lookup between generateMetadata() and the page
 * so one request to the backend serves both (React cache, per request).
 */
const findPost = cache(getPostBySlug);

const TWITTER_CARDS = ["summary", "summary_large_image", "player"] as const;

function buildMetadata(post: BlogPostDetail): Metadata {
  const title = post.meta_tag.title || post.title;
  const description = post.meta_tag.description || post.excerpt;
  const ogTitle = post.meta_tag.og_title || title;
  const ogDescription = post.meta_tag.og_description || description;
  const ogImage = post.meta_tag.og_image || post.featured_image || undefined;
  const indexable = post.meta_tag.is_indexable !== false;

  const twitterCard = TWITTER_CARDS.find((card) => card === post.meta_tag.twitter_card);

  return {
    title,
    description,
    // Canonical always points at THIS site, built from the real slug.
    alternates: { canonical: `/blog/${post.slug}` },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "article",
      locale: "fa_IR",
      siteName: "ADAGIO",
      url: `/blog/${post.slug}`,
      title: ogTitle,
      description: ogDescription,
      images: ogImage ? [{ url: ogImage }] : undefined,
      publishedTime: toIsoDateAttr(post.published_at) ?? undefined,
      modifiedTime: toIsoDateAttr(post.updated_at) ?? undefined,
      authors: [post.author.full_name],
      section: post.category ?? undefined,
    },
    twitter: {
      card: twitterCard ?? "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await findPost(slug);
  if (!post) return { title: "مقاله یافت نشد", robots: { index: false, follow: false } };
  return buildMetadata(post);
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = await findPost(slug);
  if (!post) notFound();

  const published = formatPersianDate(post.published_at);
  const publishedIso = toIsoDateAttr(post.published_at);
  const updated = formatPersianDate(post.updated_at);
  const updatedIso = toIsoDateAttr(post.updated_at);

  return (
    <article>
      <header className="mx-auto max-w-5xl px-5 pt-20 pb-12 md:px-8 md:pt-13 md:pb-10">
        <Breadcrumbs
          className="mb-10"
          items={[
            { label: "خانه", href: "/" },
            { label: "مجله آداجیو", href: "/blog" },
            { label: post.title },
          ]}
        />

        {post.category && (
          <div className="mb-5">
            <span className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
              {post.category}
            </span>
          </div>
        )}

        <h1 className="max-w-4xl text-4xl leading-[1.35] font-black tracking-tight md:text-6xl">
          {post.title}
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-loose text-muted-foreground md:text-lg">
          {post.meta_tag.description || post.excerpt}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-muted-foreground">
          <span>
            نویسنده:{" "}
            <strong className="font-medium text-foreground">{post.author.full_name}</strong>
          </span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted-foreground/50" />
          {published && publishedIso && <time dateTime={publishedIso}>{published}</time>}
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted-foreground/50" />
          <span>بروزرسانی: {updated ?? "—"}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted-foreground/50" />
          <span>{formatPersianNumber(post.view_count)} بازدید</span>
        </div>
      </header>

      {post.featured_image && (
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-card">
            <Image
              src={post.featured_image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
        <ArticleContent html={post.content_html} />
      </div>

      {post.media.length > 0 && (
        <section
          aria-labelledby="article-media-title"
          className="mx-auto max-w-5xl px-5 pb-20 md:px-8"
        >
          <h2 id="article-media-title" className="mb-8 text-2xl font-black">
            تصاویر مقاله
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {post.media.map((item) =>
              item.is_video ? (
                <video
                  key={item.id}
                  src={item.file}
                  controls
                  className="w-full overflow-hidden rounded-xl border border-border bg-card"
                />
              ) : (
                <div
                  key={item.id}
                  className="relative aspect-4/3 overflow-hidden rounded-xl border border-border bg-card"
                >
                  <Image
                    src={item.file}
                    alt={item.alt_text || post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ),
            )}
          </div>
        </section>
      )}

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="text-xs text-muted-foreground">دسته‌بندی</p>
            <p className="mt-1 font-bold">{post.category || "مجله آداجیو"}</p>
          </div>
          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-3 rounded-full border border-border px-5 py-3 text-sm transition-colors hover:bg-white/4"
          >
            <span>بازگشت به مجله</span>
            <span aria-hidden="true">←</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}
