function TodayLeaderboardSkeleton() {
  return (
    <section className="animate-pulse rounded-xl border border-[#E3E6F0] bg-white p-4 shadow-[0_5px_16px_rgba(87,70,223,0.05)]">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-5 w-40 rounded bg-gray-200" />
          <div className="h-3 w-32 rounded bg-gray-200" />
        </div>

        <div className="h-5 w-10 rounded-full bg-gray-200" />
      </div>

      {/* Users */}
      <div className="mt-4 space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-2.5 border-b border-[#ECECF5] py-2.5 last:border-b-0"
          >
            <div className="h-3 w-4 rounded bg-gray-200" />

            <div className="h-8 w-8 shrink-0 rounded-full bg-gray-200" />

            <div className="flex-1">
              <div className="h-3 w-24 rounded bg-gray-200" />
            </div>

            <div className="h-3 w-10 rounded bg-gray-200" />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-3 border-t border-[#ECECF5] pt-3">
        <div className="h-3 w-52 rounded bg-gray-200" />
      </div>
    </section>
  );
}

export default TodayLeaderboardSkeleton;

