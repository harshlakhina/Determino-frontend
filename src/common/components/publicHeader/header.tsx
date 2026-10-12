import { Link } from "react-router-dom";

import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";
import { ROUTES } from "@/common/constants/routes";

const { navbar } = STRINGS;

function PublicHeader() {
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
          <Link
            to={ROUTES.login}
            className="rounded-xl border border-primary-500/70 bg-primary-500/10 px-5 py-2 font-semibold text-primary-600 backdrop-blur-md transition-all duration-200 hover:bg-primary-500 hover:text-common-white"
          >
            {navbar.signIn}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default PublicHeader;
