import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";

function ConnectHeader() {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left */}
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={IMAGES.logo}
            // alt={navbar.logoAlt}
            className="h-10 w-8 rounded-xl object-cover"
          />

          <p className="text-lg font-bold text-text-primary">
            {STRINGS.app.name}
          </p>
        </div>

        {/* Right */}
        <div className="flex">
          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-[#F5F3FF] hover:text-[#5746DF]"
            aria-label="Notifications"
          >
            <Icon icon={ICONS.notification} className="text-xl" />
          </button>
          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-[#F5F3FF] hover:text-[#5746DF]"
            aria-label="Notifications"
          >
            <Icon icon={ICONS.message} className="text-xl" />
          </button>

          <div className="flex items-center gap-3">
            {/* Avatar */}
            {/* <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
                <img
                  // src="/images/profile.jpg"
                  alt="Agam Sidana"
                  className="h-full w-full object-cover"
                />
              </div> */}

            {/* User Info */}
            <div className="hidden leading-tight sm:block">
              <p className="text-sm font-semibold text-[#182235]">
                Agam Sidana
              </p>

              <p className="mt-1 text-xs font-medium text-[#7A8494]">
                Aspirant
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default ConnectHeader;
