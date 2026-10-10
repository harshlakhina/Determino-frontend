import { Icon } from "@iconify/react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { ICONS } from "@/common/constants/icons";
import { ROUTES } from "@/common/constants/routes";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import {
  getQuizQuestionsRequest,
  resetSubmitDailyGkQuiz,
  submitDailyGkQuizRequest,
} from "../slice";
import QuizQuestionSkeleton from "../skeleton/quizQuestionSkeleton";
import { clearQuizProgress } from "./quizLocalStorage";
import useQuizProgress from "./useQuizProgress";

function DailyGkQuizPage() {
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    getQuizQuestionsLoading,
    getQuizQuestionsData,
    getQuizQuestionsError,
    submitDailyGkQuizLoading,
    submitDailyGkQuizData,
    submitDailyGkQuizError,
  } = useAppSelector((state) => state.connect);

  const questions = getQuizQuestionsData?.questions ?? [];

  const {
    currentQuestion,
    currentQuestionIndex,
    answers,
    isQuizCompleted,
    handleAnswerSelect,
    handleNext,
    handlePrevious,
    handleQuestionChange,
  } = useQuizProgress({
    quizId: challengeId ?? "",
    questions,
  });

  useEffect(() => {
    if (!challengeId) return;

    dispatch(resetSubmitDailyGkQuiz());
    dispatch(getQuizQuestionsRequest(challengeId));
  }, [challengeId, dispatch]);

  useEffect(() => {
    if (!submitDailyGkQuizData || !challengeId) return;

    clearQuizProgress();

    navigate(ROUTES.dailyGkQuizResult(submitDailyGkQuizData?.quizId), {
      replace: true,
    });
  }, [submitDailyGkQuizData, challengeId, navigate]);

  const answeredCount = Object.keys(answers).length;

  const progressPercentage =
    questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;

  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleSubmit = () => {
    if (!getQuizQuestionsData || !isQuizCompleted || submitDailyGkQuizLoading) {
      return;
    }

    const answerList = questions.map((question) => {
      const selectedOption = answers[question.id];

      const optionIndex = question.options.findIndex(
        (option) => option === selectedOption,
      );

      return {
        questionId: question.id,
        selectedOption: String.fromCharCode(65 + optionIndex),
      };
    });

    dispatch(
      submitDailyGkQuizRequest({
        quizId: getQuizQuestionsData?.id,
        answers: answerList,
      }),
    );
  };

  if (getQuizQuestionsLoading) {
    return <QuizQuestionSkeleton />;
  }

  if (getQuizQuestionsError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCFCFF] px-6">
        <p className="text-sm font-medium text-red-500">
          {getQuizQuestionsError}
        </p>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCFCFF]">
        <p className="text-sm font-medium text-[#7C8399]">
          No questions found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCFCFF]">
      {/* Header */}
      <header className="border-b border-[#E3E6F0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            disabled={submitDailyGkQuizLoading}
            aria-label="Go back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E3E6F0] bg-white text-[#1C2033] transition hover:bg-[#F7F7FB] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon icon={ICONS.leftArrow} className="text-lg" />
          </button>

          <div>
            <h1 className="text-xl font-bold text-[#1C2033]">
              {getQuizQuestionsData?.title}
            </h1>

            <p className="text-xs text-[#7C8399]">
              {questions.length} questions
            </p>
          </div>
        </div>
      </header>

      {/* Quiz Layout */}
      <main className="mx-auto grid max-w-6xl gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        {/* Submit Error */}
        {submitDailyGkQuizError && (
          <div className="lg:col-span-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-sm font-medium text-red-600">
              {submitDailyGkQuizError}
            </p>
          </div>
        )}

        {/* Left - Quiz */}
        <section>
          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#5746DF]">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>

              <p className="text-xs font-medium text-[#7C8399]">
                {answeredCount} / {questions.length} answered
              </p>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E3E6F0]">
              <div
                className="h-full rounded-full bg-[#5746DF] transition-all duration-300"
                style={{
                  width: `${progressPercentage}%`,
                }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className="text-2xl font-bold text-[#1C2033]">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="mt-6 space-y-3">
            {currentQuestion.options.map((option) => {
              const isSelected = answers[currentQuestion.id] === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleAnswerSelect(currentQuestion.id, option)}
                  disabled={submitDailyGkQuizLoading}
                  className={`flex w-full items-center rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? "border-[#5746DF] bg-[#F2EEFF]"
                      : "border-[#E3E6F0] bg-white hover:border-[#5746DF]"
                  } disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  <span className="text-sm font-medium text-[#1C2033]">
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0 || submitDailyGkQuizLoading}
              className="rounded-lg border border-[#E3E6F0] px-5 py-2.5 text-sm font-semibold text-[#1C2033] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              type="button"
              onClick={isLastQuestion ? handleSubmit : handleNext}
              disabled={
                submitDailyGkQuizLoading || (isLastQuestion && !isQuizCompleted)
              }
              className="flex min-w-24 items-center justify-center rounded-lg bg-[#5746DF] px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isLastQuestion
                ? submitDailyGkQuizLoading
                  ? "Submitting..."
                  : "Submit Quiz"
                : "Next"}
            </button>
          </div>
        </section>

        {/* Right - Questions */}
        <aside className="h-fit rounded-xl border border-[#E3E6F0] bg-white p-4">
          <h2 className="mb-4 text-sm font-bold text-[#1C2033]">Questions</h2>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((question, index) => {
              const isCurrent = index === currentQuestionIndex;
              const isAnswered = Boolean(answers[question.id]);

              return (
                <button
                  key={question.id}
                  type="button"
                  onClick={() => handleQuestionChange(index)}
                  disabled={submitDailyGkQuizLoading}
                  className={`flex h-9 items-center justify-center rounded-lg text-xs font-bold transition ${
                    isCurrent
                      ? "bg-[#5746DF] text-white"
                      : isAnswered
                        ? "border border-[#5746DF] bg-[#F2EEFF] text-[#5746DF]"
                        : "border border-[#E3E6F0] bg-white text-[#6B7280]"
                  } disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </main>
    </div>
  );
}

export default DailyGkQuizPage;
