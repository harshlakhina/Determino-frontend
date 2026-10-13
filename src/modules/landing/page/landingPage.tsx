import GetStartedSection from "../components/getStartedSection";
import CommunitySection from "../components/communitySection";
import FeaturesSection from "../components/featureSection";
import HeroSection from "../components/heroSection";
import SEO from "@/common/components/seo";

function LandingPage() {
  return (
    <>
      <SEO
        title="Determino - Grow Your Determination Together"
        description="Prepare smarter with Determino. Connect with aspirants, join study circles, track your progress, and achieve your goals together."
        path="/"
      />
      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-10">
        <HeroSection />
        <FeaturesSection />
        <CommunitySection />
        <GetStartedSection />
      </section>
    </>
  );
}

export default LandingPage;
