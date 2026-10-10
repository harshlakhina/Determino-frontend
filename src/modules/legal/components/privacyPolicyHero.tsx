import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";

function PrivacyPolicyHero() {
  const lastUpdated = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="relative isolate overflow-hidden border-b border-primary-100 bg-gradient-to-r from-primary-50 via-neutral-50 to-accent-50">
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 -z-10 h-96 w-96 rounded-full border-[80px] border-primary-100/50"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-28 -z-10 h-72 w-72 rounded-full border-[60px] border-accent-100/40"
      />

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
        <div className="mx-auto max-w-3xl lg:ml-[22%] lg:mr-0">
          <span className="inline-flex items-center rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
            {STRINGS.legal.privacyPolicy}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            {STRINGS.legal.privacyPolicy}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-700 sm:text-base sm:leading-7">
            Your privacy matters to us. This Privacy Policy explains what
            information we collect, how we use it, how it may be shared, and the
            choices available to you when using Determino.
          </p>

          <div className="mt-5 flex items-center gap-2 text-xs font-medium text-neutral-700 sm:text-sm">
            <Icon
              icon={ICONS.calendar}
              className="h-4 w-4 shrink-0 text-neutral-600"
              aria-hidden="true"
            />

            <span className="font-semibold">Last Updated:</span>
            <time dateTime={new Date().toISOString().slice(0, 10)}>
              {lastUpdated}
            </time>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PrivacyPolicyHero;
