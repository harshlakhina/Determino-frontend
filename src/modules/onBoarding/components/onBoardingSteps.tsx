import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";

type OnBoardingStepsProps = {
  currentStep: number;
};

function OnBoardingSteps({ currentStep }: OnBoardingStepsProps) {
  return (
    <nav
      aria-label={STRINGS.onBoarding.steps.ariaLabel}
      className="mx-auto w-full max-w-2xl shrink-0 px-4 py-2"
    >
      <div className="relative">
        <div className="absolute left-[10%] right-[10%] top-4 h-px bg-border-default sm:top-5" />

        <div className="relative z-10 flex items-start justify-between">
          {STRINGS.onBoarding.steps.data.map((step) => {
            const isActive = step.number === currentStep;
            const isCompleted = step.number < currentStep;

            return (
              <div
                key={step.number}
                className="flex w-12 flex-col items-center sm:w-20"
              >
                <div
                  className={[
                    "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold transition sm:h-10 sm:w-10 sm:text-sm",
                    isActive
                      ? "border-primary-700 bg-gradient-to-br from-primary-700 to-accent-600 text-common-white shadow-md shadow-primary-200"
                      : isCompleted
                        ? "border-primary-600 bg-primary-600 text-common-white"
                        : "border-border-default bg-background-card text-text-primary",
                  ].join(" ")}
                >
                  {isCompleted ? (
                    <Icon
                      icon={ICONS.checkCircle}
                      className="text-base sm:text-lg"
                    />
                  ) : (
                    step.number
                  )}
                </div>

                <span
                  className={[
                    "mt-1 text-[10px] font-medium sm:mt-2 sm:text-xs",
                    isActive ? "text-primary-700" : "text-text-primary/75",
                  ].join(" ")}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default OnBoardingSteps;
