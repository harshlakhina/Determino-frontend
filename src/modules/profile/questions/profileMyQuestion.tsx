import { useEffect } from "react";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import CaughtUp from "@/common/components/caughtUp";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { store } from "@/store/store";
import { getAllQuestionsRequest, loadMoreQuestionsRequest } from "../slice";

import QuestionCard from "./questionCard";
import EmptyQuestionState from "./emptyQuestionState";
import QuestionListSkeleton from "./questionListSkeleton";

const ProfileMyQuestion = () => {
  const dispatch = useAppDispatch();
  const { getAllQuestionsData, questionsPagination } = useAppSelector(
    (state) => state.profile,
  );

  const { loading, loadMoreLoading, hasMore } = questionsPagination;

  useEffect(() => {
    dispatch(getAllQuestionsRequest());
  }, [dispatch]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const state = store.getState().profile;
      const { page, limit, hasMore, loading, loadMoreLoading } =
        state.questionsPagination;

      if (loading || loadMoreLoading || !hasMore) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const clientHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      const threshold = 250;
      const reachedBottom =
        scrollTop + clientHeight >= scrollHeight - threshold;

      if (!reachedBottom) return;

      dispatch(
        loadMoreQuestionsRequest({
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
      {loading && getAllQuestionsData.length === 0 ? (
        <QuestionListSkeleton />
      ) : getAllQuestionsData.length === 0 ? (
        <EmptyQuestionState />
      ) : (
        getAllQuestionsData.map((question) => (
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

      {!hasMore && getAllQuestionsData.length > 0 && (
        <CaughtUp
          title="You're all caught up"
          description="You've reached the end of your questions."
        />
      )}
    </div>
  );
};

export default ProfileMyQuestion;
