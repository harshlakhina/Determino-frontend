import { Link } from "react-router-dom";
import { ROUTES } from "@/common/constants/routes";
import { STRINGS } from "@/common/constants/string";

export default function AboutCta() {
  const about = STRINGS.about;

  return (
    <section className="bg-background-primary px-6 py-16 text-center sm:py-20 lg:py-[88px]">
      <div className="mx-auto flex max-w-[700px] flex-col items-center gap-5">
        <h2 className="text-[26px] font-bold leading-tight tracking-tight text-text-primary sm:text-[32px]">
          {about.ctaTitle}
        </h2>

        <p className="mb-2 max-w-[600px] text-base leading-relaxed text-text-secondary">
          {about.ctaDescription}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link
            to={ROUTES.landing}
            className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-6 py-3 text-[15px] font-semibold text-common-white transition-colors hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            {about.explore}
          </Link>

          <Link
            to={ROUTES.contact}
            className="text-[15px] font-medium text-text-secondary transition-colors hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
          >
            {about.contactSupport} →
          </Link>
        </div>
      </div>
    </section>
  );
}
