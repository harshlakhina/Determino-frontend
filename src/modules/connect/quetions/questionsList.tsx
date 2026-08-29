import { Icon } from "@iconify/react";
import CreateQuestionDialog from "./createQuestionDialog";
import type { QuestionsListProps } from "../types";

function QuestionsList({
  isCreateQuestionOpen,
  onCloseCreateQuestion,
}: QuestionsListProps) {
  return (
    <>
      <div className="w-full min-w-0">
        <article className="w-full min-w-0 rounded-2xl border border-border-default bg-white p-4 shadow-sm sm:p-5">
          {/* User */}
          <div className="flex min-w-0 items-center gap-3">
            {/* Avatar */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7c6df2] to-[#5c4de4]">
              <span className="text-xs font-semibold text-white">RK</span>
            </div>

            {/* User info */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold leading-5 text-[#111827]">
                  Rohit Kumar
                </h3>

                <span className="text-xs text-[#9ca3af]">2h ago</span>
              </div>

              <span className="mt-0.5 inline-flex rounded-full bg-[#f0edff] px-2 py-0.5 text-[11px] font-semibold text-[#4f46e5]">
                Quant
              </span>
            </div>
          </div>

          {/* Question */}
          <div className="mt-4">
            <h2 className="text-base font-semibold leading-6 text-[#111827] sm:text-[17px]">
              How I improved 50 marks in Quant in last 3 months?
            </h2>

            <p className="mt-1 text-sm leading-5 text-[#64748b]">
              Sharing my approach that helped me a lot in last 3 months.
              Consistency + Smart Practice is the key! 🚀
            </p>
          </div>

          {/* Tags */}
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#f0edff] px-2.5 py-1 text-[11px] font-medium text-[#4f46e5]">
              #Quant
            </span>

            <span className="rounded-full bg-[#f0edff] px-2.5 py-1 text-[11px] font-medium text-[#4f46e5]">
              #SSC CGL
            </span>
          </div>

          {/* Footer */}
          <div className="mt-4 flex flex-col gap-3 border-t border-border-default pt-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Stats */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs font-medium text-[#64748b] transition-colors hover:text-[#4f46e5]"
              >
                <Icon icon="mdi:arrow-up" className="text-[18px]" />
                <span>128 Upvotes</span>
              </button>

              <button
                type="button"
                className="flex items-center gap-1.5 text-xs font-medium text-[#16a34a]"
              >
                <Icon icon="mdi:check" className="text-[17px]" />
                <span>32 Answers</span>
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
      </div>

      <CreateQuestionDialog
        open={isCreateQuestionOpen}
        onClose={onCloseCreateQuestion}
      />
    </>
  );
}

export default QuestionsList;
