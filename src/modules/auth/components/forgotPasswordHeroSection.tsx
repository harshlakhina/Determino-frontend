import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";

const getFeatureIcon = (icon: string) => {
  switch (icon) {
    case "shield":
      return ICONS.shield;
    case "lightning":
      return ICONS.lightning;
    case "trophy":
      return ICONS.trophy;
    default:
      return ICONS.star;
  }
};

function ForgotPasswordHeroSection() {
  const content = STRINGS.auth.forgotPassword.hero;

  return (
    <aside className="relative hidden overflow-hidden bg-gradient-to-br from-background-card via-primary-50/60 to-primary-100/70 p-10 lg:flex lg:min-h-[760px] lg:flex-col lg:justify-center xl:p-14">
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary-200/30 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-primary-300/20 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-background-card/80 px-4 py-2 text-sm font-medium text-primary-700 shadow-sm backdrop-blur">
          <Icon icon={ICONS.star} className="h-4 w-4" />
          {content.badge}
        </div>

        <h1 className="max-w-lg text-4xl font-bold leading-[1.15] tracking-tight text-text-primary xl:text-5xl">
          {content.titleLine1}
          <br />
          {content.titleLine2}
          <br />

          <span className="bg-gradient-to-r from-primary-700 to-primary-500 bg-clip-text text-transparent">
            {content.titleHighlight}
          </span>
        </h1>

        <p className="mt-5 max-w-md text-base leading-7 text-text-secondary">
          {content.description}
        </p>

        <div className="my-8 flex justify-center">
          <img
            src={IMAGES.signUp}
            alt={content.imageAlt}
            className="h-[245px] w-full max-w-md object-contain xl:h-[280px]"
          />
        </div>

        <div className="grid gap-3 xl:grid-cols-3">
          {content.features.map((feature) => (
            <article
              key={feature.id}
              className="rounded-2xl border border-common-white/80 bg-background-card/75 p-4 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-lg text-primary-700">
                <Icon icon={getFeatureIcon(feature.icon)} />{" "}
              </div>

              <h2 className="text-sm font-semibold text-text-primary">
                {feature.title}
              </h2>

              <p className="mt-1 text-xs leading-5 text-text-secondary">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default ForgotPasswordHeroSection;
