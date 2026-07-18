import Footer from "@/common/components/footer";
import PublicHeader from "@/common/components/publicHeader/header";
import ScrollToTop from "@/common/components/scrollToTop";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <PublicHeader />

        <main className="flex-1 px-4 py-2">
          <Outlet />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default AuthLayout;
