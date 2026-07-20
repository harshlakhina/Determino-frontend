import { ROUTES } from "@/common/constants/routes";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import AllQuestions from "../components/allQuestion";
import OnBoardingHeader from "../components/onBoardingHeader";
import OnBoardingSteps from "../components/onBoardingSteps";
import { onBoardingRequest } from "../onBoardingSlice";

function OnBoarding() {
  const dispatch = useAppDispatch();

  const { user, loading, error } = useAppSelector((state) => state.onBoarding);

  useEffect(() => {
    dispatch(onBoardingRequest());
  }, [dispatch]);

  const profile = user?.profile;
  const isOnboardingCompleted = profile?.isOnboardingCompleted;
  const currentOnboardingStep = profile?.currentOnboardingStep;

  if (loading) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-background-secondary">
        <p className="text-sm font-medium text-text-secondary">
          {STRINGS.onBoarding.loading}
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-background-secondary px-5">
        <section className="w-full max-w-xl rounded-2xl bg-background-card p-8 text-center shadow-lg shadow-primary-600/10">
          <h1 className="text-xl font-bold text-error-600">
            {STRINGS.onBoarding.errorTitle}
          </h1>

          <p className="mt-3 text-sm text-text-secondary">{error}</p>

          <button
            type="button"
            onClick={() => dispatch(onBoardingRequest())}
            className="mt-6 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-common-white transition hover:bg-primary-700"
          >
            {STRINGS.onBoarding.retryButton}
          </button>
        </section>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-background-secondary">
        <p className="text-sm font-medium text-text-secondary">
          {STRINGS.onBoarding.loading}
        </p>
      </main>
    );
  }

  if (isOnboardingCompleted) {
    return <Navigate to={ROUTES.dashboard} replace />;
  }

  if (!currentOnboardingStep) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-background-secondary px-5">
        <section className="w-full max-w-xl rounded-2xl bg-background-card p-8 text-center shadow-lg shadow-primary-600/10">
          <h1 className="text-xl font-bold text-text-primary">
            {STRINGS.onBoarding.questionNotFoundTitle}
          </h1>

          <p className="mt-3 text-sm text-text-secondary">
            {STRINGS.onBoarding.questionNotFoundDescription}{" "}
            {currentOnboardingStep ?? STRINGS.onBoarding.unknownStep}.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="h-dvh">
      {/* <section className="flex h-full flex-col overflow-hidden rounded-[24px] border border-border-light bg-background-card shadow-lg shadow-primary-600/10"> */}
      <OnBoardingHeader />

      <OnBoardingSteps currentStep={currentOnboardingStep} />

      <AllQuestions currentOnboardingStep={currentOnboardingStep} />
      {/* </section> */}
    </main>
  );
}

export default OnBoarding;
