import SEO from "@/common/components/seo";
import TermsOfServiceContent from "../components/termsOfServiceContent";
import TermsOfServiceSidebar from "../components/termsOfServiceSidebar";

function TermsOfServicePage() {
  return (
    <>
      <SEO
        title="Terms of Service | Determino"
        description="Read Determino's Terms of Service to understand the terms and conditions for using our platform, features, and community."
        path="/terms-of-service"
      />
      <main className="min-h-screen bg-neutral-50 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-7">
          {/* Left Sidebar */}
          <div className="min-w-0 lg:sticky lg:top-24">
            <TermsOfServiceSidebar />
          </div>

          {/* Main Content */}
          <div className="min-w-0">
            <TermsOfServiceContent />
          </div>
        </div>
      </main>
    </>
  );
}

export default TermsOfServicePage;
