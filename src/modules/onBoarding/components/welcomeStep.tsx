import LoadingButton from "@/common/components/loadingButton";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { Icon } from "@iconify/react";
import { submitOnBoardingSteps } from "../slice";

function WelcomeStep() {
  const dispatch = useAppDispatch();
  const { submitStepsLoading } = useAppSelector((state) => state.onBoarding);

  const handleWelcome = () => {
    dispatch(
      submitOnBoardingSteps({ screen: STRINGS.onBoarding.welcome.screen }),
    );
  };
  return (
    <main className="flex min-h-0 flex-1 items-center justify-center overflow-hidden px-5 py-3 text-center sm:px-8 sm:py-5">
      <div className="w-full max-w-md">
        <div className="relative mx-auto mb-3 flex h-[clamp(72px,13vh,110px)] w-[clamp(72px,13vh,110px)] items-center justify-center sm:mb-5">
          <div className="absolute inset-2 rounded-full bg-primary-100/80 blur-xl" />

          <div className="relative z-10 flex h-[70%] w-[70%] items-center justify-center rounded-full bg-background-card shadow-md">
            <Icon
              icon={ICONS.wavingHand}
              className="text-[clamp(36px,7vh,56px)]"
            />
          </div>

          <Icon
            icon={ICONS.kidStar}
            className="absolute left-0 top-2 text-lg text-primary-300"
          />

          <Icon
            icon={ICONS.kidStar}
            className="absolute right-0 top-3 text-lg text-primary-300"
          />

          <Icon
            icon={ICONS.kidStar}
            className="absolute -left-2 bottom-6 text-base text-primary-300"
          />

          <Icon
            icon={ICONS.kidStar}
            className="absolute -right-2 bottom-6 text-base text-accent-300"
          />

          <Icon
            icon={ICONS.kidStar}
            className="absolute bottom-0 left-4 text-base text-accent-300"
          />

          <Icon
            icon={ICONS.kidStar}
            className="absolute bottom-0 right-4 text-base text-primary-300"
          />
        </div>

        <h2 className="text-[clamp(24px,4vw,38px)] font-extrabold leading-tight text-text-primary">
          {STRINGS.onBoarding.welcome.titlePrefix}{" "}
          <span className="bg-gradient-to-r from-primary-700 to-accent-500 bg-clip-text text-transparent">
            {STRINGS.app.name}
          </span>
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-[clamp(13px,1.7vw,17px)] leading-relaxed text-text-secondary sm:mt-4">
          {STRINGS.onBoarding.welcome.descriptionLine1}
          <br />
          {STRINGS.onBoarding.welcome.descriptionLine2}
        </p>

        <LoadingButton
          className="mx-auto mt-5 max-w-xs sm:mt-7 sm:h-14 sm:text-lg"
          loading={submitStepsLoading}
          loadingText={STRINGS.onBoarding.welcome.loadingButton}
          onClick={handleWelcome}
          rightIcon={
            <Icon
              icon={ICONS.rightArrow}
              className="text-2xl transition-transform duration-200 group-hover:translate-x-1"
            />
          }
        >
          {STRINGS.onBoarding.welcome.continueButton}
        </LoadingButton>
      </div>
    </main>
  );
}

export default WelcomeStep;
