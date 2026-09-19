function QuizQuestionSkeleton() {
  return (
    <div className="min-h-screen bg-[#FCFCFF] animate-pulse">
      {/* Header */}
      <header className="border-b border-[#E3E6F0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-4">
          <div className="h-9 w-9 shrink-0 rounded-lg bg-[#E9EAF2]" />

          <div>
            <div className="h-6 w-48 rounded bg-[#E9EAF2]" />
            <div className="mt-2 h-3 w-24 rounded bg-[#E9EAF2]" />
          </div>
        </div>
      </header>

      {/* Quiz Layout */}
      <main className="mx-auto grid max-w-6xl gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        {/* Left - Quiz */}
        <section>
          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div className="h-4 w-32 rounded bg-[#E9EAF2]" />

              <div className="h-3 w-28 rounded bg-[#E9EAF2]" />
            </div>

            <div className="mt-3 h-2 w-full rounded-full bg-[#E9EAF2]" />
          </div>

          {/* Question */}
          <div className="h-8 w-3/4 rounded bg-[#E9EAF2]" />

          {/* Options */}
          <div className="mt-6 space-y-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="flex items-center rounded-xl border border-[#E3E6F0] bg-white p-4"
              >
                <div className="h-4 w-3/4 rounded bg-[#E9EAF2]" />
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <div className="h-10 w-24 rounded-lg bg-[#E9EAF2]" />

            <div className="h-10 w-20 rounded-lg bg-[#E9EAF2]" />
          </div>
        </section>

        {/* Right - Questions */}
        <aside className="h-fit rounded-xl border border-[#E3E6F0] bg-white p-4">
          <div className="mb-4 h-5 w-32 rounded bg-[#E9EAF2]" />

          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
              <div key={item} className="h-9 rounded-lg bg-[#E9EAF2]" />
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}

export default QuizQuestionSkeleton;
