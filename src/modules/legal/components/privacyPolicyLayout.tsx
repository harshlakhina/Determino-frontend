import PrivacyPolicySidebar from "./privacyPolicySidebar";
import PrivacyPolicyContent from "./privacyPolicyContent";

function PrivacyPolicyLayout() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-9 lg:px-12 lg:py-10">
      {/* Table of Contents */}
      <div className="min-w-0 lg:border-r lg:border-neutral-200 lg:pr-6">
        <div className="lg:sticky lg:top-24">
          <div className="mb-3 lg:hidden">
            <h2 className="text-sm font-semibold text-text-primary">
              On this page
            </h2>
          </div>

          <PrivacyPolicySidebar />
        </div>
      </div>

      {/* Policy Content */}
      <main className="min-w-0">
        <PrivacyPolicyContent />
      </main>
    </div>
  );
}

export default PrivacyPolicyLayout;
