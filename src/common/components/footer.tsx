import { Icon } from "@iconify/react";
import type { CSSProperties } from "react";
import { STRINGS } from "../constants/string";
import { IMAGES } from "../constants/images";
import colors from "../theme/colors";

function Footer() {
  const { app, footer, navbar } = STRINGS;

  return (
    <footer className="border-t border-border-light bg-primary-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_2fr] lg:gap-20">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="/"
              aria-label={`${app.name} ${footer.brandAriaLabel}`}
              className="inline-flex items-center gap-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-border-focus focus:ring-offset-4"
            >
              <img
                src={IMAGES.logo}
                alt={navbar.logoAlt}
                className="h-12 w-12 rounded-xl object-cover"
              />

              <div className="flex min-w-0 flex-col">
                <span className="truncate text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                  {app.name}
                </span>

                <span className="text-[11px] font-medium text-text-secondary sm:text-xs">
                  {footer.tagline}
                </span>
              </div>
            </a>

            <p className="mt-5 max-w-xs text-sm font-medium leading-6 text-text-secondary sm:mt-6 sm:leading-7">
              {footer.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              {footer.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-background-secondary text-primary-600 transition duration-200 hover:-translate-y-1 hover:border-primary-600 hover:bg-primary-600 hover:text-common-white hover:shadow-[var(--footer-social-shadow)] focus:outline-none focus:ring-2 focus:ring-border-focus focus:ring-offset-2 sm:h-10 sm:w-10"
                  style={
                    {
                      "--footer-social-shadow": `0 8px 20px ${colors.shadow.lg}`,
                    } as CSSProperties
                  }
                >
                  <Icon icon={social.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav
            aria-label={footer.ariaLabel}
            className="grid grid-cols-1 gap-x-6 gap-y-8 min-[400px]:grid-cols-2 sm:grid-cols-3 sm:gap-10"
          >
            {footer.sections.map((section) => (
              <div key={section.id} className="min-w-0">
                <h2 className="text-sm font-bold">
                  {section.title}
                </h2>

                <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
                  {section.links.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        className="inline-block break-words text-sm font-medium leading-6 text-text-secondary transition hover:text-primary-600 focus:outline-none focus:text-primary-600"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
