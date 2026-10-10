function ChallengeListSkeleton() {
  return (
    <div className="animate-pulse space-y-5">
      {/* Header */}
      <div className="space-y-2">
        <div className="h-6 w-40 rounded-lg bg-gray-200" />
        <div className="h-4 w-64 rounded-lg bg-gray-200" />
      </div>

      {/* Quiz */}
      <div className="rounded-xl border border-gray-100 bg-white p-5">
        <div className="mb-5 flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-5 w-32 rounded bg-gray-200" />
            <div className="h-3 w-52 rounded bg-gray-200" />
          </div>

          <div className="h-8 w-20 rounded-lg bg-gray-200" />
        </div>

        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-16 rounded-xl bg-gray-100" />
          ))}
        </div>
      </div>

      {/* Habits + Leaderboard */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* Habits */}
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <div className="mb-5 space-y-2">
            <div className="h-5 w-32 rounded bg-gray-200" />
            <div className="h-3 w-52 rounded bg-gray-200" />
          </div>

          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-16 rounded-xl bg-gray-100" />
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <div className="mb-5 space-y-2">
            <div className="h-5 w-36 rounded bg-gray-200" />
            <div className="h-3 w-44 rounded bg-gray-200" />
          </div>

          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="h-8 w-8 shrink-0 rounded-full bg-gray-200" />

                <div className="flex-1 space-y-2">
                  <div className="h-3 w-24 rounded bg-gray-200" />
                  <div className="h-2.5 w-16 rounded bg-gray-200" />
                </div>

                <div className="h-3 w-10 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChallengeListSkeleton;
