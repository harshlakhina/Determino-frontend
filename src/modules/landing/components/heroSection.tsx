import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { ROUTES } from "@/common/constants/routes";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const navigate = useNavigate();
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 lg:flex-row lg:gap-16">
      {/* Content */}
      <div className="w-full text-center lg:w-1/2 lg:text-left">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-600 shadow-sm backdrop-blur">
          <Icon icon={ICONS.star} className="h-4 w-4" />
          {STRINGS.landingPage.hero.badge}
        </div>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          {STRINGS.landingPage.hero.title}
        </h1>

        <div className="flex flex-wrap justify-center gap-x-3 sm:gap-x-5 lg:justify-start">
          <span className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {STRINGS.landingPage.hero.highlight1}
          </span>

          <span className="text-4xl font-bold leading-tight text-primary-600 sm:text-5xl lg:text-6xl">
            {STRINGS.landingPage.hero.highlight2}
          </span>
        </div>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base lg:mx-0 lg:text-lg">
          {STRINGS.landingPage.hero.description}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-common-white transition hover:bg-primary-700 sm:w-auto"
            onClick={() => navigate(ROUTES.signUp)}
          >
            <span> {STRINGS.landingPage.hero.primaryButton}</span>
            <Icon icon={ICONS.rightArrow} className="h-5 w-5" />
          </button>

          <button
            type="button"
            className="w-full rounded-xl border-2 border-primary-500 px-5 py-3 text-sm font-semibold text-primary-600 transition hover:bg-primary-50 sm:w-auto"
          >
            {STRINGS.landingPage.hero.secondaryButton}
          </button>
        </div>
      </div>

      {/* Image */}
      <div className="w-full lg:w-1/2">
        <img
          src={IMAGES.hero}
          alt={STRINGS.landingPage.hero.imageAlt}
          className="h-auto w-full rounded-2xl object-cover shadow-lg"
        />
      </div>
    </div>
  );
}

export default HeroSection;
