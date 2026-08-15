import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";
import type { QuestionCardProps } from "../../types";

const QuestionCard = ({ question }: QuestionCardProps) => {
  const { questionList } = STRINGS.connect;

  return (
    <div className="rounded-xl border border-border-default bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50">
            <Icon icon={ICONS.user} className="text-xl text-primary-600" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-text-primary">
                {question.name}
              </span>

              <span className="text-xs text-text-secondary">
                {question.category}
              </span>

              <span className="text-xs text-text-tertiary">•</span>

              <span className="text-xs text-text-secondary">{question.subject}</span>

              <span className="text-xs text-text-tertiary">•</span>

              <span className="text-xs text-text-secondary">{question.time}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-md bg-primary-50 px-2 py-1 text-[10px] font-semibold text-primary-600 sm:block">
            {question.type}
          </span>

          <button
            type="button"
            aria-label={questionList.moreOptions}
            className="text-text-secondary transition hover:text-text-primary"
          >
            <Icon icon={ICONS.menuDots} className="text-lg" />
          </button>
        </div>
      </div>

      <div className="mt-4 sm:ml-[52px]">
        <h3 className="text-sm font-semibold text-text-primary">
          {question.title}
        </h3>

        <p className="mt-1 text-xs leading-5 text-text-secondary">
          {question.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {question.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-primary-50 px-2 py-1 text-[10px] font-medium text-primary-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            <button
              type="button"
              className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary-600"
            >
              <Icon icon={ICONS.like} className="text-base" />
              {questionList.helpful}
            </button>

            <button
              type="button"
              className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary-600"
            >
              <Icon icon={ICONS.discuss} className="text-base" />
              {questionList.discuss}
            </button>

            <button
              type="button"
              className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary-600"
            >
              <Icon icon={ICONS.bookmark} className="text-base" />
              {questionList.save}
            </button>

            <button
              type="button"
              className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary-600"
            >
              <Icon icon={ICONS.share} className="text-base" />
              {questionList.share}
            </button>
          </div>

          <div className="text-[10px] text-text-secondary">
            {question.helpful} · {question.replies}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
