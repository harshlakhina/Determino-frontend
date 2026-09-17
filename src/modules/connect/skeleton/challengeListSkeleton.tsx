function ChallengeListSkeleton() {
  return (
    <div className="space-y-5">
      {/* Challenge Header */}
      <section className="rounded-2xl border border-[#E3E6F0] bg-white p-5 shadow-[0_6px_20px_rgba(87,70,223,0.05)]">
        <div className="flex items-center justify-between gap-6">
          <div className="flex-1">
            <div className="mb-2 h-3 w-28 animate-pulse rounded bg-[#F1F2F8]" />

            <div className="h-7 w-72 animate-pulse rounded-md bg-[#E7E9F3]" />

            <div className="mt-2 h-4 w-full max-w-xl animate-pulse rounded bg-[#F1F2F8]" />
          </div>

          <div className="h-10 w-28 animate-pulse rounded-xl bg-[#F1F2F8]" />
        </div>
      </section>

      {/* Daily GK Quiz */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E3E6F0] bg-white shadow-[0_6px_20px_rgba(87,70,223,0.05)]">
        <div className="absolute left-0 top-0 h-full w-1 bg-[#E7E9F3]" />

        <div className="flex flex-col gap-6 px-5 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1">
            <div className="mb-3 h-6 w-24 animate-pulse rounded-full bg-[#F1F2F8]" />

            <div className="h-7 w-48 animate-pulse rounded-md bg-[#E7E9F3]" />

            <div className="mt-3 space-y-2">
              <div className="h-3.5 w-full max-w-3xl animate-pulse rounded bg-[#F1F2F8]" />
              <div className="h-3.5 w-3/4 max-w-2xl animate-pulse rounded bg-[#F1F2F8]" />
            </div>

            <div className="mt-5 flex gap-6">
              <div className="h-6 w-20 animate-pulse rounded bg-[#F1F2F8]" />
              <div className="h-6 w-24 animate-pulse rounded bg-[#F1F2F8]" />
              <div className="h-6 w-32 animate-pulse rounded bg-[#F1F2F8]" />
            </div>

            <div className="mt-3 h-4 w-28 animate-pulse rounded bg-[#F1F2F8]" />
          </div>

          <div className="flex shrink-0 flex-col items-center gap-3 border-t border-[#ECECF5] pt-4 lg:w-56 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div className="h-16 w-16 animate-pulse rounded-2xl bg-[#F1F2F8]" />

            <div className="h-12 w-full animate-pulse rounded-xl bg-[#E7E9F3]" />

            <div className="h-3 w-40 animate-pulse rounded bg-[#F1F2F8]" />
          </div>
        </div>
      </section>

      {/* Habits + Leaderboard */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* Daily Habits */}
        <section>
          <div className="mb-3">
            <div className="h-5 w-28 animate-pulse rounded bg-[#E7E9F3]" />

            <div className="mt-2 h-4 w-80 animate-pulse rounded bg-[#F1F2F8]" />
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E3E6F0] bg-white shadow-[0_5px_16px_rgba(87,70,223,0.05)]">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="relative flex items-center gap-4 border-b border-[#ECECF5] px-4 py-4 last:border-b-0"
              >
                <div className="absolute left-0 top-4 h-14 w-[3px] animate-pulse rounded-r bg-[#E7E9F3]" />

                <div className="h-11 w-11 shrink-0 animate-pulse rounded-lg bg-[#F1F2F8]" />

                <div className="min-w-0 flex-1">
                  <div className="h-4 w-56 animate-pulse rounded bg-[#E7E9F3]" />

                  <div className="mt-2 h-3 w-72 animate-pulse rounded bg-[#F1F2F8]" />
                </div>

                <div className="hidden w-48 shrink-0 md:block">
                  <div className="h-1.5 animate-pulse rounded-full bg-[#E7E9F3]" />

                  <div className="mt-2 h-3 w-full animate-pulse rounded bg-[#F1F2F8]" />
                </div>

                <div className="h-10 w-24 shrink-0 animate-pulse rounded-lg bg-[#E7E9F3]" />
              </div>
            ))}
          </div>
        </section>

        {/* Leaderboard */}
        <section className="rounded-xl border border-[#E3E6F0] bg-white p-4 shadow-[0_5px_16px_rgba(87,70,223,0.05)]">
          <div className="flex items-start justify-between">
            <div>
              <div className="h-5 w-40 animate-pulse rounded bg-[#E7E9F3]" />

              <div className="mt-2 h-3 w-32 animate-pulse rounded bg-[#F1F2F8]" />
            </div>

            <div className="h-6 w-12 animate-pulse rounded-full bg-[#F1F2F8]" />
          </div>

          <div className="mt-3">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 border-b border-[#ECECF5] py-2.5 last:border-b-0"
              >
                <div className="h-3 w-4 animate-pulse rounded bg-[#F1F2F8]" />

                <div className="h-8 w-8 animate-pulse rounded-full bg-[#E7E9F3]" />

                <div className="h-3 w-24 flex-1 animate-pulse rounded bg-[#F1F2F8]" />

                <div className="h-3 w-10 animate-pulse rounded bg-[#F1F2F8]" />
              </div>
            ))}
          </div>

          <div className="mt-3 border-t border-[#ECECF5] pt-3">
            <div className="h-3 w-52 animate-pulse rounded bg-[#F1F2F8]" />
          </div>
        </section>
      </div>
    </div>
  );
}

export default ChallengeListSkeleton;
