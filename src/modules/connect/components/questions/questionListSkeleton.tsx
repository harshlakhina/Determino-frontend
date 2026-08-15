const QuestionListSkeleton = () => {
  return (
    <div className="space-y-4">
      {/* Create Post Skeleton */}
      <div className="animate-pulse rounded-xl border border-border-default bg-white">
        <div className="flex items-center justify-between gap-3 p-4">
          <div className="flex flex-1 items-center gap-3">
            <div className="h-10 w-10 shrink-0 rounded-full bg-neutral-200" />

            <div className="h-4 w-48 rounded-md bg-neutral-200" />
          </div>

          <div className="h-9 w-28 rounded-lg bg-neutral-200" />
        </div>

        <div className="flex gap-4 border-t border-border-default px-4 py-3">
          <div className="h-4 w-12 rounded bg-neutral-200" />
          <div className="h-4 w-12 rounded bg-neutral-200" />
          <div className="h-4 w-12 rounded bg-neutral-200" />
          <div className="h-4 w-16 rounded bg-neutral-200" />
        </div>
      </div>

      {/* Question Skeletons */}
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-xl border border-border-default bg-white p-4"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 rounded-full bg-neutral-200" />

              <div className="space-y-2">
                <div className="h-3.5 w-32 rounded bg-neutral-200" />

                <div className="h-3 w-52 rounded bg-neutral-200" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden h-6 w-16 rounded-md bg-neutral-200 sm:block" />

              <div className="h-5 w-5 rounded bg-neutral-200" />
            </div>
          </div>

          {/* Content */}
          <div className="mt-4 space-y-3 sm:ml-[52px]">
            <div className="h-4 w-3/5 rounded bg-neutral-200" />

            <div className="space-y-2">
              <div className="h-3 w-full rounded bg-neutral-200" />
              <div className="h-3 w-5/6 rounded bg-neutral-200" />
            </div>

            {/* Tags */}
            <div className="flex gap-2 pt-1">
              <div className="h-6 w-16 rounded-md bg-neutral-200" />
              <div className="h-6 w-20 rounded-md bg-neutral-200" />
              <div className="h-6 w-14 rounded-md bg-neutral-200" />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-5">
                <div className="h-3 w-14 rounded bg-neutral-200" />
                <div className="h-3 w-14 rounded bg-neutral-200" />
                <div className="h-3 w-12 rounded bg-neutral-200" />
                <div className="h-3 w-12 rounded bg-neutral-200" />
              </div>

              <div className="h-3 w-20 rounded bg-neutral-200" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuestionListSkeleton;
