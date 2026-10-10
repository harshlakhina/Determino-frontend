import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";
import { ROUTES } from "../constants/routes";
import { useNavigate } from "react-router-dom";

function ProtectedHeader() {
  const navigate = useNavigate();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/40 bg-background/70 px-4 py-3 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src={IMAGES.logo}
            alt={STRINGS.app.name}
            className="h-10 w-8 rounded-xl object-cover"
          />

          <p className="text-lg font-bold text-text-primary">
            {STRINGS.app.name}
          </p>
        </div>

        <div className="flex">
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition hover:bg-primary-50"
          >
            <Icon icon={ICONS.notification} className="text-xl" />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
          </button>

          <button
            type="button"
            onClick={() => navigate(ROUTES.messages)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition hover:bg-primary-50"
          >
            <Icon icon={ICONS.message} className="text-xl" />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default ProtectedHeader;
