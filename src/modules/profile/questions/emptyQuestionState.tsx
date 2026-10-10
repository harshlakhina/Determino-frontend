import { Icon } from "@iconify/react";
import type { EmptyQuestionStateProps } from "../types";

function EmptyQuestionState({
  title = "No questions asked yet",
  description = "You haven't asked any questions yet. Ask questions and get answers from fellow aspirants.",
}: EmptyQuestionStateProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-border-default bg-white px-6 py-12 text-center">
      {/* Icon */}
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50">
        <Icon
          icon="mdi:comment-question-outline"
          className="text-[28px] text-primary-600"
        />
      </div>

      {/* Title */}
      <h3 className="mt-4 text-base font-bold text-text-primary">{title}</h3>

      {/* Description */}
      <p className="mt-1.5 max-w-md text-sm leading-5 text-text-secondary">
        {description}
      </p>
    </div>
  );
}

export default EmptyQuestionState;
