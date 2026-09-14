function GroupChatSkeleton() {
  return (
    <div className="flex h-[100dvh] min-h-0 w-full overflow-hidden bg-[#f8f8fb]">
      {/* Main chat */}
      <section className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 animate-pulse rounded-full bg-gray-200" />

            <div className="space-y-2">
              <div className="h-3.5 w-32 animate-pulse rounded bg-gray-200" />
              <div className="h-2.5 w-20 animate-pulse rounded bg-gray-100" />
            </div>
          </div>

          <div className="h-8 w-8 animate-pulse rounded-full bg-gray-100" />
        </div>

        {/* Messages */}
        <main className="min-h-0 flex-1 overflow-hidden">
          <div className="flex h-full flex-col justify-end gap-5 px-4 py-6 sm:px-6">
            {/* Received */}
            <div className="flex items-end gap-2">
              <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />

              <div className="space-y-2">
                <div className="h-2.5 w-16 animate-pulse rounded bg-gray-200" />
                <div className="h-12 w-52 animate-pulse rounded-2xl rounded-bl-md bg-gray-200" />
              </div>
            </div>

            {/* Sent */}
            <div className="flex justify-end">
              <div className="h-11 w-48 animate-pulse rounded-2xl rounded-br-md bg-gray-200" />
            </div>

            {/* Received */}
            <div className="flex items-end gap-2">
              <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />

              <div className="h-16 w-64 animate-pulse rounded-2xl rounded-bl-md bg-gray-200" />
            </div>

            {/* Sent */}
            <div className="flex justify-end">
              <div className="h-12 w-56 animate-pulse rounded-2xl rounded-br-md bg-gray-200" />
            </div>

            {/* Received */}
            <div className="flex items-end gap-2">
              <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />

              <div className="h-10 w-40 animate-pulse rounded-2xl rounded-bl-md bg-gray-200" />
            </div>
          </div>
        </main>

        {/* Input */}
        <div className="shrink-0 border-t border-gray-100 bg-white px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <div className="h-10 flex-1 animate-pulse rounded-xl bg-gray-100" />
            <div className="h-10 w-10 animate-pulse rounded-xl bg-gray-200" />
          </div>
        </div>
      </section>

      {/* Desktop members sidebar */}
      <aside className="hidden w-64 shrink-0 border-l border-gray-100 bg-white p-5 lg:block">
        <div className="mb-6 h-4 w-28 animate-pulse rounded bg-gray-200" />

        <div className="space-y-5">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <div className="h-9 w-9 animate-pulse rounded-full bg-gray-200" />

              <div className="space-y-2">
                <div className="h-2.5 w-24 animate-pulse rounded bg-gray-200" />
                <div className="h-2 w-14 animate-pulse rounded bg-gray-100" />
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default GroupChatSkeleton;
