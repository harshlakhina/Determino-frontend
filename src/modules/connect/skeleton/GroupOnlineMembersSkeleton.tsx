function GroupOnlineMembersSkeleton() {
  return (
    <aside className="hidden w-[300px] shrink-0 border-l border-gray-200 bg-white lg:flex lg:flex-col xl:w-[320px]">
      {/* Header */}
      <div className="flex h-14 shrink-0 items-center border-b border-gray-100 px-4">
        <div className="w-full">
          <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />

          <div className="mt-1.5 h-2 w-32 animate-pulse rounded bg-gray-100" />
        </div>
      </div>

      {/* Users */}
      <div className="min-h-0 flex-1 overflow-hidden px-3 py-2.5">
        <div className="space-y-0.5">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-lg px-2.5 py-2"
            >
              {/* Avatar */}
              <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-gray-200" />

              {/* Info */}
              <div className="min-w-0 flex-1">
                <div className="h-3 w-24 animate-pulse rounded bg-gray-200" />

                <div className="mt-1.5 h-2 w-14 animate-pulse rounded bg-gray-100" />
              </div>

              {/* Status */}
              <div className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-gray-200" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default GroupOnlineMembersSkeleton;
