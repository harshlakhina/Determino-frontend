function InsightSkeleton() {
  return (
    <div className="flex gap-3 border-b border-border-default py-4">
      <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-gray-200" />

      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
        <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
        <div className="h-3 w-4/5 animate-pulse rounded bg-gray-200" />
        <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
      </div>
    </div>
  );
}

export default InsightSkeleton;
