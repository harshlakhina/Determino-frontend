import type { ApiErrorResponse, ApiResponse } from "@/common/types/api";

export type OnBoardingProfile = {
  currentOnboardingStep: number;
  firstName: string;
  isOnboardingCompleted: boolean;
  lastName: string;
  role: string | null;
};

export type OnBoardingData = {
  email: string;
  id: string;
  profile: OnBoardingProfile;
};

export interface Goal {
  id: string;
  name: string;
  icon: string;
  iconColor: string;
  isActive: boolean;
}

export type OnBoardingState = {
  user: OnBoardingData | null;
  loading: boolean;
  error: string | null;

  submitStepsLoading?: boolean;
  submitStepsError?: string | null;

  popularExamLoading: boolean;
  popularExamSuccess: ExamOption[] | null;
  popularExamError: string | null;

  allExamLoading: boolean;
  allExamSuccess: ExamOption[] | null;
  allExamError: string | null;

  allGoalsLoading: boolean;
  allGoalsSuccess: Goal[] | null;
  allGoalsError: string | null;
};

export type ExamOption = {
  id: string;
  name: string;
  icon: string;
  iconColor: string;
  isActive: boolean;
  isPopular: boolean;
};

export type OnBoardingStepPayload = {
  screen?: string;
  role?: string;
  examId?: string | null;
  goalIds?: string[];
};

export type OnBoardingApiResponse = ApiResponse<OnBoardingData>;

export type PopularExamApiResponse = ApiResponse<ExamOption[]>;

export type AllExamApiResponse = ApiResponse<ExamOption[]>;

export type AllGoalsApiResponse = ApiResponse<Goal[]>;

export type OnBoardingApiErrorResponse = ApiErrorResponse;

export type UserStatus = "ASPIRANT" | "CLEARED_CANDIDATE";

export type StatusOption = {
  value: UserStatus;
  title: string;
  description: string;
  icon: string;
};

export type OnBoardingStepsProps = {
  currentStep: number;
};

export interface ExamDrawerProps {
  exams: ExamOption[];
  error?: string | null;
  loading?: boolean;
  open: boolean;
  selectedExamId: string;
  onClose: () => void;
  onRetry: () => void;
  onSelect: (exam: ExamOption) => void;
}

export type AllQuestionsProps = {
  currentOnboardingStep: number;
};
