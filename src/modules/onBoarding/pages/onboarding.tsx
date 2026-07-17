import { ROUTES } from "@/common/constants/routes";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { onBoardingRequest } from "../onBoardingSlice";
import { onboardingQuestions } from "../data";

function OnBoarding() {
  const dispatch = useAppDispatch();

  const { user, loading, error } = useAppSelector((state) => state.onBoarding);

  useEffect(() => {
    dispatch(onBoardingRequest());
  }, [dispatch]);

  const profile = user?.profile;
  const isOnboardingCompleted = profile?.isOnboardingCompleted;
  const currentOnboardingStep = profile?.currentOnboardingStep;

  const currentQuestion = onboardingQuestions.find(
    (question) => question.step === currentOnboardingStep,
  );

  if (loading) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-[#f8f7ff]">
        <p className="text-sm font-medium text-slate-500">
          Loading onboarding...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-[#f8f7ff] px-5">
        <section className="w-full max-w-xl rounded-2xl bg-white p-8 text-center shadow-[0_25px_80px_rgba(55,35,120,0.12)]">
          <h1 className="text-xl font-bold text-red-600">
            Unable to load onboarding
          </h1>

          <p className="mt-3 text-sm text-slate-500">{error}</p>

          <button
            type="button"
            onClick={() => dispatch(onBoardingRequest())}
            className="mt-6 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Try again
          </button>
        </section>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-[#f8f7ff]">
        <p className="text-sm font-medium text-slate-500">
          Loading onboarding...
        </p>
      </main>
    );
  }

  if (isOnboardingCompleted) {
    return <Navigate to={ROUTES.dashboard} replace />;
  }

  if (!currentQuestion) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-[#f8f7ff] px-5">
        <section className="w-full max-w-xl rounded-2xl bg-white p-8 text-center shadow-[0_25px_80px_rgba(55,35,120,0.12)]">
          <h1 className="text-xl font-bold text-slate-950">
            Question not found
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            No onboarding question exists for step{" "}
            {currentOnboardingStep ?? "unknown"}.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#f8f7ff] px-5 py-10">
      <section className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-[0_25px_80px_rgba(55,35,120,0.12)]">
        <div className="text-center">
          <p className="text-sm font-semibold text-violet-600">
            Step {currentOnboardingStep} of {onboardingQuestions.length}
          </p>

          <h1 className="mt-3 text-2xl font-bold text-slate-950">
            {currentQuestion.title}
          </h1>

          {/* {currentQuestion.description && (
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {currentQuestion.description}
            </p>
          )} */}
        </div>

        <div className="mt-8">
          {/* Render your React Hook Form input here */}

          <p className="text-sm text-slate-500">
            Field name: {currentQuestion.fieldName}
          </p>
        </div>
      </section>
    </main>
  );
}

export default OnBoarding;
