"use client";

import ErrorState from "@/components/ErrorState";

/** Route-level error boundary for /blog (and its nested article route). */
export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorState error={error} reset={reset} />;
}
