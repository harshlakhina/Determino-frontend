
import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";

function OnBoardingHeader() {
  return (
    <header className="sticky top-0 z-50 flex w-full shrink-0 items-center justify-between border-b border-border-default bg-background-card px-4 py-2">
      <div className="flex items-center gap-2">
        <img
          src={IMAGES.logo}
          alt={STRINGS.onBoarding.header.logoAlt}
          className="h-9 w-8 rounded-lg object-cover"
        />

        <p className="text-base font-bold text-text-primary sm:text-lg">
          {STRINGS.app.name}
        </p>
      </div>

      <div className="hidden items-center gap-3 md:flex">
        <Icon
          icon={ICONS.goals}
          className="text-3xl text-primary-700"
        />

        <p className="text-sm font-semibold leading-5 text-text-primary lg:text-base">
          {STRINGS.onBoarding.header.taglineLine1}
          <br />
          {STRINGS.onBoarding.header.taglineLine2}
        </p>
      </div>
    </header>
  );
}

export default OnBoardingHeader;
