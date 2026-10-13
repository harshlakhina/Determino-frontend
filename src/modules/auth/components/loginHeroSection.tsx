import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { Icon } from "@iconify/react";
import type { LoginHeroSectionProps } from "../types";

const featureIconByName: Record<string, string> = {
  shield: ICONS.shield,
  lightning: ICONS.lightning,
  trophy: ICONS.trophy,
};

function LoginHeroSection({ content }: LoginHeroSectionProps) {
  return (
    <aside className="relative hidden overflow-hidden bg-[#f4f3ff] lg:flex lg:flex-col">
      <div className="flex min-h-[680px] flex-1 flex-col px-7 py-7 xl:px-10 xl:py-9 2xl:px-12">
        {/* Heading */}
        <div className="shrink-0">
          <h1 className="max-w-[600px] text-[clamp(32px,2.7vw,46px)] font-bold leading-[1.08] tracking-[-0.04em] text-[#111550]">
            {content.titleLine1}
            <br />
            {content.titleLine2}{" "}
            <span className="relative inline-block bg-gradient-to-r from-[#6547e8] to-[#5944d8] bg-clip-text text-transparent">
              {content.titleHighlight}

              <svg
                className="pointer-events-none absolute -bottom-2 left-0 h-2.5 w-full"
                viewBox="0 0 260 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 7C25 13 45 13 67 7C89 1 109 1 131 7C153 13 173 13 195 7C217 1 237 1 257 6"
                  stroke="#6547e8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-4 max-w-[500px] text-sm leading-6 text-[#626786] xl:mt-5 xl:text-[15px] xl:leading-7">
            {content.description}
          </p>
        </div>

        {/* Features */}
        <div className="mt-6 flex w-full max-w-[600px] shrink-0 xl:mt-8">
          {content.features.map((feature, index) => (
            <div
              key={feature.id}
              className={`flex min-w-0 flex-1 items-start gap-2.5 ${
                index === 0
                  ? "pr-3 xl:pr-5"
                  : "border-l border-[#deddf2] pl-3 xl:pl-5"
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e9e7ff] text-[#6048df] xl:h-10 xl:w-10">
                <Icon
                  icon={featureIconByName[feature.icon]}
                  className="h-[18px] w-[18px]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="text-xs font-semibold leading-5 text-[#17194f] xl:text-sm">
                  {feature.title}
                </h2>

                <p className="mt-0.5 text-[10px] leading-4 text-[#777b98] xl:text-[11px]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Illustration */}
        <div className="relative mt-auto flex min-h-[220px] flex-1 items-end justify-center overflow-hidden xl:min-h-[260px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 h-[220px] w-[115%] -translate-x-1/2 rounded-[50%] bg-gradient-to-b from-[#e5e2ff] via-[#eceaff] to-[#f4f3ff] xl:bottom-8 xl:h-[280px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-1/2 h-[185px] w-full -translate-x-1/2 rounded-[50%] border border-white/60 bg-[#e8e5ff]/40 xl:bottom-10 xl:h-[230px]"
          />

          <img
            src={IMAGES.login}
            alt={content.imageAlt}
            className="relative z-10 h-auto max-h-[300px] w-full max-w-[520px] object-contain object-bottom xl:max-h-[360px] xl:max-w-[600px]"
          />
        </div>

        {/* Bottom Tagline */}
        <div className="shrink-0 pt-2 text-center">
          <p className="text-[10px] italic tracking-wide text-[#8588c3] xl:text-xs">
            Real People&nbsp; × &nbsp;Real Guidance&nbsp; × &nbsp;Real Progress
          </p>

          <div className="mx-auto mt-1.5 h-[2px] w-20 bg-[#aaa8e4]" />
        </div>
      </div>
    </aside>
  );
}

export default LoginHeroSection;
