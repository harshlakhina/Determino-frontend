import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { TERMS_OF_SERVICE_SECTIONS } from "./termsOfServiceData";

function TermsOfServiceSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!location.hash) return;
    const activeElement = document.getElementById(
      `tos-nav-${location.hash.slice(1)}`,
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
    <aside className="flex max-h-[380px] sm:max-h-[460px] lg:max-h-[calc(100vh-7.5rem)] flex-col rounded-xl border border-neutral-200 bg-white p-2 shadow-sm">
      <h2 className="shrink-0 px-3 pb-2.5 pt-2 text-sm font-bold text-text-primary sm:text-base">
        Table of Contents
      </h2>

      <nav
        aria-label="Terms of Service contents"
        className="min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-neutral-300"
      >
        <ol className="space-y-1">
          {TERMS_OF_SERVICE_SECTIONS.map((section, index) => {
            const isActive = location.hash === `#${section.id}`;

            return (
              <li key={section.id} id={`tos-nav-${section.id}`}>
                <button
                  type="button"
                  onClick={() => handleSectionClick(section.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left text-xs leading-5 transition-colors sm:text-sm ${
                    isActive
                      ? "bg-primary-50 font-medium text-primary-700"
                      : "text-neutral-600 hover:bg-neutral-50 hover:text-primary-700"
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 top-0 w-1 rounded-full bg-primary-600"
                    />
                  )}

                  <span className="w-3 shrink-0 text-right">{index + 1}</span>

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

export default TermsOfServiceSidebar;
