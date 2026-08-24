import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useState } from "react";

import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";
import { ROUTES } from "@/common/constants/routes";
import { ICONS } from "@/common/constants/icons";

import Drawer from "../drawer";

const { navbar } = STRINGS;

const navigationLinks = [
  {
    label: navbar.features,
    path: ROUTES.features,
  },
  {
    label: navbar.about,
    path: ROUTES.about,
  },
];

function PublicHeader() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-common-white/20 bg-common-white/60 backdrop-blur-xl shadow-lg shadow-common-black/5 supports-[backdrop-filter]:bg-common-white/50">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 py-2">
        {/* Logo */}
        <Link to={ROUTES.landing} className="flex items-center gap-2">
          <img
            src={IMAGES.logo}
            alt={navbar.logoAlt}
            className="h-10 w-8 rounded-xl object-cover"
          />

          <p className="text-lg font-bold text-text-primary">
            {STRINGS.app.name}
          </p>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex lg:gap-14">
          {navigationLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="font-medium text-neutral-700 transition-colors duration-200 hover:text-neutral-900 hover:underline"
            >
              {link.label}
            </Link>
          ))}

          <Link
            to={ROUTES.login}
            className="rounded-xl border border-primary-500/70 bg-primary-500/10 px-5 py-2 font-semibold text-primary-600 backdrop-blur-md transition-all duration-200 hover:bg-primary-500 hover:text-common-white"
          >
            {navbar.signIn}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={navbar.openMenuAriaLabel}
          className="rounded-lg p-2 transition hover:bg-common-white/50 md:hidden"
          onClick={() => setIsDrawerOpen(true)}
        >
          <Icon icon={ICONS.hamburger} width={24} height={24} />
        </button>
      </div>

      {/* Mobile Drawer */}
      {isDrawerOpen && (
        <Drawer
          isOpen={isDrawerOpen}
          onClose={closeDrawer}
          title={STRINGS.app.name}
          footer={
            <Link
              to={ROUTES.login}
              onClick={closeDrawer}
              className="block w-full rounded-xl bg-primary-500 px-4 py-3 text-center font-semibold text-common-white transition hover:bg-primary-600"
            >
              {navbar.signIn}
            </Link>
          }
        >
          <nav className="flex flex-col gap-2 px-5 py-6">
            {navigationLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                onClick={closeDrawer}
                className="rounded-xl px-4 py-3 text-base font-medium text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-900"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </Drawer>
      )}
    </header>
  );
}

export default PublicHeader;
