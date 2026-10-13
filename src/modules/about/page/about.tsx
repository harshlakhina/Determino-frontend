import AboutHero from "../components/aboutHero";
import AboutSection from "../components/aboutSection";
import AboutFeatures from "../components/aboutFeatures";
import AboutPrinciples from "../components/aboutPrinciples";
import AboutCta from "../components/aboutCta";
import { STRINGS } from "@/common/constants/string";
import SEO from "@/common/components/seo";

export default function AboutPage() {
  const about = STRINGS.about;

  return (
    <>
      <SEO
        title="About Determino | Our Mission and Community"
        description="Learn about Determino, our mission to help aspirants prepare smarter, connect with peers, and achieve their goals together."
        path="/about"
      />
      <main className="min-h-screen bg-background-primary">
        <AboutHero />

        <AboutSection title={about.whyTitle}>
          <div className="flex max-w-[760px] flex-col gap-5">
            {about.whyParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.7] text-text-secondary"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </AboutSection>

        <AboutFeatures />

        <AboutSection title={about.journeyTitle}>
          <div className="flex max-w-[760px] flex-col gap-5">
            {about.journeyParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.7] text-text-secondary"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </AboutSection>

        <AboutPrinciples />

        <AboutCta />
      </main>
    </>
  );
}
