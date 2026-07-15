import PublicHeader from "@/common/components/publicHeader/header";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <main>
      <PublicHeader />
      <Outlet />
      {/* </section> */}
    </main>
  );
}

export default AuthLayout;
