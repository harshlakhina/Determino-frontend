import { STRINGS } from "@/common/constants/string";
import ProtectedHeader from "@/common/components/protectedHeader";

import type { ConnectLayoutProps } from "../types";
import ConnectTabs from "./connectTabs";
import { StudyGroups, ActiveStudyRooms, TrendingTopics } from "./sidebar";

function ConnectLayout({
  activeMainTab,
  setActiveMainTab,
}: ConnectLayoutProps) {
  const isFullWidthTab =
    activeMainTab === STRINGS.connect.tabs.questions ||
    activeMainTab === STRINGS.connect.tabs.groups ||
    activeMainTab === STRINGS.connect.tabs.challenges;

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden">
      {/* Common Protected Header */}
      <ProtectedHeader />

      {/* Main Content */}
      <main className="min-h-0 flex-1 overflow-hidden px-4">
        <div
          className={`grid h-full min-h-0 w-full gap-6 ${
            isFullWidthTab
              ? "grid-cols-1"
              : "grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px]"
          }`}
        >
          {/* Main Content */}
          <section
            id="connect-feed-scroll"
            className="min-h-0 min-w-0 overflow-y-auto overscroll-contain pb-28 pt-16 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ConnectTabs
              activeMainTab={activeMainTab}
              setActiveMainTab={setActiveMainTab}
            />
          </section>

          {/* Sidebar - Posts Only */}
          {!isFullWidthTab && (
            <aside className="hidden min-h-0 min-w-0 lg:block">
              <div className="h-full min-h-0 space-y-4 overflow-y-auto overscroll-contain pb-28 pt-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <StudyGroups />
                <ActiveStudyRooms />
                <TrendingTopics />
              </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}

export default ConnectLayout;
