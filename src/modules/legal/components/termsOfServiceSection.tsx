import type { TermsOfServiceSectionProps } from "../types";

function TermsOfServiceSection({
  id,
  number,
  title,
  children,
}: TermsOfServiceSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <div className="flex items-start gap-4 sm:gap-5">
        {/* Number Badge */}
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-50 text-base font-bold text-primary-700 sm:h-10 sm:w-10 sm:text-lg"
        >
          {number}
        </span>

        {/* Section Content */}
        <div className="min-w-0 flex-1">
          <h2
            id={`${id}-heading`}
            className="text-base font-bold leading-6 text-text-primary sm:text-lg sm:leading-7"
          >
            {title}
          </h2>

          <div className="mt-2 space-y-3 text-sm leading-6 text-neutral-600">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TermsOfServiceSection;
