import { Icon } from "@iconify/react";
import { NavLink } from "react-router-dom";

import { ROUTES } from "@/common/constants/routes";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";

const navigationItems = [
  {
    label: STRINGS.bottomNavigation.home,
    path: ROUTES.home,
    icon: ICONS.home,
  },
  {
    label: STRINGS.bottomNavigation.connect,
    path: ROUTES.connect,
    icon: ICONS.usersGroupDuotone,
  },
  {
    label: STRINGS.bottomNavigation.discover,
    path: ROUTES.discover,
    icon: ICONS.discover,
  },
  {
    label: STRINGS.bottomNavigation.profile,
    path: ROUTES.profile,
    icon: ICONS.userRoundedDuotone,
  },
];

function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border-light bg-background-card/95 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_30px_rgba(30,20,70,0.08)] backdrop-blur-xl">
      <div className="mx-auto grid max-w-3xl grid-cols-4">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium transition ${
                isActive
                  ? "text-primary-600"
                  : "text-text-secondary hover:text-primary-600"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  icon={item.icon}
                  className={`text-xl transition-transform ${
                    isActive ? "scale-110" : ""
                  }`}
                />

                <span>{item.label}</span>

                {isActive && (
                  <span className="absolute -bottom-2 h-1 w-8 rounded-full bg-primary-600" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default BottomNavigation;
