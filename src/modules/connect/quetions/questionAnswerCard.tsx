import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import type { QuestionAnswer } from "../types";
import { getRelativeTime } from "../utils";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import {
  acceptAnswerRequest,
  answerVoteRequest,
  deleteAnswerVoteRequest,
  optimisticAcceptAnswer,
} from "../slice";

interface QuestionAnswerCardProps {
  answer: QuestionAnswer;
  canAccept: boolean;
}

function QuestionAnswerCard({ answer, canAccept }: QuestionAnswerCardProps) {
  const dispatch = useAppDispatch();
  const authorName = answer.author?.name || "Unknown User";

  const answerVoteLoading = useAppSelector(
    (state) => state.connect.answerVoteLoading[answer.id],
  );

  const acceptAnswerLoading = useAppSelector(
    (state) => state.connect.acceptAnswerLoading,
  );

  const initials =
    authorName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((name) => name[0])
      .join("")
      .toUpperCase() || "U";

  const handleVote = () => {
    if (answer.isVoted) {
      dispatch(deleteAnswerVoteRequest(answer.id));
    } else {
      dispatch(answerVoteRequest(answer.id));
    }
  };

  const handleAccept = () => {
    dispatch(optimisticAcceptAnswer(answer.id));
    dispatch(acceptAnswerRequest(answer.id));
  };

  return (
    <article
      className={`rounded-xl border bg-white p-3 shadow-sm transition-colors sm:p-4 ${
        answer.isAccepted
          ? "border-success-500 bg-success-50/30"
          : "border-border-default"
      }`}
    >
      <div className="flex gap-3">
        {/* Vote */}
        <div className="flex shrink-0 flex-col items-center">
          <button
            type="button"
            aria-label="Upvote"
            onClick={handleVote}
            disabled={answerVoteLoading}
            className={`
              flex h-9 w-9 items-center justify-center
              rounded-lg border transition-all
              active:scale-95 
              ${
                answer.isVoted
                  ? "border-primary-600 bg-primary-600 text-white hover:bg-primary-700"
                  : "border-border-default bg-gray-50 text-gray-500 hover:border-primary-400 hover:bg-primary-50 hover:text-primary-600"
              }
            `}
          >
            <Icon icon={ICONS.arrowUp} className="h-4 w-4" />
          </button>

          <span className="mt-1.5 text-sm font-bold text-text-primary">
            {answer.voteCount ?? 0}
          </span>
        </div>

        {/* Answer Content */}
        <div className="min-w-0 flex-1">
          {/* Author + Accept */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              {/* Avatar */}
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600">
                <span className="text-[10px] font-bold text-white">
                  {initials}
                </span>
              </div>

              {/* User */}
              <div className="min-w-0">
                <h3 className="truncate text-xs font-semibold text-text-primary sm:text-sm">
                  {authorName}
                </h3>

                <p className="text-[11px] text-text-tertiary">
                  {getRelativeTime(answer.createdAt)}
                </p>
              </div>
            </div>

            {/* Accepted / Accept */}
            {answer.isAccepted ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                <Icon icon={ICONS.check} className="h-3 w-3" />
                Accepted
              </span>
            ) : canAccept ? (
              <button
                type="button"
                onClick={handleAccept}
                disabled={acceptAnswerLoading}
                className="inline-flex shrink-0 items-center rounded-md border border-border-default px-2.5 py-1 text-[11px] font-medium text-text-secondary transition-colors hover:border-primary-500 hover:bg-primary-50 hover:text-primary-600"
              >
                Mark as accepted
              </button>
            ) : null}
          </div>

          {/* Content */}
          <p className="mt-3 whitespace-pre-wrap text-sm leading-5 text-text-secondary">
            {answer.content}
          </p>
        </div>
      </div>
    </article>
  );
}

export default QuestionAnswerCard;
