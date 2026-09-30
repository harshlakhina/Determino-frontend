function ChatSidebarSkeleton() {
  return (
    <aside className="hidden min-h-0 shrink-0 flex-col border-r border-border-light bg-background-primary md:flex md:w-72 lg:w-[300px]">
      {/* Header */}
      <div className="shrink-0 px-4 pt-4">
        <div className="h-7 w-24 animate-pulse rounded-md bg-gray-200" />

        <div className="mt-3 h-9 w-full animate-pulse rounded-xl bg-gray-100" />

        <div className="mt-3 flex gap-4 border-b border-border-light pb-1.5">
          <div className="h-4 w-8 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-12 animate-pulse rounded bg-gray-200" />
        </div>
      </div>

      {/* Conversations */}
      <div className="min-h-0 flex-1 overflow-hidden">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="flex items-center gap-2.5 px-4 py-3">
            {/* Avatar */}
            <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-gray-200" />

            {/* Content */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                <div className="h-3 w-12 animate-pulse rounded bg-gray-100" />
              </div>

              <div className="mt-2 h-3 w-36 animate-pulse rounded bg-gray-100" />
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default ChatSidebarSkeleton
