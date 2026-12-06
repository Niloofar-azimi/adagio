"use client";

import Link from "next/link";

/**
 * Friendly retry UI shown by error.tsx boundaries when the data layer fails
 * (backend unreachable, timeout, 5xx). `reset()` re-renders the segment.
 */
export default function ErrorState({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-5 text-center">
      <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">خطا</p>
      <h2 className="text-2xl font-black md:text-3xl">
        در دریافت مقالات مشکلی پیش آمد
      </h2>
      <p className="max-w-md text-sm leading-loose text-muted-foreground">
        ارتباط با سرور برقرار نشد. لطفاً چند لحظه دیگر دوباره تلاش کنید.
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-border px-6 py-3 text-sm transition-colors hover:bg-white/5 hover:border-white/30"
        >
          تلاش مجدد
        </button>
        <Link
          href="/blog"
          className="rounded-full border border-border px-6 py-3 text-sm transition-colors hover:bg-white/5 hover:border-white/30"
        >
          بازگشت به مجله
        </Link>
      </div>
      {process.env.NODE_ENV === "development" && error.message && (
        <p className="mt-4 max-w-xl text-xs break-words text-muted-foreground/60" dir="ltr">
          {error.message}
        </p>
      )}
    </div>
  );
}
