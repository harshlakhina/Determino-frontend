import { STRINGS } from "@/common/constants/string";
import ProtectedHeader from "@/common/components/protectedHeader";

import type { ConnectLayoutProps } from "../types";
import ConnectTabs from "./connectTabs";
import { StudyGroups, TrendingTopics } from "./sidebar";

function ConnectLayout({
  activeMainTab,
  setActiveMainTab,
  setGroupActiveTab,
  groupsActiveTab,
}: ConnectLayoutProps) {
  const isFullWidthTab =
    activeMainTab === STRINGS.connect.tabs.questions ||
    activeMainTab === STRINGS.connect.tabs.groups ||
    activeMainTab === STRINGS.connect.tabs.challenges;

  return (
    <div className="flex min-h-screen w-full flex-col lg:h-screen lg:overflow-hidden">
      {/* Common Protected Header */}
      <ProtectedHeader />

      {/* Main Content */}
      <main className="min-h-0 flex-1 px-4 lg:overflow-hidden">
        <div
          className={`grid w-full gap-6 lg:h-full lg:min-h-0 ${
            isFullWidthTab
              ? "grid-cols-1"
              : "grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px]"
          }`}
        >
          {/* Main Content */}
          <section
            id="connect-feed-scroll"
            className="min-h-0 min-w-0 pt-16 pb-6 pr-0 lg:overflow-y-auto lg:overscroll-contain lg:pb-28 lg:pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ConnectTabs
              activeMainTab={activeMainTab}
              setActiveMainTab={setActiveMainTab}
              setGroupActiveTab={setGroupActiveTab}
              groupsActiveTab={groupsActiveTab}
            />
          </section>

          {/* Sidebar - Posts Only */}
          {!isFullWidthTab && (
            <aside className="hidden min-h-0 min-w-0 lg:block">
              <div className="h-full min-h-0 space-y-4 overflow-y-auto overscroll-contain pb-28 pt-20 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <StudyGroups />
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
