import SEO from "@/common/components/seo";
import PrivacyPolicyHero from "../components/privacyPolicyHero";
import PrivacyPolicyLayout from "../components/privacyPolicyLayout";

function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy | Determino"
        description="Read Determino's Privacy Policy to understand how we collect, use, protect, and manage your personal information."
        path="/privacy-policy"
      />
      <div className="min-h-screen bg-white">
        <PrivacyPolicyHero />
        <PrivacyPolicyLayout />
      </div>
    </>
  );
}

export default PrivacyPolicyPage;
