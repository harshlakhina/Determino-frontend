import { useAppSelector } from "@/common/hooks/reduxHooks";

import QuestionCard from "./questionCard";
import CreateQuestionDialog from "./createQuestionDialog";
import PendingQuestion from "./pendingQuestion";
import EmptyQuestionState from "./emptyQuestionState";
import QuestionListSkeleton from "../skeleton/questionListSkeleton";
import type { QuestionsListProps } from "../types";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import CaughtUp from "@/common/components/caughtUp";

const QuestionsList = ({
  isCreateQuestionOpen,
  onCloseCreateQuestion,
}: QuestionsListProps) => {
  const { getAllQuestionsData, questionsPagination } = useAppSelector(
    (state) => state.connect,
  );
  const { loading, loadMoreLoading, hasMore } = questionsPagination;

  return (
    <>
      <div className="w-full min-w-0 space-y-4">
        {loading ? (
          <QuestionListSkeleton />
        ) : getAllQuestionsData.length === 0 ? (
          <EmptyQuestionState />
        ) : (
          getAllQuestionsData.map((question) =>
            question.isPending ? (
              <PendingQuestion key={question.id} name={question.author.name} />
            ) : (
              <QuestionCard key={question.id} question={question} />
            ),
          )
        )}

        {loadMoreLoading && (
          <div className="flex w-full items-center justify-center">
            <Icon
              icon={ICONS.loading}
              className="h-6 w-6 animate-spin text-text-primary"
            />
          </div>
        )}
        {!hasMore && getAllQuestionsData.length > 0 && (
          <CaughtUp
            title="You're all caught up"
            description="You've reached the end of the Questions."
          />
        )}
      </div>

      <CreateQuestionDialog
        open={isCreateQuestionOpen}
        onClose={onCloseCreateQuestion}
      />
    </>
  );
};

export default QuestionsList;
