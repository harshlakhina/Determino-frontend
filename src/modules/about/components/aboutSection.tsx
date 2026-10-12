import type { AboutSectionProps } from "../types";

export default function AboutSection({
  title,
  description,
  children,
  light = false,
}: AboutSectionProps) {
  return (
    <section
      className={`border-b border-border-default py-12 sm:py-16 lg:py-[72px] ${
        light ? "bg-background-secondary" : "bg-background-primary"
      }`}
    >
      <div className="mx-auto max-w-[1000px] px-6">
        {(title || description) && (
          <div className="mb-10 max-w-[700px]">
            {title && (
              <h2 className="mb-3 text-[24px] font-bold leading-tight tracking-tight text-text-primary sm:text-[28px]">
                {title}
              </h2>
            )}

            {description && (
              <p className="text-base leading-relaxed text-text-secondary">
                {description}
              </p>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
