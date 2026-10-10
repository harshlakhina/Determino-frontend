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
    <aside className="relative hidden overflow-hidden bg-[#f4f3ff] lg:flex lg:min-h-[680px] lg:flex-col">
      <div className="flex h-full flex-1 flex-col px-10 py-8 xl:px-12 xl:py-9">
        {/* Heading */}
        <div className="shrink-0">
          <h1 className="max-w-[600px] text-[42px] font-bold leading-[1.06] tracking-[-0.04em] text-[#111550] xl:text-[46px]">
            {content.titleLine1}
            <br />
            {content.titleLine2}{" "}
            <span className="relative inline-block bg-gradient-to-r from-[#6547e8] to-[#5944d8] bg-clip-text text-transparent">
              {content.titleHighlight}

              <svg
                className="pointer-events-none absolute -bottom-2.5 left-0 h-[10px] w-full"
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

          <p className="mt-6 max-w-[500px] text-[14px] leading-7 text-[#626786] xl:text-[15px]">
            {content.description}
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 flex w-full max-w-[600px] shrink-0">
          {content.features.map((feature, index) => (
            <div
              key={feature.id}
              className={`flex flex-1 items-start ${
                index === 0
                  ? "pr-6"
                  : "border-l border-[#deddf2] pl-6"
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e9e7ff] text-[#6048df]">
                <Icon
                  icon={featureIconByName[feature.icon]}
                  className="h-[18px] w-[18px]"
                />
              </div>

              <div className="ml-3">
                <h2 className="whitespace-nowrap text-[13px] font-semibold leading-5 text-[#17194f] xl:text-sm">
                  {feature.title}
                </h2>

                <p className="mt-0.5 whitespace-nowrap text-[10px] leading-4 text-[#777b98] xl:text-[11px]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Illustration with decorative curved background */}
        <div className="relative mt-auto flex min-h-[280px] flex-1 items-end justify-center overflow-hidden">
          {/* Large soft purple oval */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-1/2 h-[260px] w-[115%] -translate-x-1/2 rounded-[50%] bg-gradient-to-b from-[#e5e2ff] via-[#eceaff] to-[#f4f3ff] xl:h-[300px]"
          />

          {/* Inner decorative curve */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-1/2 h-[220px] w-[100%] -translate-x-1/2 rounded-[50%] border border-white/60 bg-[#e8e5ff]/40 xl:h-[250px]"
          />

          {/* Illustration */}
          <img
            src={IMAGES.login}
            alt={content.imageAlt}
            className="relative z-10 h-full max-h-[360px] w-full max-w-[600px] object-contain object-bottom xl:max-h-[390px] xl:max-w-[630px]"
          />
        </div>

        {/* Bottom tagline */}
        <div className="shrink-0 pt-2 text-center">
          <p className="text-[11px] italic tracking-wide text-[#8588c3] xl:text-xs">
            Real People&nbsp; × &nbsp;Real Guidance&nbsp; × &nbsp;Real Progress
          </p>

          <div className="mx-auto mt-1.5 h-[2px] w-20 bg-[#aaa8e4]" />
        </div>
      </div>
    </aside>
  );
}

export default LoginHeroSection;
