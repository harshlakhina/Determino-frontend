import type { GroupsTabsProps, GroupTab } from "../types";

const TABS: { id: GroupTab; label: string }[] = [
  {
    id: "my-groups",
    label: "My Groups",
  },
  {
    id: "discover",
    label: "Discover",
  },
  {
    id: "trending",
    label: "Trending",
  },
];

function GroupsTabs({ activeTab, onTabChange }: GroupsTabsProps) {
  return (
    <div className="flex items-center gap-3" role="tablist" aria-label="Groups">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.id)}
            className={[
              "h-8 rounded-full px-4",
              "text-[13px] font-medium",
              "leading-none",
              "transition-colors duration-150",
              "focus:outline-none",
              isActive
                ? "bg-primary-600 text-white"
                : "border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50",
            ].join(" ")}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default GroupsTabs;
