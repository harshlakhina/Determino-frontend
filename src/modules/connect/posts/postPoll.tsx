import { useAppSelector } from "@/common/hooks/reduxHooks";

import type { PostPollProps } from "../types";
import { getPollPercentage, getTotalVotes } from "../utils";

const PostPoll = ({ poll, onVote }: PostPollProps) => {
  const { postPollVoteLoading } = useAppSelector((state) => state.connect);

  const totalVotes = getTotalVotes(poll.options);
  const isVoting = postPollVoteLoading;
  const hasSelectedOption = poll.options.some((option) => option.isSelected);

  return (
    <div className="px-4 pb-3 sm:px-5">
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
                  ? "border-primary-200 bg-primary-50/60"
                  : "border-border-default bg-surface-primary hover:border-primary-100 hover:bg-primary-50/30"
              }`}
            >
              <div
                className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                  option.isSelected ? "bg-primary-100/70" : "bg-primary-50/80"
                }`}
                style={{ width: `${percentage}%` }}
              />

              <div className="relative z-10 flex min-h-[46px] w-full items-center justify-between gap-3 px-3.5 py-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                      option.isSelected
                        ? "border-primary-500 bg-primary-500"
                        : "border-text-tertiary"
                    }`}
                  >
                    {option.isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                  </span>

                  <span
                    className={`truncate text-[14px] leading-5 ${
                      option.isSelected
                        ? "font-semibold text-primary-700"
                        : "font-medium text-text-primary"
                    }`}
                  >
                    {option.text}
                  </span>
                </div>

                <span
                  className={`shrink-0 text-xs font-semibold tabular-nums ${
                    option.isSelected
                      ? "text-primary-600"
                      : "text-text-tertiary"
                  }`}
                >
                  {percentage}%
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PostPoll;
