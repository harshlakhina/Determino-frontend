import { useEffect, useState } from "react";

import type { QuizProgress, UseQuizProgressProps } from "../types";
import { getQuizProgress, saveQuizProgress } from "./quizLocalStorage";

function useQuizProgress({ quizId, questions }: UseQuizProgressProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Restore saved progress
  useEffect(() => {
    if (!quizId || questions.length === 0) return;

    const savedProgress = getQuizProgress();

    if (!savedProgress) return;

    if (savedProgress.quizId !== quizId) return;

    const questionIndex = Math.min(
      savedProgress.currentQuestionIndex,
      questions.length - 1,
    );

    setCurrentQuestionIndex(questionIndex);
    setAnswers(savedProgress.answers);
  }, [quizId, questions.length]);

  // Save progress
  const saveProgress = (
    questionIndex: number,
    updatedAnswers: Record<string, string>,
  ) => {
    const progress: QuizProgress = {
      quizId,
      currentQuestionIndex: questionIndex,
      answers: updatedAnswers,
    };

    saveQuizProgress(progress);
  };
  // Answer select ← ADD HERE
  const handleAnswerSelect = (questionId: string, answer: string) => {
    const updatedAnswers = {
      ...answers,
      [questionId]: answer,
    };

    setAnswers(updatedAnswers);

    saveProgress(currentQuestionIndex, updatedAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex >= questions.length - 1) {
      return;
    }

    const nextIndex = currentQuestionIndex + 1;

    setCurrentQuestionIndex(nextIndex);

    saveProgress(nextIndex, answers);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex <= 0) {
      return;
    }

    const previousIndex = currentQuestionIndex - 1;

    setCurrentQuestionIndex(previousIndex);

    saveProgress(previousIndex, answers);
  };

  const handleQuestionChange = (index: number) => {
    if (index < 0 || index >= questions.length) {
      return;
    }

    setCurrentQuestionIndex(index);

    saveProgress(index, answers);
  };

  const currentQuestion = questions[currentQuestionIndex];
  const isQuizCompleted = Object.keys(answers).length === questions.length;

  return {
    currentQuestion,
    currentQuestionIndex,
    answers,
    isQuizCompleted,
    handleAnswerSelect,
    handleNext,
    handlePrevious,
    handleQuestionChange,
  };
}

export default useQuizProgress;
