import { IMAGES } from "@/common/constants/images";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import colors from "@/common/theme/colors";
import { Icon } from "@iconify/react";
import type { CSSProperties } from "react";

export default function CommunitySection() {
  const community = STRINGS.landingPage.community;

  return (
    <section className="overflow-hidden bg-background-primary px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 md:gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <div className="order-1 flex w-full justify-center lg:justify-start">
          <img
            src={IMAGES.communtiy}
            alt={community.imageAlt || community.imageAltFallback}
            className="
              h-auto
              w-full
              max-w-[520px]
              object-contain
              sm:max-w-[580px]
              lg:max-w-none
            "
          />
        </div>

        {/* Content */}
        <div className="order-2 mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">
          <span className="inline-flex rounded-full bg-primary-100 px-3 py-1.5 text-xs font-semibold text-primary-600 sm:px-4 sm:py-2 sm:text-sm">
            {community.badge}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.03em] text-text-primary sm:mt-5 sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[58px]">
            {community.title}{" "}
            <span className="block text-primary-600 sm:inline lg:block">
              {community.highlight}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-text-secondary sm:mt-6 sm:text-base md:text-lg md:leading-8 lg:mx-0">
            {community.description}
          </p>

          <ul className="mx-auto mt-6 max-w-lg space-y-4 text-left sm:mt-8 sm:space-y-5 lg:mx-0">
            {community.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-sm font-semibold leading-6 text-neutral-800 sm:gap-4 sm:text-base"
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-primary-600 shadow-[var(--community-check-shadow)]"
                  style={
                    {
                      "--community-check-shadow": `0 5px 14px ${colors.shadow.lg}`,
                    } as CSSProperties
                  }
                >
                  <Icon
                    icon={ICONS.checkRounded}
                    className="text-[14px] text-common-white"
                  />
                </span>

                <span className="min-w-0">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
