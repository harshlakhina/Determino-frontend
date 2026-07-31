import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import Loader from "@/common/components/loader";
import LoadingButton from "@/common/components/loadingButton";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { getAllGoalsRequest, submitOnBoardingSteps } from "../onBoardingSlice";

function GoalStep() {
  const dispatch = useAppDispatch();

  const [selectedGoalIds, setSelectedGoalIds] = useState<string[]>([]);

  const {
    allGoalsError,
    allGoalsLoading,
    allGoalsSuccess,
    submitStepsLoading,
  } = useAppSelector((state) => state.onBoarding);

  useEffect(() => {
    dispatch(getAllGoalsRequest());
  }, [dispatch]);

  const handleGoalSelect = (goalId: string) => {
    setSelectedGoalIds((prev) => {
      if (prev.includes(goalId)) {
        return prev.filter((id) => id !== goalId);
      }

      return [...prev, goalId];
    });
  };

  const handleSubmit = () => {
    dispatch(
      submitOnBoardingSteps({
        goalIds: selectedGoalIds,
      }),
    );
  };

  const goalText = STRINGS.onBoarding.goal;

  if (allGoalsLoading) {
    return <Loader />;
  }

  if (allGoalsError) {
    return (
      <main className="flex min-h-0 flex-1 items-center justify-center bg-background-card px-5 text-center">
        <section className="w-full max-w-md rounded-xl border border-border-default bg-background-card p-6 shadow-lg shadow-primary-600/10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-error-50 text-error-500">
            <Icon icon={ICONS.solar} className="text-3xl" />
          </div>

          <h2 className="mt-3 text-base font-extrabold text-text-primary">
            {goalText.errorTitle}
          </h2>

          <p className="mt-1 text-sm font-medium leading-6 text-text-secondary">
            {allGoalsError}
          </p>

          <LoadingButton
            fullWidth={false}
            className="mx-auto mt-4 h-11 w-auto min-w-[130px] rounded-lg px-5 sm:h-11 sm:text-sm"
            onClick={() => dispatch(getAllGoalsRequest())}
          >
            {STRINGS.onBoarding.retryButton}
          </LoadingButton>
        </section>
      </main>
    );
  }

  const goals = allGoalsSuccess ?? [];

  return (
    <main className="relative flex min-h-0 flex-1 items-center justify-center overflow-x-hidden overflow-y-auto bg-background-card px-4 py-5 text-center sm:px-8 sm:py-7">
      <section className="relative z-10 w-full max-w-[700px]">
        <h2 className="text-[clamp(24px,3.4vw,34px)] font-extrabold leading-tight text-text-primary">
          {goalText.title}
        </h2>
        <p className="mx-auto mt-1.5 max-w-[440px] text-[clamp(13px,1.5vw,15px)] font-medium leading-6 text-text-secondary">
          {goalText.description}
        </p>
        <div className="mx-auto mt-5 grid w-full max-w-[640px] grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-3">
          {goals.map((goal) => {
            const isSelected = selectedGoalIds.includes(goal.id);

            return (
              <button
                key={goal.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleGoalSelect(goal.id)}
                className={[
                  "group relative flex min-h-[104px] flex-col items-center justify-center rounded-xl border bg-background-card px-3 py-3",
                  "transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-100",
                  isSelected
                    ? "border-primary-600 shadow-[0_8px_24px_rgba(92,55,255,0.12)] ring-1 ring-primary-600"
                    : "border-border-default shadow-sm hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md",
                ].join(" ")}
              >
                {isSelected && (
                  <span className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-common-white shadow-md">
                    <Icon icon="solar:check-read-bold" className="text-base" />
                  </span>
                )}

                <span
                  className={[
                    "mb-2.5 flex h-12 w-12 items-center justify-center rounded-full transition-all",
                    isSelected
                      ? "bg-gradient-to-br from-primary-50 to-primary-100"
                      : "bg-background-secondary group-hover:bg-primary-50",
                  ].join(" ")}
                >
                  <Icon
                    icon={goal.icon}
                    className="text-[29px]"
                    style={{ color: goal.iconColor }}
                  />
                </span>

                <span
                  className={[
                    "line-clamp-2 text-center text-[13px] font-extrabold sm:text-sm",
                    isSelected ? "text-primary-700" : "text-text-primary",
                  ].join(" ")}
                >
                  {goal.name}
                </span>
              </button>
            );
          })}
        </div>

        {goals.length === 0 && (
          <div className="mx-auto mt-5 flex min-h-[104px] w-full max-w-[640px] items-center justify-center rounded-xl border border-border-default bg-background-card px-5 py-4 text-sm font-semibold text-text-secondary shadow-sm">
            {goalText.emptyTitle}
          </div>
        )}

        <div className="mt-8">
          <LoadingButton
            fullWidth={false}
            onClick={handleSubmit}
            disabled={selectedGoalIds.length === 0}
            loading={submitStepsLoading}
            loadingText={goalText.loadingButton}
            className="mx-auto h-11 w-auto min-w-[145px] rounded-lg px-6 sm:h-11 sm:text-sm"
            rightIcon={<Icon icon={ICONS.rightArrow} className="text-lg" />}
          >
            {goalText.continueButton}
          </LoadingButton>
        </div>
      </section>
    </main>
  );
}

export default GoalStep;
