import { useAppSelector } from "@/common/hooks/reduxHooks";

import type { PostPollProps } from "../types";
import { getPollPercentage, getTotalVotes } from "../utils";

const PostPoll = ({ poll, onVote }: PostPollProps) => {
  const { postPollVoteLoading } = useAppSelector((state) => state.connect);

  const totalVotes = getTotalVotes(poll.options);
  const isVoting = postPollVoteLoading;
  const hasSelectedOption = poll.options.some((option) => option.isSelected);

  return (
    <div className="px-4 pt-1 pb-3 sm:px-5">
      <div className="space-y-2">
        {poll.options.map((option) => {
          const percentage = getPollPercentage(option.voteCount, totalVotes);

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onVote(option.id)}
              disabled={isVoting || hasSelectedOption}
              className={`group relative flex w-full items-center overflow-hidden rounded-xl border text-left transition-all duration-200 ${
                option.isSelected
                  ? "border-primary-300 bg-primary-50/70 shadow-xs"
                  : hasSelectedOption
                  ? "border-border-default/80 bg-neutral-50/40"
                  : "border-border-default/80 bg-white hover:border-primary-200 hover:bg-primary-50/20 active:scale-[0.99]"
              }`}
            >
              {/* Animated Progress Fill (when voted) */}
              {hasSelectedOption && (
                <div
                  className={`absolute inset-y-0 left-0 transition-all duration-700 ease-out ${
                    option.isSelected
                      ? "bg-gradient-to-r from-primary-100/90 to-primary-200/70"
                      : "bg-neutral-100/90"
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              )}

              <div className="relative z-10 flex min-h-[46px] w-full items-center justify-between gap-3 px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  {/* Radio / Selection circle */}
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      option.isSelected
                        ? "border-primary-600 bg-primary-600 text-white"
                        : "border-neutral-300 bg-white group-hover:border-primary-400"
                    }`}
                  >
                    {option.isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                  </span>

                  <span
                    className={`truncate text-[13.5px] sm:text-[14px] leading-5 ${
                      option.isSelected
                        ? "font-semibold text-primary-900"
                        : "font-medium text-text-primary"
                    }`}
                  >
                    {option.text}
                  </span>
                </div>

                {/* Percentage / Vote Count */}
                {hasSelectedOption && (
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        option.isSelected
                          ? "text-primary-700"
                          : "text-text-secondary"
                      }`}
                    >
                      {percentage}%
                    </span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Poll Footer Info */}
      <div className="mt-2 flex items-center justify-between text-[11.5px] text-text-tertiary">
        <span>
          {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
        </span>
        {hasSelectedOption ? (
          <span className="text-primary-600 font-medium">Vote recorded</span>
        ) : (
          <span>Select an option to vote</span>
        )}
      </div>
    </div>
  );
};

export default PostPoll;
