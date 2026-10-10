function DiscoverCardShimmer() {
  return (
    <article className="w-full animate-pulse rounded-2xl border border-border-light bg-background-card p-4">
      {/* User Info */}
      <div className="flex items-start gap-3">
        <div className="h-12 w-12 shrink-0 rounded-full bg-background-secondary" />

        <div className="flex-1 space-y-2 pt-1">
          <div className="h-4 w-32 rounded bg-background-secondary" />

          <div className="flex gap-2">
            <div className="h-4 w-16 rounded bg-background-secondary" />
            <div className="h-4 w-24 rounded bg-background-secondary" />
          </div>
        </div>
      </div>

      {/* Quote */}
      <div className="mt-3 min-h-[62px] rounded-r-lg border-l-[3px] border-background-secondary bg-background-secondary px-3 py-2">
        <div className="space-y-2 pt-2">
          <div className="h-3 w-full rounded bg-background-card" />
          <div className="h-3 w-3/4 rounded bg-background-card" />
        </div>
      </div>

      {/* Focused Hours */}
      <div className="mt-3 border-b border-border-light pb-3">
        <div className="h-4 w-32 rounded bg-background-secondary" />
      </div>

      {/* Actions */}
      <div className="mt-3 flex gap-2">
        <div className="h-9 flex-1 rounded-lg bg-background-secondary" />
        <div className="h-9 flex-1 rounded-lg bg-background-secondary" />
      </div>
    </article>
  );
}

export default DiscoverCardShimmer;
