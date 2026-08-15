import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";
import type { QuestionCardProps } from "../../types";
import { getRelativeTime } from "../../utils";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { helpfulRequest, removeHelpfulRequest } from "../../slice";

const QuestionCard = ({ question }: QuestionCardProps) => {
  const { questionList } = STRINGS.connect;
  const dispatch = useAppDispatch();

  function handleHelpful() {
    if (question.isHelpful) {
      dispatch(removeHelpfulRequest(question.id));
    } else {
      dispatch(helpfulRequest(question.id));
    }
  }

  return (
    <div className="rounded-xl border border-border-default bg-white p-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50">
            <Icon icon={ICONS.user} className="text-xl text-primary-600" />
          </div>

          <div>
            <span className="text-sm font-semibold text-text-primary">
              {question.author.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* <span className="hidden rounded-md bg-primary-50 px-2 py-1 text-[10px] font-semibold text-primary-600 sm:block">
            {question.type}
          </span> */}

          <button
            type="button"
            aria-label={questionList.moreOptions}
            className="text-text-secondary transition hover:text-text-primary"
          >
            <Icon icon={ICONS.menuDots} className="text-lg" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="sm:ml-[52px]">
        <p className="text-sm leading-5 text-text-primary">
          {question.content}
        </p>

        {/* Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            {/* Helpful */}
            <button
              type="button"
              onClick={handleHelpful}
              className={`flex items-center gap-1.5 text-xs transition ${
                question.isHelpful
                  ? "text-primary-600"
                  : "text-text-secondary hover:text-primary-600"
              }`}
            >
              <Icon icon={ICONS.like} className="text-base" />

              <span>
                {question.helpfulCount} {questionList.helpful}
              </span>
            </button>

            {/* Discuss */}
            <button
              type="button"
              className="flex items-center gap-1.5 text-xs text-text-secondary transition hover:text-primary-600"
            >
              <Icon icon={ICONS.discuss} className="text-base" />
              {questionList.discuss}
            </button>

            {/* Save */}
            <button
              type="button"
              className="flex items-center gap-1.5 text-xs text-text-secondary transition hover:text-primary-600"
            >
              <Icon icon={ICONS.bookmark} className="text-base" />
              {questionList.save}
            </button>

            {/* Share */}
            <button
              type="button"
              className="flex items-center gap-1.5 text-xs text-text-secondary transition hover:text-primary-600"
            >
              <Icon icon={ICONS.share} className="text-base" />
              {questionList.share}
            </button>
          </div>

          {/* Created At */}
          <div className="text-[10px] text-text-secondary">
            {getRelativeTime(question.createdAt)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
