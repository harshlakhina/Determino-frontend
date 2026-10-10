import { Outlet, useLocation } from "react-router-dom";
import BottomNavigation from "@/common/components/bottomNavigation";
import { ROUTES } from "@/common/constants/routes";

function MainLayout() {
  const { pathname } = useLocation();

  const hideBottomNav =
    pathname === ROUTES.focusSetup ||
    pathname.startsWith("/connect/questions/") ||
    pathname.startsWith("/connect/groups/") ||
    pathname.startsWith("/messages");

  return (
    <div className="min-h-dvh bg-background-secondary">
      <main className={hideBottomNav ? "" : "pb-24"}>
        <Outlet />
      </main>

      {!hideBottomNav && <BottomNavigation />}
    </div>
  );
}

export default MainLayout;
