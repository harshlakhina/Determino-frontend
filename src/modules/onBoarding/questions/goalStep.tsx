import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { getAllGoalsRequest, submitOnBoardingSteps } from "../onBoardingSlice";

function GoalStep() {
  const dispatch = useAppDispatch();

  const [selectedGoalIds, setSelectedGoalIds] = useState<string[]>([]);

  const { allGoalsSuccess } = useAppSelector((state) => state.onBoarding);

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

  if (!allGoalsSuccess) return null;

  return (
    <main className="relative flex min-h-0 flex-1 items-center justify-center overflow-x-hidden overflow-y-auto bg-white px-4 py-5 text-center sm:px-8 sm:py-7">
      <section className="relative z-10 w-full max-w-[700px]">
        <div className="mx-auto mt-5 grid w-full max-w-[640px] grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-3">
          {allGoalsSuccess.map((goal) => {
            const isSelected = selectedGoalIds.includes(goal.id);

            return (
              <button
                key={goal.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleGoalSelect(goal.id)}
                className={[
                  "group relative flex min-h-[104px] flex-col items-center justify-center rounded-xl border bg-white px-3 py-3",
                  "transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-100",
                  isSelected
                    ? "border-primary-600 shadow-[0_8px_24px_rgba(92,55,255,0.12)] ring-1 ring-primary-600"
                    : "border-slate-200 shadow-sm hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md",
                ].join(" ")}
              >
                {isSelected && (
                  <span className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-white shadow-md">
                    <Icon icon="solar:check-read-bold" className="text-base" />
                  </span>
                )}

                <span
                  className={[
                    "mb-2.5 flex h-12 w-12 items-center justify-center rounded-full transition-all",
                    isSelected
                      ? "bg-gradient-to-br from-primary-50 to-primary-100"
                      : "bg-slate-50 group-hover:bg-primary-50",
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

        <div className="mt-8">
          <button
            onClick={handleSubmit}
            className="rounded-lg bg-primary-600 px-6 py-3 text-white"
          >
            Continue
          </button>
        </div>
      </section>
    </main>
  );
}

export default GoalStep;
