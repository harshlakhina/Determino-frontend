import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";

const homeStrings = STRINGS.home.header;

function HomeHeader() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img src={IMAGES.logo} className="h-10 w-8 rounded-xl object-cover" />

        <p className="text-lg font-bold text-text-primary">
          {STRINGS.app.name}
        </p>
      </div>

      <button
        type="button"
        aria-label={homeStrings.notificationsAriaLabel}
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition hover:bg-primary-50"
      >
        <Icon icon={ICONS.notification} className="text-xl" />

        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
      </button>
    </header>
  );
}

export default HomeHeader;
