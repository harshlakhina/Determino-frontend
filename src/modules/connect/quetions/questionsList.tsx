import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import QuestionCard from "./questionCard";
import CreateQuestionDialog from "./createQuestionDialog";
import PendingQuestion from "./pendingQuestion";
import EmptyQuestionState from "./emptyQuestionState";
import QuestionListSkeleton from "../skeleton/questionListSkeleton";
import type { QuestionsListProps } from "../types";
import { useEffect } from "react";
import { getAllQuestionsRequest } from "../slice";

const QuestionsList = ({
  isCreateQuestionOpen,
  onCloseCreateQuestion,
}: QuestionsListProps) => {
  const dispatch = useAppDispatch();
  const { getAllQuestionsData, getAllQuestionsLoading } = useAppSelector(
    (state) => state.connect,
  );

  useEffect(() => {
    dispatch(getAllQuestionsRequest());
  }, []);

  return (
    <>
      <div className="w-full min-w-0 space-y-4">
        {getAllQuestionsLoading ? (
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
      </div>

      <CreateQuestionDialog
        open={isCreateQuestionOpen}
        onClose={onCloseCreateQuestion}
      />
    </>
  );
};

export default QuestionsList;
