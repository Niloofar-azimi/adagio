/**
 * Full-area loading indicator used by the route-level loading.tsx files.
 * Mirrors the reference site's "در حال بارگذاری" spinner.
 */
export default function LoadingState() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center overflow-hidden px-5">
      <div className="text-center">
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-full border border-white/20" />
          <div className="h-12 w-12 animate-spin rounded-full border border-white/20 border-t-white" />
          <div className="absolute h-2 w-2 animate-pulse rounded-full bg-white" />
        </div>
        <p className="mt-10 animate-pulse text-xs tracking-[0.5em] text-white/40 uppercase">
          در حال بارگذاری
        </p>
      </div>
    </div>
  );
}
