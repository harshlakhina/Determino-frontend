import { STRINGS } from "@/common/constants/string";
import AboutSection from "./aboutSection";
import FeatureCard from "./featureCard";

export default function AboutFeatures() {
  const about = STRINGS.about;

  return (
    <AboutSection
      title={about.featuresTitle}
      description={about.featuresDescription}
      light
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {about.features.map((feature, index) => (
          <FeatureCard
            key={feature.icon}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
            fullWidth={index === about.features.length - 1}
          />
        ))}
      </div>
    </AboutSection>
  );
}
