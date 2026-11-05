import { Icon } from "@iconify/react";
import { FormProvider, useForm } from "react-hook-form";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import LoadingButton from "@/common/components/loadingButton";
import { ICONS } from "@/common/constants/icons";
import RHFTextField from "@/common/form/rhfTextField";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { store } from "@/store/store";

import {
  createQuestionAnswerRequest,
  dislikeQuestionRequest,
  getQuestionAnswersRequest,
  getQuestionDetailRequest,
  loadMoreQuestionAnswersRequest,
  upvoteQuestionRequest,
} from "../slice";
import { getRelativeTime } from "../utils";
import type { QuestionAnswerFormValues } from "../types";
import QuestionAnswerCard from "./questionAnswerCard";
import PendingQuestionAnswerCard from "./pendingQuestionAnswerCard";

function QuestionDetailPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { questionId } = useParams();

  const loggedInUser = useAppSelector((state) => state.auth.user);

  const question = useAppSelector(
    (state) => state.connect.getQuestionDetailData,
  );

  const getQuestionDetailLoading = useAppSelector(
    (state) => state.connect.getQuestionDetailLoading,
  );

  const createQuestionAnswerLoading = useAppSelector(
    (state) => state.connect.createQuestionAnswerLoading,
  );

  const questionAnswers = useAppSelector(
    (state) => state.connect.getQuestionAnswersData,
  );

  const getQuestionAnswersLoading = useAppSelector(
    (state) => state.connect.getQuestionAnswersLoading,
  );

  const questionAnswersPagination = useAppSelector(
    (state) => state.connect.questionAnswersPagination,
  );

  const questionVoteLoading = useAppSelector(
    (state) => state.connect.questionVoteLoading[questionId ?? ""] ?? false,
  );

  const methods = useForm<QuestionAnswerFormValues>({
    defaultValues: {
      answer: "",
    },
  });

  const { handleSubmit, watch, setValue } = methods;

  const answer = watch("answer");

  const strings = STRINGS.connect.questionDetail;

  // Get question detail + answers
  useEffect(() => {
    if (!questionId) return;

    dispatch(getQuestionDetailRequest(questionId));
    dispatch(getQuestionAnswersRequest(questionId));
  }, [dispatch, questionId]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const state = store.getState().connect;

      const { scrollY, innerHeight } = window;
      const { documentElement } = document;

      const threshold = 250;

      const reachedBottom =
        scrollY + innerHeight >= documentElement.scrollHeight - threshold;

      if (!reachedBottom) return;

      const { page, limit, hasMore, loading, loadMoreLoading } =
        state.questionAnswersPagination;

      if (loading || loadMoreLoading || !hasMore || !questionId) return;

      dispatch(
        loadMoreQuestionAnswersRequest({
          questionId,
          page: page + 1,
          limit,
        }),
      );
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [dispatch, questionId]);

  const handlePostAnswer = (data: QuestionAnswerFormValues) => {
    if (!questionId || !data.answer.trim()) return;

    setValue("answer", "");

    dispatch(
      createQuestionAnswerRequest({
        questionId,
        content: data.answer.trim(),
      }),
    );
  };

  const handleUpvote = () => {
    if (!question || questionVoteLoading) return;

    if (question.isUpvoted) {
      dispatch(dislikeQuestionRequest(question.id));
      return;
    }

    dispatch(upvoteQuestionRequest(question.id));
  };

  // Question detail loading
  if (getQuestionDetailLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-primary px-4">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600" />

          <p className="mt-3 text-sm text-text-secondary">
            Loading question...
          </p>
        </div>
      </div>
    );
  }

  // Question not found
  if (!question) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-primary px-4">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-text-primary">
            {strings.notFound.title}
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            {strings.notFound.description}
          </p>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mt-4 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
          >
            {STRINGS.common.goBack}
          </button>
        </div>
      </div>
    );
  }

  const authorName = question.author?.name || "Unknown User";

  const initials =
    authorName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((name) => name[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <div className="min-h-screen overflow-y-auto bg-background-primary">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border-light bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center px-3 sm:px-5 lg:px-6">
          <button
            type="button"
            onClick={() => navigate("/connect?tab=Questions")}
            className="group inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-text-primary transition-colors hover:bg-primary-50 hover:text-primary-600 sm:gap-2 sm:px-2.5"
          >
            <Icon
              icon={ICONS.leftArrow}
              className="h-[17px] w-[17px] shrink-0 transition-transform group-hover:-translate-x-0.5 sm:h-[18px] sm:w-[18px]"
            />

            <span className="text-[13px] font-semibold sm:text-sm">
              {strings.backToQuestions}
            </span>
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="w-full px-3 py-4 sm:px-5 sm:py-6 lg:px-6 lg:py-8">
        <div className="mx-auto w-full max-w-[850px]">
          <div className="space-y-3 sm:space-y-4">
            {/* Question Card */}
            <article className="overflow-hidden rounded-xl border border-border-default bg-white shadow-sm">
              <div className="p-4 sm:p-5 lg:p-6">
                {/* User */}
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary-400 to-primary-600 sm:h-10 sm:w-10">
                    {question.author.avatar ? (
                      <img
                        src={question.author.avatar}
                        alt={question.author.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-[10px] font-bold text-white sm:text-[11px]">
                        {initials}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <h3 className="truncate text-[13px] font-semibold leading-4 text-text-primary sm:text-sm">
                        {authorName}
                      </h3>

                      <span className="shrink-0 text-[10px] text-text-tertiary sm:text-[11px]">
                        · {getRelativeTime(question.createdAt)}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {question.type && (
                        <span className="rounded-full bg-primary-50 px-1.5 py-0.5 text-[9px] font-semibold text-primary-700 sm:text-[10px]">
                          {question.type}
                        </span>
                      )}

                      {question.author?.exam && (
                        <span className="text-[10px] text-text-tertiary sm:text-[11px]">
                          {question.author.exam}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Question */}
                <div className="mt-4 min-w-0 sm:mt-5">
                  <h1 className="break-words [overflow-wrap:anywhere] text-[18px] font-bold leading-[1.35] tracking-[-0.01em] text-text-primary sm:text-[20px] sm:leading-7 lg:text-[22px]">
                    {question.title}
                  </h1>

                  {question.content && (
                    <p className="mt-2 max-w-[720px] break-words [overflow-wrap:anywhere] whitespace-pre-wrap text-[13px] leading-5 text-text-secondary sm:text-sm sm:leading-6">
                      {question.content}
                    </p>
                  )}
                </div>

                {/* Divider */}
                <div className="my-4 h-px bg-border-light sm:my-5" />

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {/* Upvote */}
                  <button
                    disabled={questionVoteLoading}
                    onClick={handleUpvote}
                    type="button"
                    className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium transition-all active:scale-[0.98] sm:h-9 sm:px-3 sm:text-xs ${
                      question.isUpvoted
                        ? "border-primary-200 bg-primary-50 text-primary-700"
                        : "border-border-default text-text-secondary hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                    }`}
                  >
                    <Icon
                      icon="mdi:arrow-up"
                      className={questionVoteLoading ? "animate-pulse" : ""}
                    />

                    <span>
                      {question.isUpvoted
                        ? strings.question.upvoted
                        : strings.question.upvote}
                    </span>

                    <span
                      className={
                        question.isUpvoted
                          ? "font-bold text-primary-700"
                          : "font-bold text-text-primary"
                      }
                    >
                      {question.upvoteCount ?? 0}
                    </span>
                  </button>

                  {/* Answers Count */}
                  <div className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-medium text-text-secondary sm:h-9 sm:px-3 sm:text-xs">
                    <Icon icon="mdi:check" className="text-[17px]" />

                    <span>{question.answerCount ?? 0}</span>

                    <span>
                      {question.answerCount === 1
                        ? strings.question.answer
                        : strings.question.answers}
                    </span>
                  </div>

                  {/* Share */}
                  <button
                    type="button"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-medium text-text-secondary transition-all hover:bg-primary-50 hover:text-primary-600 active:scale-[0.98] sm:h-9 sm:px-3 sm:text-xs"
                  >
                    <Icon icon={ICONS.share} className="h-3.5 w-3.5" />

                    <span>{strings.question.share}</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Answer Form */}
            <FormProvider {...methods}>
              <form
                onSubmit={handleSubmit(handlePostAnswer)}
                className="overflow-hidden rounded-xl border border-border-default bg-white shadow-sm"
              >
                <div className="p-4 sm:p-5 lg:p-6">
                  <div className="mb-3 sm:mb-4">
                    <h2 className="text-[16px] font-semibold text-text-primary sm:text-[17px]">
                      {strings.answer.title}
                    </h2>

                    <p className="mt-1 text-[11px] leading-4 text-text-tertiary sm:text-xs">
                      {strings.answer.description}
                    </p>
                  </div>

                  <RHFTextField
                    name="answer"
                    multiline
                    placeholder={strings.answer.placeholder}
                    className="min-h-[120px] w-full resize-none rounded-lg border-border-default px-3 py-2.5 text-sm leading-5 text-text-primary placeholder:text-text-tertiary focus:border-primary-500 focus:ring-1 focus:ring-primary-100 sm:min-h-[140px] sm:px-3.5 sm:py-3"
                  />

                  <div className="mt-3 flex w-full justify-end sm:mt-4">
                    <LoadingButton
                      type="submit"
                      loading={createQuestionAnswerLoading}
                      loadingText={strings.answer.loading}
                      disabled={createQuestionAnswerLoading || !answer?.trim()}
                      fullWidth={false}
                      className="!h-10 !min-h-0 !w-full !rounded-lg !bg-primary-600 !px-5 !text-sm hover:!bg-primary-700 disabled:!cursor-not-allowed disabled:!opacity-50 sm:!h-10 sm:!w-auto sm:!px-6"
                    >
                      {strings.answer.submit}
                    </LoadingButton>
                  </div>
                </div>
              </form>
            </FormProvider>

            {/* Answers */}
            <section className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-text-primary sm:text-lg">
                  {strings.question.answers}
                </h2>

                <span className="text-xs font-medium text-text-tertiary">
                  {question.answerCount ?? 0}
                </span>
              </div>

              {getQuestionAnswersLoading ? (
                <div className="rounded-xl border border-border-default bg-white p-6 text-center">
                  <p className="text-sm text-text-secondary">
                    Loading answers...
                  </p>
                </div>
              ) : questionAnswers.length > 0 ? (
                <>
                  {questionAnswers.map((answer) =>
                    answer.isPending ? (
                      <PendingQuestionAnswerCard
                        key={answer.id}
                        content={answer.content}
                      />
                    ) : (
                      <QuestionAnswerCard
                        key={answer.id}
                        answer={answer}
                        canAccept={
                          question.author?.id === loggedInUser?.user.id
                        }
                      />
                    ),
                  )}

                  {questionAnswersPagination.loadMoreLoading && (
                    <div className="flex justify-center py-4">
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600" />
                    </div>
                  )}
                </>
              ) : (
                <div className="rounded-xl border border-border-default bg-white p-6 text-center">
                  <p className="text-sm text-text-secondary">No answers yet.</p>

                  <p className="mt-1 text-xs text-text-tertiary">
                    Be the first to answer this question.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

export default QuestionDetailPage;
