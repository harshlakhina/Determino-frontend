import type { PrivacyPolicySectionProps } from "../types";

function PrivacyPolicySection({
  id,
  number,
  title,
  paragraphs = [],
  subsections = [],
  children,
}: PrivacyPolicySectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 space-y-3"
    >
      <h2
        id={`${id}-heading`}
        className="text-lg font-bold leading-7 text-text-primary sm:text-xl"
      >
        <span className="mr-2">{number}.</span>
        {title}
      </h2>

      {paragraphs.length > 0 && (
        <div className="space-y-2 text-sm leading-6 text-neutral-700">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      )}

      {subsections.length > 0 && (
        <div className="space-y-4">
          {subsections.map((subsection, index) => (
            <div key={`${id}-${index}`} className="space-y-1">
              <h3 className="text-sm font-semibold leading-6 text-primary-700">
                {number}.{index + 1} {subsection.title}
              </h3>

              <div className="text-sm leading-6 text-neutral-700">
                {subsection.content}
              </div>
            </div>
          ))}
        </div>
      )}

      {children}
    </section>
  );
}

export default PrivacyPolicySection;
