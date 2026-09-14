function GroupListSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-[16px] border border-neutral-200 bg-white p-4"
        >
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 shrink-0 rounded-full bg-neutral-200" />

            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-4 w-3/5 rounded bg-neutral-200" />
              <div className="h-3 w-1/3 rounded bg-neutral-200" />
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="h-3 w-full rounded bg-neutral-200" />
            <div className="h-3 w-4/5 rounded bg-neutral-200" />
          </div>

          <div className="mt-4 h-9 w-full rounded-[10px] bg-neutral-200" />
        </div>
      ))}
    </div>
  );
}

export default GroupListSkeleton;
