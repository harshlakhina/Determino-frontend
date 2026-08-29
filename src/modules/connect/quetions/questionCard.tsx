import { Icon } from "@iconify/react";
import type { QuestionCardProps } from "../types";

function QuestionCard({ question }: QuestionCardProps) {
  return (
    <article className="w-full min-w-0 rounded-2xl border border-border-default bg-white p-4 shadow-sm sm:p-5">
      {/* User */}
      <div className="flex min-w-0 items-center gap-3">
        {/* Avatar */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7c6df2] to-[#5c4de4]">
          <span className="text-xs font-semibold text-white">
            {question.author.name
              .split(" ")
              .map((name) => name[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
        </div>

        {/* User info */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold leading-5 text-[#111827]">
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
      <div className="mt-4">
        <h2 className="text-base font-semibold leading-6 text-[#111827] sm:text-[17px]">
          {question.title}
        </h2>

        <p className="mt-1 text-sm leading-5 text-[#64748b]">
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
          <button
            type="button"
            className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
              question.isUpvoted
                ? "text-[#4f46e5]"
                : "text-[#64748b] hover:text-[#4f46e5]"
            }`}
          >
            <Icon icon="mdi:arrow-up" className="text-[18px]" />
            <span>{question.upvoteCount} Upvotes</span>
          </button>

          <button
            type="button"
            className={`flex items-center gap-1.5 text-xs font-medium ${
              question.hasAcceptedAnswer ? "text-[#16a34a]" : "text-[#64748b]"
            }`}
          >
            <Icon icon="mdi:check" className="text-[17px]" />
            <span>{question.answerCount} Answers</span>
          </button>
        </div>

        {/* Answer */}
        <button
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
          <span>Answer</span>
        </button>
      </div>
    </article>
  );
}

export default QuestionCard;
