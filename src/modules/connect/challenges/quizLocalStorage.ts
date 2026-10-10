import type { QuizProgress } from "../types";

const QUIZ_PROGRESS_KEY = "daily_gk_quiz_progress";

export const getQuizProgress = (): QuizProgress | null => {
  const storedProgress = localStorage.getItem(QUIZ_PROGRESS_KEY);

  if (!storedProgress) {
    return null;
  }

  try {
    return JSON.parse(storedProgress) as QuizProgress;
  } catch {
    localStorage.removeItem(QUIZ_PROGRESS_KEY);
    return null;
  }
};

export const saveQuizProgress = (progress: QuizProgress): void => {
  localStorage.setItem(QUIZ_PROGRESS_KEY, JSON.stringify(progress));
};

export const clearQuizProgress = (): void => {
  localStorage.removeItem(QUIZ_PROGRESS_KEY);
};
