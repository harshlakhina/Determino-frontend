import { useEffect } from "react";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import CaughtUp from "@/common/components/caughtUp";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { store } from "@/store/store";
import {
  getPublicQuestionsRequest,
  loadMorePublicQuestionsRequest,
} from "../slice";
import QuestionCard from "../questions/questionCard";
import EmptyQuestionState from "../questions/emptyQuestionState";
import QuestionListSkeleton from "../questions/questionListSkeleton";

interface PublicProfileQuestionProps {
  userId: string;
}

const PublicProfileQuestion = ({ userId }: PublicProfileQuestionProps) => {
  const dispatch = useAppDispatch();
  const { publicQuestions, publicQuestionsPagination } = useAppSelector(
    (state) => state.profile,
  );

  const { loading, loadMoreLoading, hasMore } = publicQuestionsPagination;

  useEffect(() => {
    if (userId) {
      dispatch(getPublicQuestionsRequest(userId));
    }
  }, [dispatch, userId]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const state = store.getState().profile;
      const { page, limit, hasMore, loading, loadMoreLoading } =
        state.publicQuestionsPagination;

      if (loading || loadMoreLoading || !hasMore || !userId) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const clientHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      const threshold = 250;
      const reachedBottom =
        scrollTop + clientHeight >= scrollHeight - threshold;

      if (!reachedBottom) return;

      dispatch(
        loadMorePublicQuestionsRequest({
          userId,
          page: page + 1,
          limit,
        }),
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [dispatch, userId]);

  return (
    <div className="w-full min-w-0 space-y-4">
      {loading && publicQuestions.length === 0 ? (
        <QuestionListSkeleton />
      ) : publicQuestions.length === 0 ? (
        <EmptyQuestionState
          title="No questions yet"
          description="This user hasn't asked any questions yet."
        />
      ) : (
        publicQuestions.map((question) => (
          <QuestionCard key={question.id} question={question} />
        ))
      )}

      {loadMoreLoading && (
        <div className="flex w-full items-center justify-center">
          <Icon
            icon={ICONS.loading}
            className="h-6 w-6 animate-spin text-text-primary"
          />
        </div>
      )}

      {!hasMore && publicQuestions.length > 0 && (
        <CaughtUp
          title="You're all caught up"
          description="You've reached the end of the questions."
        />
      )}
    </div>
  );
};

export default PublicProfileQuestion;
