import { Icon } from "@iconify/react";

import type { QuestionCardProps } from "../types";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { upvoteQuestionRequest, dislikeQuestionRequest } from "../slice";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/common/constants/routes";

function QuestionCard({ question }: QuestionCardProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const questionVoteLoading = useAppSelector(
    (state) => state.connect.questionVoteLoading[question.id] ?? false,
  );

  const handleUpvote = () => {
    if (questionVoteLoading) return;

    if (question.isUpvoted) {
      dispatch(dislikeQuestionRequest(question.id));
      return;
    }

    dispatch(upvoteQuestionRequest(question.id));
  };

  return (
    <article
      className="w-full min-w-0 overflow-hidden rounded-2xl border border-border-default bg-white p-4 shadow-sm transition-all duration-200 hover:cursor-pointer hover:border-primary-400 sm:p-5"
      onClick={() => navigate(ROUTES.connectQuestionDetail(question.id))}
    >
      {/* User */}
      <div className="flex min-w-0 items-center gap-3">
        {/* Avatar */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#7c6df2] to-[#5c4de4]">
          {question.author.avatar ? (
            <img
              src={question.author.avatar}
              alt={question.author.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-xs font-semibold text-white">
              {question.author.name
                .split(" ")
                .map((name) => name[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </span>
          )}
        </div>

        {/* User info */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="break-words text-sm font-semibold leading-5 text-[#111827]">
              {question.author.name}
            </h3>

            <span className="text-xs text-[#9ca3af]">
              {new Date(question.createdAt).toLocaleDateString()}
            </span>
          </div>

          <span className="mt-0.5 inline-flex rounded-full bg-[#f0edff] px-2 py-0.5 text-[11px] font-semibold text-[#4f46e5]">
            {question.author.exam}
          </span>
        </div>
      </div>

      {/* Question */}
      <div className="mt-4 min-w-0">
        <h2 className="break-words [overflow-wrap:anywhere] text-base font-semibold leading-6 text-[#111827] sm:text-[17px]">
          {question.title}
        </h2>

        <p className="mt-1 break-words [overflow-wrap:anywhere] text-sm leading-5 text-[#64748b]">
          {question.content}
        </p>
      </div>

      {/* Tags */}
      {question.hashtags && question.hashtags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {question.hashtags.map((hashtag) => (
            <span
              key={hashtag.id}
              className="rounded-full bg-[#f0edff] px-2.5 py-1 text-[11px] font-medium text-[#4f46e5]"
            >
              #{hashtag.name}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 flex flex-col gap-3 border-t border-border-default pt-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Stats */}
        <div className="flex items-center gap-4">
          {/* Upvote */}
          <button
            type="button"
            disabled={questionVoteLoading}
            onClick={(event) => {
              event.stopPropagation();
              handleUpvote();
            }}
            aria-label={
              question.isUpvoted ? "Remove upvote" : "Upvote question"
            }
            className={`group relative flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium transition-all duration-200 ease-out active:scale-[0.98] sm:flex-none sm:px-5 ${
              question.isUpvoted
                ? "bg-primary-50 text-primary-600"
                : "text-text-secondary hover:text-primary-600"
            } ${questionVoteLoading ? "cursor-wait opacity-70" : ""}`}
          >
            <Icon
              icon="mdi:arrow-up"
              className={`text-[17px] transition-all duration-200 ease-out ${
                question.isUpvoted ? "scale-110" : "group-hover:scale-105"
              } ${
                questionVoteLoading ? "animate-pulse" : ""
              } group-active:scale-125 group-active:-rotate-6`}
            />

            <span>
              {question.upvoteCount === 0
                ? "Upvote"
                : `${question.upvoteCount} ${
                    question.upvoteCount === 1 ? "Upvote" : "Upvotes"
                  }`}
            </span>
          </button>

          {/* Answers */}
          <button
            type="button"
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-[13px] font-medium transition sm:flex-none sm:px-5 ${
              question.hasAcceptedAnswer
                ? "text-[#16a34a]"
                : "text-text-secondary hover:bg-background-secondary hover:text-primary-600"
            }`}
          >
            <Icon icon="mdi:check" className="text-[17px]" />

            <span>
              {question.answerCount === 0
                ? "Answers"
                : `${question.answerCount} ${
                    question.answerCount === 1 ? "Answer" : "Answers"
                  }`}
            </span>
          </button>
        </div>

        {/* Answer */}
        <button
          onClick={() => navigate(ROUTES.connectQuestionDetail(question.id))}
          type="button"
          className="
            flex h-9 w-full shrink-0 items-center justify-center
            gap-1.5 rounded-lg border border-[#4f46e5]
            bg-white px-4 text-xs font-semibold
            text-[#4f46e5] transition-colors
            hover:bg-[#f5f3ff]
            sm:w-auto
          "
        >
          <Icon icon="mdi:pencil-outline" className="text-[15px]" />

          {question.answerCount !== 0 ? (
            <span>Answer</span>
          ) : (
            <span>Be first to answer</span>
          )}
        </button>
      </div>
    </article>
  );
}

export default QuestionCard;
