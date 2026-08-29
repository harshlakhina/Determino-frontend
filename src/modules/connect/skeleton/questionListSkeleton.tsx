function QuestionListSkeleton() {
  return (
    <div className="w-full min-w-0 space-y-4">
      {Array.from({ length: 3 }).map((_, index) => (
        <article
          key={index}
          className="w-full rounded-2xl border border-border-default bg-white p-4 shadow-sm sm:p-5"
        >
          {/* User */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-background-secondary" />

            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="h-3.5 w-32 animate-pulse rounded bg-background-secondary" />
              <div className="h-3 w-20 animate-pulse rounded bg-background-secondary" />
            </div>
          </div>

          {/* Question */}
          <div className="mt-5 space-y-2.5">
            <div className="h-4 w-4/5 animate-pulse rounded bg-background-secondary" />
            <div className="h-3 w-full animate-pulse rounded bg-background-secondary" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-background-secondary" />
          </div>

          {/* Tags */}
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-16 animate-pulse rounded-full bg-background-secondary" />
            <div className="h-6 w-20 animate-pulse rounded-full bg-background-secondary" />
          </div>

          {/* Footer */}
          <div className="mt-4 flex items-center justify-between border-t border-border-default pt-3">
            <div className="flex gap-4">
              <div className="h-4 w-20 animate-pulse rounded bg-background-secondary" />
              <div className="h-4 w-20 animate-pulse rounded bg-background-secondary" />
            </div>

            <div className="h-9 w-20 animate-pulse rounded-lg bg-background-secondary" />
          </div>
        </article>
      ))}
    </div>
  );
}

export default QuestionListSkeleton;
