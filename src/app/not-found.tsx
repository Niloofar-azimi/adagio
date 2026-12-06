import Link from "next/link";

/** 404 page — shown by notFound() for unknown slugs and missing routes. */
export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-5 text-center">
      <p aria-hidden="true" className="text-7xl font-black tabular-nums text-white/10">
        ۴۰۴
      </p>
      <h1 className="text-3xl font-black md:text-4xl">صفحه مورد نظر یافت نشد</h1>
      <p className="max-w-md text-sm leading-loose text-muted-foreground">
        ممکن است آدرس را اشتباه وارد کرده باشید یا مقاله موردنظر حذف شده باشد.
      </p>
      <Link
        href="/blog"
        className="mt-2 inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm transition-colors hover:bg-white/5 hover:border-white/30"
      >
        <span>بازگشت به مجله</span>
        <span aria-hidden="true">←</span>
      </Link>
    </div>
  );
}
