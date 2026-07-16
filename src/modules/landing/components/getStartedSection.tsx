import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

function GetStartedSection() {
  const content = STRINGS.landingPage.callToAction;

  return (
    <section className="px-4 pt-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-primary-100 bg-primary-50 px-5 py-8 shadow-sm sm:rounded-3xl sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary-100/60 blur-3xl sm:h-64 sm:w-64"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-primary-100/40 blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:gap-12 lg:text-left">
            <div className="flex max-w-3xl flex-col items-center gap-5 sm:flex-row sm:items-start sm:text-left">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary-100 shadow-sm sm:h-20 sm:w-20 lg:h-24 lg:w-24">
                <Icon
                  icon={ICONS.rocket}
                  aria-hidden="true"
                  className="text-4xl text-primary-600 sm:text-5xl lg:text-6xl"
                />
              </div>

              <div className="min-w-0">
                <h2 className="text-balance text-2xl font-bold leading-tight text-text-primary sm:text-3xl lg:text-4xl">
                  {content.title}
                </h2>

                <p className="mt-3 max-w-2xl text-pretty text-sm leading-6 text-text-secondary sm:text-base sm:leading-7 lg:text-lg">
                  {content.description}
                </p>
              </div>
            </div>

            <Link
              to={content.buttonLink}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-500 px-5 py-3 text-sm font-semibold text-common-white transition hover:bg-primary-600 sm:w-auto"
            >
              {content.buttonText}
              <Icon icon={ICONS.rightArrow} className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GetStartedSection;
