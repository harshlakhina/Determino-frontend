function DailyGkQuizResultSkeleton() {
  return (
    <div className="min-h-screen animate-pulse bg-[#F8F8FC] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="h-2 w-16 rounded bg-[#E3E6F0]" />
            <div className="h-6 w-48 rounded bg-[#E3E6F0]" />
            <div className="h-3 w-72 rounded bg-[#E3E6F0]" />
          </div>

          <div className="h-16 w-24 rounded-xl bg-[#E3E6F0]" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="h-16 rounded-xl bg-white p-4">
            <div className="h-5 w-8 rounded bg-[#E3E6F0]" />
            <div className="mt-2 h-2 w-20 rounded bg-[#E3E6F0]" />
          </div>

          <div className="h-16 rounded-xl bg-white p-4">
            <div className="h-5 w-8 rounded bg-[#E3E6F0]" />
            <div className="mt-2 h-2 w-24 rounded bg-[#E3E6F0]" />
          </div>

          <div className="h-16 rounded-xl bg-white p-4">
            <div className="h-4 w-24 rounded bg-[#E3E6F0]" />
            <div className="mt-2 h-2 w-16 rounded bg-[#E3E6F0]" />
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4 h-1.5 w-full rounded-full bg-[#E3E6F0]" />

        {/* Question Card */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-[#E3E6F0] bg-white">
          {/* Question Header */}
          <div className="flex items-center justify-between border-b border-[#E9E9F0] px-5 py-4">
            <div className="h-3 w-24 rounded bg-[#E3E6F0]" />
            <div className="h-6 w-14 rounded-full bg-[#E3E6F0]" />
          </div>

          {/* Question Content */}
          <div className="px-5 py-6">
            <div className="h-2 w-20 rounded bg-[#E3E6F0]" />

            <div className="mt-4 h-6 w-3/4 rounded bg-[#E3E6F0]" />

            {/* Options */}
            <div className="mt-5 space-y-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-12 items-center justify-between rounded-lg border border-[#E3E6F0] px-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-5 w-5 rounded-md bg-[#E3E6F0]" />
                    <div
                      className={`h-3 rounded bg-[#E3E6F0] ${
                        index === 0 ? "w-28" : "w-36"
                      }`}
                    />
                  </div>

                  {index === 0 && (
                    <div className="h-2 w-16 rounded bg-[#E3E6F0]" />
                  )}
                </div>
              ))}
            </div>

            {/* Review */}
            <div className="mt-5 rounded-lg border border-[#E3E6F0] bg-[#FAFAFC] px-4 py-3">
              <div className="h-2 w-20 rounded bg-[#E3E6F0]" />
              <div className="mt-2 h-2 w-64 rounded bg-[#E3E6F0]" />
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between border-t border-[#E9E9F0] px-5 py-4">
            <div className="h-9 w-24 rounded-lg bg-[#E3E6F0]" />
            <div className="h-9 w-20 rounded-lg bg-[#E3E6F0]" />
          </div>

          {/* Question Numbers */}
          <div className="flex gap-2 border-t border-[#E9E9F0] px-5 py-3">
            {Array.from({ length: 10 }).map((_, index) => (
              <div key={index} className="h-7 w-7 rounded-md bg-[#E3E6F0]" />
            ))}
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-4 flex justify-center">
          <div className="h-9 w-32 rounded-lg bg-[#E3E6F0]" />
        </div>
      </div>
    </div>
  );
}

export default DailyGkQuizResultSkeleton;
