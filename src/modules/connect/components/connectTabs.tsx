import { useState } from "react";
import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";
import { filterTabsData, mainTabsData } from "../utils";
import { PostList } from "../posts";

function ConnectTabs() {
  const [activeMainTab, setActiveMainTab] = useState<string>(
    mainTabsData[0]?.label || STRINGS.connect.tabs.posts,
  );
  const [activeFilterTab, setActiveFilterTab] = useState<string>(
    filterTabsData[0]?.label || STRINGS.connect.filters.forYou,
  );

  const renderActiveTabContent = () => {
    switch (activeMainTab) {
      case STRINGS.connect.tabs.posts:
        return <PostList />;

      default:
        return (
          <div className="flex flex-col items-center justify-center rounded-xl border border-border-default bg-white p-12 text-center">
            <p className="text-base font-semibold text-text-primary">
              {activeMainTab}
            </p>
          </div>
        );
    }
  };

  return (
    <section className="w-full">
      {/* Title */}
      <div>
        <h1 className="text-[32px] font-bold leading-tight text-text-primary sm:text-[30px]">
          {STRINGS.connect.title}
        </h1>

        <p className="mt-1 text-[14px] font-medium text-text-secondary sm:text-[15px]">
          {STRINGS.connect.description}
        </p>
      </div>

      {/* Main Tabs */}
      <div className="mt-5 flex w-full min-w-0 items-center gap-7 overflow-x-auto overflow-y-hidden border-b border-border-default [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {mainTabsData.map((tab) => {
          const isActive = activeMainTab === tab.label;

          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveMainTab(tab.label)}
              className={`relative flex shrink-0 items-center gap-3 px-3 pb-4 text-[14px] font-semibold transition-colors ${
                isActive
                  ? "text-primary-600"
                  : "text-text-primary hover:text-primary-600"
              }`}
            >
              <Icon icon={tab.icon} className="text-[20px]" />

              <span>{tab.label}</span>

              {isActive && (
                <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-primary-600" />
              )}
            </button>
          );
        })}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto py-4">
        {filterTabsData.map((tab) => {
          const isActive = activeFilterTab === tab.label;

          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveFilterTab(tab.label)}
              className={`shrink-0 rounded-full px-5 py-2 text-[13px] font-semibold transition-colors ${
                isActive
                  ? "bg-primary-600 text-white"
                  : "border border-border-default bg-white text-text-secondary hover:border-primary-600 hover:text-primary-600"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-2">{renderActiveTabContent()}</div>
    </section>
  );
}

export default ConnectTabs;
