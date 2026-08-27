import ConnectHeader from "./connectHeader";
import ConnectTabs from "./connectTabs";
import { StudyGroups, ActiveStudyRooms, TrendingTopics } from "./sidebar";

function ConnectLayout() {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden">
      {/* Header */}
      <div className="shrink-0 px-4 py-2">
        <ConnectHeader />
      </div>

      {/* Main Grid */}
      <main className="min-h-0 flex-1 px-4">
        <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
          {/* Left Feed */}
          <section
            id="connect-feed-scroll"
            className="min-h-0 min-w-0 overflow-y-auto overscroll-contain pb-28 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ConnectTabs />
          </section>

          {/* Right Sidebar */}
          <aside className="hidden min-h-0 min-w-0 lg:block">
            <div className="h-full min-h-0 space-y-4 overflow-y-auto overscroll-contain pb-28 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <StudyGroups />
              <ActiveStudyRooms />
              <TrendingTopics />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default ConnectLayout;
