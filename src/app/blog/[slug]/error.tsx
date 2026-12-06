"use client";

import ErrorState from "@/components/ErrorState";

/** Route-level error boundary for /blog/[slug]. */
export default function ArticleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorState error={error} reset={reset} />;
}
