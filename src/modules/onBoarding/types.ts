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
};
export type OnBoardingApiResponse = {
  data: OnBoardingData;
};

export type OnBoardingApiErrorResponse = {
  message?: string;
};
