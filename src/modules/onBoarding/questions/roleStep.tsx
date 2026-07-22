import { useState } from "react";
import { Icon } from "@iconify/react";

import LoadingButton from "@/common/components/loadingButton";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import colors from "@/common/theme/colors";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { submitOnBoardingSteps } from "../onBoardingSlice";

type UserStatus = "ASPIRANT" | "CLEARED_CANDIDATE";

type StatusOption = {
  value: UserStatus;
  title: string;
  description: string;
  icon: string;
};

const roleText = STRINGS.onBoarding.role;
const statusOptions = roleText.options as StatusOption[];

function RoleStep() {
  const dispatch = useAppDispatch();
  const { submitStepsLoading } = useAppSelector((state) => state.onBoarding);

  const [selectedStatus, setSelectedStatus] = useState<UserStatus>("ASPIRANT");

  const handleContinue = () => {
    dispatch(
      submitOnBoardingSteps({
        role: selectedStatus,
      }),
    );
  };

  return (
    <main className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-background-card px-5 py-5 text-center sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-32 w-40 opacity-45"
        style={{
          backgroundImage: `radial-gradient(circle, ${colors.primary[400]} 1.2px, transparent 1.2px)`,
          backgroundSize: "16px 16px",
          maskImage: "linear-gradient(to top right, black 0%, transparent 75%)",
          WebkitMaskImage:
            "linear-gradient(to top right, black 0%, transparent 75%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-32 w-40 opacity-45"
        style={{
          backgroundImage: `radial-gradient(circle, ${colors.primary[400]} 1.2px, transparent 1.2px)`,
          backgroundSize: "16px 16px",
          maskImage: "linear-gradient(to top left, black 0%, transparent 75%)",
          WebkitMaskImage:
            "linear-gradient(to top left, black 0%, transparent 75%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[760px]">
        <div className="relative mx-auto mb-4 flex h-[90px] w-[180px] items-center justify-center sm:mb-5">
          <div className="absolute h-20 w-20 rounded-full bg-primary-100/80" />

          <div className="relative z-10 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-gradient-to-br from-primary-50 to-primary-100 shadow-sm">
            <Icon
              icon="solar:user-check-rounded-linear"
              className="text-[45px] text-primary-700"
            />
          </div>

          <Icon
            icon="solar:stars-bold-duotone"
            className="absolute left-5 top-2 text-base text-primary-300"
          />

          <Icon
            icon="solar:stars-bold-duotone"
            className="absolute right-5 top-3 text-base text-primary-300"
          />

          <Icon
            icon="solar:stars-bold-duotone"
            className="absolute left-1 top-11 text-sm text-success-100"
          />

          <Icon
            icon="solar:stars-bold-duotone"
            className="absolute right-1 top-12 text-sm text-success-100"
          />

          <Icon
            icon="solar:stars-bold-duotone"
            className="absolute bottom-1 left-8 text-xs text-primary-100"
          />

          <Icon
            icon="solar:stars-bold-duotone"
            className="absolute bottom-0 right-8 text-xs text-primary-100"
          />
        </div>

        <h2 className="text-[clamp(25px,4vw,36px)] font-extrabold leading-tight text-text-primary">
          {roleText.title}
        </h2>

        <p className="mt-2 text-[clamp(14px,1.7vw,16px)] font-medium text-text-secondary">
          {roleText.description}
        </p>

        <div className="mx-auto mt-7 grid max-w-[610px] grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
          {statusOptions.map((option) => {
            const isSelected = selectedStatus === option.value;

            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedStatus(option.value)}
                style={{ WebkitTapHighlightColor: "transparent" }}
                className={[
                  "group relative flex min-h-[168px] select-none appearance-none flex-col items-center justify-center",
                  "rounded-xl border bg-background-card px-5 py-5 text-center",
                  "transition-all duration-200",
                  "focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-100",
                  "active:border-primary-600 active:bg-primary-50/40 active:ring-1 active:ring-primary-600",
                  isSelected
                    ? "border-primary-600 shadow-[0_6px_18px_rgba(92,55,255,0.12)]"
                    : "border-border-default shadow-sm hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md",
                ].join(" ")}
              >
                {isSelected && (
                  <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-common-white shadow-sm">
                    <Icon
                      icon="solar:check-circle-bold"
                      className="text-[16px]"
                    />
                  </span>
                )}

                <div className="relative mb-3 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-gradient-to-br from-primary-50 to-primary-100">
                  <Icon
                    icon={option.icon}
                    className="text-[42px] text-primary-600"
                  />

                  {option.value === "ASPIRANT" && (
                    <Icon
                      icon="solar:leaf-bold-duotone"
                      className="absolute -bottom-1 -right-1 rotate-12 text-[27px] text-success-500"
                    />
                  )}

                  {option.value === "CLEARED_CANDIDATE" && (
                    <>
                      <Icon
                        icon="solar:star-bold"
                        className="absolute -right-3 top-0 text-[14px] text-warning-500"
                      />

                      <Icon
                        icon="solar:star-bold"
                        className="absolute -right-4 top-5 text-[10px] text-warning-500"
                      />
                    </>
                  )}
                </div>

                <h3 className="text-[16px] font-extrabold leading-snug text-text-primary">
                  {option.title}
                </h3>

                <p className="mt-1 text-[13px] font-medium text-text-secondary">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-7 flex max-w-[370px] justify-center sm:mt-8">
          <LoadingButton
            fullWidth={false}
            onClick={handleContinue}
            loading={submitStepsLoading}
            className="h-11 w-auto min-w-[150px] rounded-lg px-6 sm:h-11 sm:text-sm"
            rightIcon={
              <Icon
                icon={ICONS.rightArrow}
                className="text-xl transition-transform duration-200 group-hover:translate-x-1"
              />
            }
          >
            {roleText.continueButton}
          </LoadingButton>
        </div>
      </div>
    </main>
  );
}

export default RoleStep;
