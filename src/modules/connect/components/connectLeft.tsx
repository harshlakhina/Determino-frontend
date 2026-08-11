import { useState } from "react";
import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";

const mainTabs = [
  {
    label: "Posts",
    icon: "solar:document-text-bold",
  },
  {
    label: "Questions",
    icon: "solar:chat-round-linear",
  },
  {
    label: "Groups",
    icon: "solar:users-group-rounded-linear",
  },
  {
    label: "Study Rooms",
    icon: "solar:calendar-linear",
  },
];

const filterTabs = [
  {
    label: "For You",
  },
  {
    label: "Following",
  },
  {
    label: "Trending",
  },
];

function ConnectLeft() {
  const [activeMainTab, setActiveMainTab] = useState("Posts");
  const [activeFilterTab, setActiveFilterTab] = useState("For You");

  return (
    <section className="w-full">
      {/* Title */}
      <div>
        <h1 className="text-[32px] font-bold leading-tight text-[#0F172A] sm:text-[30px]">
          {STRINGS.connect.title}
        </h1>

        <p className="mt-1 text-[14px] font-medium text-[#64748B] sm:text-[15px]">
          {STRINGS.connect.description}
        </p>
      </div>

      <div className="mt-5 flex w-full items-center gap-7 overflow-x-auto border-b border-[#E5E7EB]">
        {mainTabs.map((tab) => {
          const isActive = activeMainTab === tab.label;

          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveMainTab(tab.label)}
              className={`relative flex shrink-0 items-center gap-3 px-3 pb-4 text-[14px] font-semibold transition-colors ${
                isActive
                  ? "text-[#5746DF]"
                  : "text-[#1E293B] hover:text-[#5746DF]"
              }`}
            >
              <Icon icon={tab.icon} className="text-[20px]" />

              <span>{tab.label}</span>

              {isActive && (
                <span className="absolute bottom-[-1px] left-0 h-[3px] w-full rounded-full bg-[#5746DF]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 overflow-x-auto py-4">
        {filterTabs.map((tab) => {
          const isActive = activeFilterTab === tab.label;

          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveFilterTab(tab.label)}
              className={`shrink-0 rounded-full px-5 py-2 text-[13px] font-semibold transition-colors ${
                isActive
                  ? "bg-[#5746DF] text-white"
                  : "border border-[#E2E8F0] bg-white text-[#334155] hover:border-[#5746DF] hover:text-[#5746DF]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default ConnectLeft;
