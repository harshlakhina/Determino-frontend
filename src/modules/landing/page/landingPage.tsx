import GetStartedSection from "../components/getStartedSection";
import CommunitySection from "../components/communitySection";
import FeaturesSection from "../components/featureSection";
import HeroSection from "../components/heroSection";

function LandingPage() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-10">
      <HeroSection />
      <FeaturesSection />
      <CommunitySection />
      <GetStartedSection />
    </section>
  );
}

export default LandingPage;
