import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import type { DailyGkQuizResultQuestionProps } from "../types";

function DailyGkQuizResultQuestion({
  questionNumber,
  totalQuestions,
  question,
  options,
  selectedOption,
  correctOption,
  isCorrect: currentQuestionCorrect,
  answers,
  onPrevious,
  onNext,
  onQuestionChange,
}: DailyGkQuizResultQuestionProps) {
  const isFirstQuestion = questionNumber === 1;
  const isLastQuestion = questionNumber === totalQuestions;

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-[#E3E6F0] bg-white shadow-sm">
      {/* Question Header */}
      <div className="flex items-center justify-between border-b border-[#E9E9F0] px-5 py-4 sm:px-6">
        <p className="text-xs font-semibold text-[#7C8399]">
          Question {questionNumber} of {totalQuestions}
        </p>

        <span
          className={`rounded-full px-3 py-1 text-[10px] font-bold ${
            currentQuestionCorrect
              ? "bg-[#ECFDF3] text-[#16A34A]"
              : "bg-[#FEF2F2] text-[#DC2626]"
          }`}
        >
          {currentQuestionCorrect ? "Correct" : "Wrong"}
        </span>
      </div>

      {/* Question Content */}
      <div className="px-5 py-6 sm:px-6 sm:py-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5746DF]">
          Question {String(questionNumber).padStart(2, "0")}
        </p>

        <h2 className="mt-3 max-w-4xl text-lg font-bold leading-7 text-[#171A2B] sm:text-xl sm:leading-8">
          {question}
        </h2>

        {/* Options */}
        <div className="mt-6 space-y-3">
          {options.map((option, index) => {
            const optionLetter = String.fromCharCode(65 + index);

            const isSelected = optionLetter === selectedOption;
            const isCorrect = optionLetter === correctOption;
            const isWrongSelected = isSelected && !isCorrect;

            return (
              <div
                key={`${optionLetter}-${option}`}
                className={`flex min-h-[54px] items-center justify-between gap-3 rounded-xl border px-4 py-3 transition sm:px-5 ${
                  isCorrect
                    ? "border-[#22C55E] bg-[#F0FDF4]"
                    : isWrongSelected
                      ? "border-[#EF4444] bg-[#FEF2F2]"
                      : "border-[#E3E6F0] bg-white"
                }`}
              >
                {/* Option */}
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isCorrect
                        ? "bg-[#DCFCE7] text-[#16A34A]"
                        : isWrongSelected
                          ? "bg-[#FEE2E2] text-[#DC2626]"
                          : "bg-[#F5F5F8] text-[#7C8399]"
                    }`}
                  >
                    {optionLetter}
                  </div>

                  <span
                    className={`text-sm font-medium leading-5 ${
                      isCorrect
                        ? "text-[#15803D]"
                        : isWrongSelected
                          ? "text-[#DC2626]"
                          : "text-[#1C2033]"
                    }`}
                  >
                    {option}
                  </span>
                </div>

                {/* Answer Status */}
                {isCorrect && (
                  <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-bold text-[#16A34A] sm:text-xs">
                    <Icon icon={ICONS.checkCircle} className="text-lg" />

                    <span className="hidden sm:inline">Correct answer</span>
                  </span>
                )}

                {isWrongSelected && (
                  <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-bold text-[#DC2626] sm:text-xs">
                    <Icon icon={ICONS.closeCircleSolid} className="text-lg" />

                    <span className="hidden sm:inline">Your answer</span>
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Review Box */}
        <div
          className={`mt-5 rounded-lg border px-4 py-3 ${
            currentQuestionCorrect
              ? "border-[#E3F3E8] bg-[#F8FCF9]"
              : "border-[#E8E8EF] bg-[#FAFAFC]"
          }`}
        >
          <p className="text-[10px] font-bold text-[#171A2B]">
            Review this one.
          </p>

          <p className="mt-1 text-xs leading-5 text-[#7C8399]">
            {currentQuestionCorrect
              ? "You selected the correct answer."
              : `You selected ${selectedOption}. The correct answer is ${correctOption}.`}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-[#E9E9F0] px-5 py-4 sm:px-6">
        <button
          type="button"
          onClick={onPrevious}
          disabled={isFirstQuestion}
          className="flex items-center gap-2 rounded-lg border border-[#E3E6F0] px-4 py-2 text-xs font-semibold text-[#1C2033] transition hover:bg-[#F7F7FB] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon icon={ICONS.leftArrow} className="text-base" />
          Previous
        </button>

        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 rounded-lg bg-[#5746DF] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#4B3BC7]"
        >
          {isLastQuestion ? "Finish" : "Next"}

          {!isLastQuestion && (
            <Icon icon={ICONS.rightArrow} className="text-base" />
          )}
        </button>
      </div>

      {/* Question Numbers */}
      <div className="flex flex-wrap gap-2 border-t border-[#E9E9F0] px-5 py-3 sm:px-6">
        {answers.map((answer, index) => (
          <button
            key={answer.questionId}
            type="button"
            onClick={() => onQuestionChange(index)}
            className={`flex h-8 w-8 items-center justify-center rounded-md text-[10px] font-bold transition ${
              index === questionNumber - 1
                ? "border border-[#5746DF] bg-white text-[#5746DF]"
                : answer.isCorrect
                  ? "border border-[#BBF7D0] bg-[#ECFDF3] text-[#16A34A]"
                  : "border border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DailyGkQuizResultQuestion;
