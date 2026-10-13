import Footer from "@/common/components/footer";
import PublicHeader from "@/common/components/publicHeader/header";
import ScrollToTop from "@/common/components/scrollToTop";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <>
      <ScrollToTop />

      <div className="flex min-h-dvh flex-col">
        <PublicHeader />

        <main className="flex-1">
          <Outlet />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default AuthLayout;
