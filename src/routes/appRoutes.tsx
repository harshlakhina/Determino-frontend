import { createBrowserRouter, Navigate } from "react-router-dom";

import { Login, SignUp } from "@/modules/auth";
import MainLayout from "@/layouts/mainLayout";
import ProtectedRoute from "./protectedRoute";
import AuthLayout from "@/layouts/authLayout";
import PublicRoutes from "./publicRoute";
import { LandingPage } from "@/modules/landing";
import { ROUTES } from "@/common/constants/routes";
import { Features } from "@/modules/features";
import { About } from "@/modules/about";
import { Onboarding } from "@/modules/onBoarding";
import FocusSession from "@/modules/home/components/focusSession";
import Home from "@/modules/home/pages/home";
import FocusSetup from "@/modules/home/pages/focusSetup";

const router = createBrowserRouter([
  {
    element: <PublicRoutes />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: ROUTES.landing,
            element: <LandingPage />,
          },
          {
            path: ROUTES.features,
            element: <Features />,
          },

          {
            path: ROUTES.about,
            element: <About />,
          },
          {
            path: ROUTES.login,
            element: <Login />,
          },
          {
            path: ROUTES.signUp,
            element: <SignUp />,
          },
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: ROUTES.onboarding,
        element: <Onboarding />,
      },
      {
        element: <MainLayout />,
        children: [
          {
            path: ROUTES.home,
            element: <Home />,
          },
          {
            path: ROUTES.focusSetup,
            element: <FocusSetup />,
          },
          {
            path: ROUTES.focusSession,
            element: <FocusSession />,
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: <Navigate to={ROUTES.login} replace />,
  },
]);

export default router;
