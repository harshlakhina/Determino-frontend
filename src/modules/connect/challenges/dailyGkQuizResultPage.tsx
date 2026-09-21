import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import DailyGkQuizResultHeader from "./dailyGkQuizResultHeader";
import DailyGkQuizResultOverview from "./dailyGkQuizResultOverview";
import DailyGkQuizResultQuestion from "./dailyGkQuizResultQuestion";
import { getQuizResultRequest } from "../slice";
import DailyGkQuizResultSkeleton from "../skeleton/dailyGkQuizResultSkeleton";

function DailyGkQuizResultPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { quizId } = useParams<{ quizId: string }>();

  const [currentIndex, setCurrentIndex] = useState(0);

  const { getQuizResultData, getQuizResultLoading, getQuizResultError } =
    useAppSelector((state) => state.connect);

  useEffect(() => {
    if (!quizId) return;

    dispatch(getQuizResultRequest(quizId));
  }, [dispatch, quizId]);

  if (getQuizResultLoading) {
    return <DailyGkQuizResultSkeleton />;
  }

  if (getQuizResultError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCFCFF]">
        <p className="text-sm font-medium text-red-500">{getQuizResultError}</p>
      </div>
    );
  }

  if (!getQuizResultData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCFCFF]">
        <p className="text-sm font-medium text-[#7C8399]">
          No quiz result found.
        </p>
      </div>
    );
  }

  const { score, totalQuestions, percentage, answers, submittedAt } =
    getQuizResultData;

  if (!answers.length) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FCFCFF]">
        <p className="text-sm font-medium text-[#7C8399]">
          No answer details found.
        </p>
      </div>
    );
  }

  const currentAnswer = answers[currentIndex];

  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === answers.length - 1;

  const handleNext = () => {
    if (isLastQuestion) {
      navigate("/connect?tab=Challenges");
      return;
    }

    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrevious = () => {
    if (isFirstQuestion) return;

    setCurrentIndex((prev) => prev - 1);
  };

  const handleQuestionChange = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <>
      <DailyGkQuizResultHeader />

      <main className="min-h-screen bg-[#F8F8FC] px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-6xl px-10 sm:px-12 lg:px-14">
          {/* Overview */}
          <DailyGkQuizResultOverview
            score={score}
            totalQuestions={totalQuestions}
            percentage={percentage}
            submittedAt={submittedAt}
          />

          {/* Question */}
          <DailyGkQuizResultQuestion
            questionNumber={currentIndex + 1}
            totalQuestions={answers.length}
            question={currentAnswer.question}
            options={currentAnswer.options}
            selectedOption={currentAnswer.selectedOption}
            correctOption={currentAnswer.correctOption}
            isCorrect={currentAnswer.isCorrect}
            answers={answers}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onQuestionChange={handleQuestionChange}
          />

          {/* Back */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => navigate("/connect?tab=Challenges")}
              className="rounded-lg border border-[#E3E6F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1C2033] transition hover:bg-[#F7F7FB]"
            >
              Back to Challenges
            </button>
          </div>
        </div>
      </main>
    </>
  );
}

export default DailyGkQuizResultPage;
