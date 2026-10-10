import { useState } from "react";
import type { SavedTab } from "../types";
import ProfileSavedPost from "./profileSavedPost";
import ProfileSavedQuestion from "./profileSavedQuestion";

const savedTabs: readonly SavedTab[] = ["Questions", "Posts"];

const ProfileSaved = () => {
  const [activeTab, setActiveTab] = useState<SavedTab>("Questions");

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="flex min-w-0 items-center gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {savedTabs.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 rounded-full px-5 py-2 text-[13px] font-semibold transition-colors ${
                isActive
                  ? "bg-primary-600 text-white"
                  : "border border-border-default bg-white text-text-secondary hover:border-primary-600 hover:text-primary-600"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {activeTab === "Posts" && <ProfileSavedPost />}
      {activeTab === "Questions" && <ProfileSavedQuestion />}
    </div>
  );
};

export default ProfileSaved;
