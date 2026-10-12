import { STRINGS } from "@/common/constants/string";
import AboutSection from "./aboutSection";

export default function AboutPrinciples() {
  const about = STRINGS.about;

  return (
    <AboutSection title={about.principlesTitle} light>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
        {about.principles.map((principle) => (
          <article key={principle.title} className="flex flex-col gap-2">
            <h3 className="text-base font-semibold text-text-primary">
              {principle.title}
            </h3>

            <p className="text-sm leading-relaxed text-text-secondary">
              {principle.description}
            </p>
          </article>
        ))}
      </div>
    </AboutSection>
  );
}
