import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";

function ConnectHeader() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img src={IMAGES.logo} className="h-10 w-8 rounded-xl object-cover" />

        <p className="text-lg font-bold text-text-primary">
          {STRINGS.app.name}
        </p>
      </div>

      <div className="flex">
        <button
          type="button"
          aria-label={STRINGS.connect.header.notificationsAriaLabel}
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition hover:bg-primary-50"
        >
          <Icon icon={ICONS.notification} className="text-xl" />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
        </button>

        <button
          type="button"
          aria-label={STRINGS.connect.header.messageAriaLabel}
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition hover:bg-primary-50"
        >
          <Icon icon={ICONS.message} className="text-xl" />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
        </button>

        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
            {/* Profile Avatar Placeholder */}
          </div>

          {/* User Info */}
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold text-text-primary">
              {STRINGS.connect.header.userName}
            </p>

            <p className="mt-1 text-xs font-medium text-text-secondary">
              {STRINGS.connect.header.userRole}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default ConnectHeader;
