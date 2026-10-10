import { useEffect } from "react";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import CaughtUp from "@/common/components/caughtUp";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { store } from "@/store/store";
import {
  getSavedQuestionsRequest,
  loadMoreSavedQuestionsRequest,
} from "../slice";
import QuestionCard from "../questions/questionCard";
import EmptyQuestionState from "../questions/emptyQuestionState";
import QuestionListSkeleton from "../questions/questionListSkeleton";

const ProfileSavedQuestion = () => {
  const dispatch = useAppDispatch();
  const { savedQuestions, savedQuestionsPagination } = useAppSelector(
    (state) => state.profile,
  );

  const { loading, loadMoreLoading, hasMore } = savedQuestionsPagination;

  useEffect(() => {
    dispatch(getSavedQuestionsRequest());
  }, [dispatch]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const state = store.getState().profile;
      const { page, limit, hasMore, loading, loadMoreLoading } =
        state.savedQuestionsPagination;

      if (loading || loadMoreLoading || !hasMore) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const clientHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      const threshold = 250;
      const reachedBottom =
        scrollTop + clientHeight >= scrollHeight - threshold;

      if (!reachedBottom) return;

      dispatch(
        loadMoreSavedQuestionsRequest({
          page: page + 1,
          limit,
        }),
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [dispatch]);

  return (
    <div className="w-full min-w-0 space-y-4">
      {loading && savedQuestions.length === 0 ? (
        <QuestionListSkeleton />
      ) : savedQuestions.length === 0 ? (
        <EmptyQuestionState
          title="No saved questions yet"
          description="You haven't saved any questions yet. Bookmark important questions to find them here."
        />
      ) : (
        savedQuestions.map((question) => (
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

      {!hasMore && savedQuestions.length > 0 && (
        <CaughtUp
          title="You're all caught up"
          description="You've reached the end of your saved questions."
        />
      )}
    </div>
  );
};

export default ProfileSavedQuestion;
