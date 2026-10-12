import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { PRIVACY_POLICY_SECTIONS } from "./privacyPolicyData";

function PrivacyPolicySidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!location.hash) return;
    const activeElement = document.getElementById(
      `privacy-nav-${location.hash.slice(1)}`,
    );
    activeElement?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [location.hash]);

  const handleSectionClick = (sectionId: string) => {
    navigate(
      {
        pathname: location.pathname,
        search: location.search,
        hash: `#${sectionId}`,
      },
      { preventScrollReset: true },
    );

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <aside className="min-h-0">
      <nav
        aria-label="Privacy Policy contents"
        className="min-h-0 max-h-[300px] overflow-y-auto pr-2 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-neutral-300 sm:max-h-[360px] lg:max-h-[calc(100vh-8rem)]"
      >
        <ol className="space-y-1">
          {PRIVACY_POLICY_SECTIONS.map((section, index) => {
            const isActive = location.hash === `#${section.id}`;

            return (
              <li key={section.id} id={`privacy-nav-${section.id}`}>
                <button
                  type="button"
                  onClick={() => handleSectionClick(section.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left text-xs leading-5 transition-colors sm:text-sm ${
                    isActive
                      ? "bg-primary-50 font-medium text-primary-700"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-primary-700"
                  }`}
                >
                  <span className="w-4 shrink-0 text-right">{index + 1}.</span>

                  <span className="min-w-0">{section.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}

export default PrivacyPolicySidebar;
