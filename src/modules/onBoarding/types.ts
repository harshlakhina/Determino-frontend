export type OnBoardingData = {
  email: string;
  id: string;
  profile: {
    currentOnboardingStep: number;
    firstName: string;
    isOnboardingCompleted: boolean;
    lastName: string;
    role: string | null;
  };
};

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
};

export type OnBoardingApiResponse = {
  data: OnBoardingData;
};

export type PopularExamApiResponse = {
    data: ExamOption[];
};

export type AllExamApiResponse = {
  data: ExamOption[];
};

export type OnBoardingApiErrorResponse = {
  message?: string;
};
