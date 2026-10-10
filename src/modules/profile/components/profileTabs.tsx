import type { ProfileTab } from "../types";

type ProfileTabsProps = {
  tabs: readonly ProfileTab[];
  activeTab: ProfileTab;
  onChange: (tab: ProfileTab) => void;
};

function ProfileTabs({ tabs, activeTab, onChange }: ProfileTabsProps) {
  return (
    <div className="flex overflow-x-auto border-b border-border-light scrollbar-hide">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;

        return (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={`relative shrink-0 px-4 py-3 text-sm font-medium transition ${
              isActive
                ? "text-primary-600"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {tab}

            {isActive && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary-600" />
            )}
          </button>
        );
      })}
    </div>
  );
}

export default ProfileTabs;
