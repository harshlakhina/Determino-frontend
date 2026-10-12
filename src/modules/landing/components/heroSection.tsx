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
      <div className="w-full text-center lg:w-1/2">
        {/* Badge */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-600 shadow-sm backdrop-blur">
          <Icon icon={ICONS.star} className="h-4 w-4" />
          {STRINGS.landingPage.hero.badge}
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          {STRINGS.landingPage.hero.title}
        </h1>

        {/* Highlighted Heading */}
        <div className="flex flex-wrap justify-center gap-x-3 sm:gap-x-5">
          <span className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {STRINGS.landingPage.hero.highlight1}
          </span>

          <span className="text-4xl font-bold leading-tight text-primary-600 sm:text-5xl lg:text-6xl">
            {STRINGS.landingPage.hero.highlight2}
          </span>
        </div>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base lg:text-lg">
          {STRINGS.landingPage.hero.description}
        </p>

        {/* Centered CTA Button */}
        <div className="mt-7 flex w-full justify-center">
          <button
            type="button"
            onClick={() => navigate(ROUTES.signUp)}
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-common-white shadow-md shadow-primary-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 active:translate-y-0"
          >
            <span>{STRINGS.landingPage.hero.primaryButton}</span>

            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 transition-transform duration-200 group-hover:translate-x-1">
              <Icon
                icon={ICONS.rightArrow}
                className="h-5 w-5"
              />
            </span>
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
