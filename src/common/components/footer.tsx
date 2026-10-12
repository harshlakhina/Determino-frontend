import { STRINGS } from "../constants/string";
import { IMAGES } from "../constants/images";
import { Link } from "react-router-dom";

function Footer() {
  const { app, footer, navbar } = STRINGS;

  return (
    <footer className="border-t border-border-light bg-primary-50">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-8 py-10 sm:py-12 lg:grid-cols-[1.15fr_0.9fr_1.15fr] lg:gap-12 lg:py-14">
          {/* Brand */}
          <div className="min-w-0">
            <a
              href="/"
              aria-label={`${app.name} ${footer.brandAriaLabel}`}
              className="inline-flex items-center gap-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-border-focus focus:ring-offset-2"
            >
              <img
                src={IMAGES.logo}
                alt={navbar.logoAlt}
                className="h-11 w-11 shrink-0 rounded-xl object-cover"
              />

              <div className="flex min-w-0 flex-col">
                <span className="text-2xl font-bold tracking-tight text-text-primary">
                  {app.name}
                </span>

                <span className="text-sm font-medium text-primary-600">
                  {footer.tagline}
                </span>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-base leading-6 text-text-secondary">
              {footer.description}
            </p>
          </div>

          {/* About Links */}
          <nav aria-label={footer.ariaLabel}>
            <h2 className="text-base font-bold text-text-primary">
              {footer.sectionTitle}
            </h2>

            <ul className="mt-5 space-y-4">
              {footer.links.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.href}
                    className="text-base text-text-secondary transition-colors hover:text-primary-600 focus:outline-none focus:text-primary-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Community Message */}
          <div className="h-fit border-l-[3px] border-primary-600 pl-5 sm:pl-6">
            <h2 className="text-base font-semibold leading-6 text-text-primary">
              {footer.messageTitle}
            </h2>

            <p className="mt-3 text-base leading-6 text-text-secondary">
              {footer.messageDescription}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-3 border-t border-border-light py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-text-secondary">
            © {new Date().getFullYear()} {app.name}
          </p>

          <p className="text-base text-text-secondary">{footer.bottomText}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
