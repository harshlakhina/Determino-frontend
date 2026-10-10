import { createBrowserRouter } from "react-router-dom";

import MainLayout from "@/layouts/mainLayout";
import AuthLayout from "@/layouts/authLayout";
import ProtectedRoute from "./protectedRoute";
import GuestRoute from "./guestRoute";
import { ROUTES } from "@/common/constants/routes";

import { LandingPage } from "@/modules/landing";
import { Features } from "@/modules/features";
import { About } from "@/modules/about";
import { ForgotPassword, Login, SignUp } from "@/modules/auth";
import { Onboarding } from "@/modules/onBoarding";
import { Home, FocusLayout } from "@/modules/home";
import { Connect } from "@/modules/connect";
import { Profile, PublicProfile } from "@/modules/profile";
import QuestionDetailPage from "@/modules/connect/quetions/questionDetailPage";
import GroupChatPage from "@/modules/connect/groups/groupChatPage";
import DailyGkQuizPage from "@/modules/connect/challenges/dailyGkQuizPage";
import DailyGkQuizResultPage from "@/modules/connect/challenges/dailyGkQuizResultPage";
import ChatsPage from "@/modules/chats/page/chatsPage";
import { Discover } from "@/modules/discover";
import NotFoundPage from "@/common/components/404";
import TooManyRequest from "@/common/components/429";
import { PrivacyPolicyPage, TermsOfServicePage } from "@/modules/legal";

const router = createBrowserRouter([
  // Guest Routes (Redirect to onboarding if authenticated)
  {
    element: <GuestRoute />,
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
            path: ROUTES.termsOfService,
            element: <TermsOfServicePage />,
          },
          {
            path: ROUTES.privacyPolicy,
            element: <PrivacyPolicyPage />,
          },
          {
            path: ROUTES.login,
            element: <Login />,
          },
          {
            path: ROUTES.signUp,
            element: <SignUp />,
          },
          {
            path: ROUTES.forgotPassword,
            element: <ForgotPassword />,
          },
        ],
      },
    ],
  },

  // Protected Pages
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
            element: <FocusLayout />,
          },
          {
            path: ROUTES.connect,
            element: <Connect />,
          },
          {
            path: ROUTES.connectQuestionDetailPattern,
            element: <QuestionDetailPage />,
          },
          {
            path: ROUTES.connectGroupPattern,
            element: <GroupChatPage />,
          },
          {
            path: ROUTES.dailyGkQuizPattern,
            element: <DailyGkQuizPage />,
          },
          {
            path: ROUTES.dailyGkQuizResultPattern,
            element: <DailyGkQuizResultPage />,
          },
          {
            path: ROUTES.discover,
            element: <Discover />,
          },
          {
            path: ROUTES.profile,
            element: <Profile />,
          },
          {
            path: ROUTES.publicProfile,
            element: <PublicProfile />,
          },
          {
            path: ROUTES.messages,
            element: <ChatsPage />,
          },
        ],
      },
    ],
  },

  // Error Pages
  {
    path: ROUTES.tooManyRequests,
    element: <TooManyRequest />,
  },

  // 404
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default router;
