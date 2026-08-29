import { Icon } from "@iconify/react";

function EmptyQuestionState() {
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
      <h3 className="mt-4 text-base font-bold text-text-primary">
        No questions yet
      </h3>

      {/* Description */}
      <p className="mt-1.5 max-w-md text-sm leading-5 text-text-secondary">
        Be the first to ask a question and get help from other aspirants.
      </p>
    </div>
  );
}

export default EmptyQuestionState;
