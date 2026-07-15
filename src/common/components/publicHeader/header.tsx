import { Link } from "react-router-dom";

import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";
import { ROUTES } from "@/common/constants/routes";
import { Icon } from "@iconify/react";
import { useState } from "react";
import Drawer from "../drawer";

const navigationLinks = [
  {
    label: "Features",
    path: "features",
  },

  {
    label: "About",
    path: "about",
  },
];

function PublicHeader() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="flex items-center justify-between px-2 pr-6">
        <Link to={ROUTES.landing} className="flex items-center gap-2">
          <img
            src={IMAGES.logo}
            alt="Determino logo"
            className="h-12 w-10 rounded-xl object-cover"
          />

          <p className="text-xl font-bold">{STRINGS.name}</p>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-14">
          {navigationLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="text-neutral-700 hover:underline hover:text-neutral-900"
            >
              {link.label}
            </Link>
          ))}

          <Link
            to={ROUTES.login}
            className="font-semibold text-primary-500  hover:text-primary-500 border-2 px-4 py-1 rounded-lg"
          >
            Sign In
          </Link>
        </nav>

        <button className="md:hidden" onClick={() => setIsDrawerOpen(true)}>
          <Icon icon="quill:hamburger" width={24} height={24} />
        </button>
      </div>
      {isDrawerOpen && (
        <Drawer
          isOpen={isDrawerOpen}
          onClose={closeDrawer}
          title={STRINGS.name}
          footer={
            <Link
              to={ROUTES.login}
              onClick={closeDrawer}
              className="block w-full rounded-xl bg-primary-500 px-4 py-3 text-center font-semibold text-white transition hover:bg-primary-600"
            >
              Sign In
            </Link>
          }
        >
          <nav className="flex flex-col gap-2 px-5 py-6">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.path}
                onClick={closeDrawer}
                className="rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </Drawer>
      )}
    </header>
  );
}

export default PublicHeader;
