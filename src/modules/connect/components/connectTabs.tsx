import { useCallback, useState } from "react";
import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";
import { filterTabsData, mainTabsData } from "../utils";
import { PostList } from "../posts";
import type { ConnectTabsProps } from "../types";
import { QuestionsList } from "../quetions";
import QuestionsHeader from "../quetions/questionsHeader";
import GroupsList from "../groups/groupsList";
import GroupsHeader from "../groups/groupsHeader";
import ChallengeList from "../challenges/challengeList";

function ConnectTabs({
  activeMainTab,
  setActiveMainTab,
  setGroupActiveTab,
  groupsActiveTab,
}: ConnectTabsProps) {
  const [activeFilterTab, setActiveFilterTab] = useState<string>(
    filterTabsData[0]?.label || STRINGS.connect.filters.forYou,
  );

  const [isCreateQuestionOpen, setIsCreateQuestionOpen] = useState(false);
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);

  const handleCloseCreateQuestion = useCallback(() => {
    setIsCreateQuestionOpen(false);
  }, []);

  const handleCloseCreateGroups = useCallback(() => {
    setIsCreateGroupOpen(false);
  }, []);

  const renderTabContent = () => {
    switch (activeMainTab) {
      case STRINGS.connect.tabs.posts:
        return <PostList />;

      case STRINGS.connect.tabs.questions:
        return (
          <QuestionsList
            isCreateQuestionOpen={isCreateQuestionOpen}
            onCloseCreateQuestion={handleCloseCreateQuestion}
          />
        );

      case STRINGS.connect.tabs.groups:
        return (
          <GroupsList
            isCreateGroupOpen={isCreateGroupOpen}
            onCloseCreateGroups={handleCloseCreateGroups}
            groupsActiveTab={groupsActiveTab}
            setGroupActiveTab={setGroupActiveTab}
          />
        );

      case STRINGS.connect.tabs.challenges:
        return <ChallengeList />;

      default:
        return null;
    }
  };

  return (
    <section className="w-full min-w-0">
      {/* Title */}
      <div className="min-w-0">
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

      {/* Questions Header */}
      {activeMainTab === STRINGS.connect.tabs.questions && (
        <div className="mt-4 min-w-0">
          <QuestionsHeader
            onAskQuestion={() => setIsCreateQuestionOpen(true)}
          />
        </div>
      )}

      {/* Filter Tabs */}
      {activeMainTab === STRINGS.connect.tabs.posts && (
        <div className="flex min-w-0 items-center gap-3 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
      )}

      {activeMainTab === STRINGS.connect.tabs.groups && (
        <div className="mt-4 min-w-0">
          <GroupsHeader
            onCreateGroup={() => setIsCreateGroupOpen(true)}
            groupsActiveTab={groupsActiveTab}
          />
        </div>
      )}

      {/* Tab Content */}
      <div className="mt-2 min-w-0">{renderTabContent()}</div>
    </section>
  );
}

export default ConnectTabs;
