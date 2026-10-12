import { STRINGS } from "@/common/constants/string";

export default function AboutHero() {
  const about = STRINGS.about;

  return (
    <section className="border-b border-border-default bg-background-primary px-6 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto flex max-w-[900px] flex-col items-center gap-5 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-primary-600">
          {about.eyebrow}
        </span>

        <h1 className="max-w-[760px] text-[32px] font-bold leading-[1.15] tracking-tight text-text-primary sm:text-[38px] lg:text-[44px]">
          {about.heroTitle}
        </h1>

        <p className="max-w-[740px] text-base leading-relaxed text-text-secondary sm:text-lg">
          {about.heroDescription}
        </p>

        <p className="mt-1 text-sm font-semibold tracking-wide text-primary-600">
          {about.tagline}
        </p>
      </div>
    </section>
  );
}
