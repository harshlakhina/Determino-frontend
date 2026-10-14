import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";

function MessageHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 shrink-0 items-center justify-between border-b border-border-light/50 bg-background-primary/70 px-3 backdrop-blur-xl sm:h-16 sm:px-4">
      {" "}
      {/* Logo */}
      <div className="flex min-w-0 items-center gap-2">
        <img
          src={IMAGES.logo}
          className="h-9 w-7 shrink-0 rounded-lg object-cover sm:h-10 sm:w-8 sm:rounded-xl"
          alt={STRINGS.app.name}
        />

        <p className="truncate text-base font-bold text-text-primary sm:text-lg">
          {STRINGS.app.name}
        </p>
      </div>
      {/* Notification */}
      <div className="shrink-0">
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-full text-text-primary transition hover:bg-primary-50 sm:h-10 sm:w-10"
          aria-label="Notifications"
        >
          <Icon icon={ICONS.notification} className="text-lg sm:text-xl" />

          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary-600 sm:right-2 sm:top-2" />
        </button>
      </div>
    </header>
  );
}

export default MessageHeader;
