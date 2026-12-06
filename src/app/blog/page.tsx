import type { Metadata } from "next";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import FeaturedPostCard from "@/components/blog/FeaturedPostCard";
import PopularPostItem from "@/components/blog/PopularPostItem";
import PostCard from "@/components/blog/PostCard";
import SectionHeading from "@/components/blog/SectionHeading";
import { getFeaturedPosts, getLatestPosts, getMostReadPosts } from "@/services/blogService";

/** Reads live API data on every request; never prerendered at build time. */
export const dynamic = "force-dynamic";

/** Section counts match the reference homepage. */
const FEATURED_LIMIT = 6;
const LATEST_LIMIT = 6;
const MOST_READ_LIMIT = 6;

export const metadata: Metadata = {
  title: "مجله آداجیو | مقالات موسیقی، مد و فرهنگ پاپ",
  description:
    "مجله آداجیو؛ مجموعه‌ای از مقالات درباره موسیقی، هنرمندان، فرهنگ پاپ، استایل و داستان پشت محصولات آداجیو.",
  alternates: { canonical: "/blog" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "ADAGIO",
    url: "/blog",
    title: "مجله آداجیو | مقالات موسیقی، مد و فرهنگ پاپ",
    description:
      "مجله آداجیو؛ مجموعه‌ای از مقالات درباره موسیقی، هنرمندان، فرهنگ پاپ، استایل و داستان پشت محصولات آداجیو.",
  },
  twitter: {
    card: "summary_large_image",
    title: "مجله آداجیو | مقالات موسیقی، مد و فرهنگ پاپ",
    description:
      "مجله آداجیو؛ مجموعه‌ای از مقالات درباره موسیقی، هنرمندان، فرهنگ پاپ، استایل و داستان پشت محصولات آداجیو.",
  },
};

const SECTION_LINKS = [
  { href: "#featured-posts", label: "ویژه" },
  { href: "#latest-posts", label: "جدیدترین" },
  { href: "#popular-posts", label: "محبوب‌ترین" },
];

/**
 * Blog homepage: intro hero, anchor nav, then the three data-driven
 * sections (EDITOR'S PICKS / LATEST / MOST READ). All posts come from the
 * service layer — nothing is hardcoded here.
 */
export default async function BlogPage() {
  const [featured, latest, mostRead] = await Promise.all([
    getFeaturedPosts(),
    getLatestPosts(LATEST_LIMIT),
    getMostReadPosts(MOST_READ_LIMIT),
  ]);

  const [hero, ...featuredGrid] = featured;
  const hasPosts = featured.length > 0 || latest.length > 0 || mostRead.length > 0;

  return (
    <>
      <Breadcrumbs
        className="mx-auto max-w-7xl px-5 pt-8 md:px-8"
        items={[{ label: "خانه", href: "/" }, { label: "مجله آداجیو" }]}
      />

      {/* Intro hero */}
      <section
        aria-labelledby="blog-title"
        className="relative overflow-hidden border-b border-border"
      >
        <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 md:px-8 md:pt-20 md:pb-20 lg:pb-24">
          <div className="max-w-4xl">
            <p className="mb-5 text-xs font-medium tracking-[0.3em] text-muted-foreground uppercase">
              ADAGIO / JOURNAL
            </p>
            <h1
              id="blog-title"
              className="max-w-4xl text-4xl leading-[1.25] font-black tracking-tight md:text-6xl lg:text-7xl"
            >
              مجله آداجیو
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-[2] text-muted-foreground md:text-lg">
              جایی برای کشف داستان‌های موسیقی، هنرمندان، فرهنگ پاپ، استایل و
              چیزهایی که الهام‌بخش جهان آداجیو هستند.
            </p>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 h-72 w-72 rounded-full bg-white/[0.025] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-white/[0.02] blur-3xl"
        />
      </section>

      {/* Section anchors */}
      <nav aria-label="بخش‌های مجله" className="border-b border-border bg-card/20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-6 md:px-8">
          {SECTION_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-white/30 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {!hasPosts && (
        <div className="mx-auto max-w-7xl px-5 py-24 text-center md:px-8">
          <p className="text-sm leading-loose text-muted-foreground">
            هنوز مقاله‌ای در مجله آداجیو منتشر نشده است.
          </p>
        </div>
      )}

      {/* EDITOR'S PICKS */}
      {featured.length > 0 && (
        <section
          id="featured-posts"
          aria-labelledby="featured-posts-title"
          className="scroll-mt-24 border-b border-border bg-card/30"
        >
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
            <SectionHeading
              id="featured-posts-title"
              eyebrow="EDITOR'S PICKS"
              title="پست‌های ویژه"
              description="منتخب مقالات مجله آداجیو؛ مطالبی که برای کشف موسیقی، هنرمندان و فرهنگ پاپ پیشنهاد می‌کنیم."
            />
            {hero && <FeaturedPostCard post={hero} />}
            {featuredGrid.length > 0 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                {featuredGrid.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* LATEST */}
      {latest.length > 0 && (
        <section
          id="latest-posts"
          aria-labelledby="latest-posts-title"
          className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 md:px-8 md:py-24"
        >
          <SectionHeading
            id="latest-posts-title"
            eyebrow="LATEST"
            title="جدیدترین مقالات"
            description="تازه‌ترین نوشته‌های مجله آداجیو درباره موسیقی، فرهنگ و استایل."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {latest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* MOST READ */}
      {mostRead.length > 0 && (
        <section
          id="popular-posts"
          aria-labelledby="popular-posts-title"
          className="scroll-mt-24 border-y border-border bg-card/30"
        >
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
            <SectionHeading
              id="popular-posts-title"
              eyebrow="MOST READ"
              title="محبوب‌ترین مقالات"
              description="مقالاتی که بیشتر از همه توسط مخاطبان آداجیو خوانده شده‌اند."
            />
            <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
              {mostRead.map((post, index) => (
                <PopularPostItem key={post.id} post={post} rank={index + 1} />
              ))}
            </ol>
          </div>
        </section>
      )}
    </>
  );
}
