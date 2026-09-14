export const ROUTES = {
  landing: "/",
  login: "/login",
  signUp: "/signUp",
  onboarding: "/onboarding",
  forgotPassword: "/forgot-password",
  home: "/home",
  focusSetup: "/home/focus",
  focusSession: "/home/focus/session",
  features: "/features",
  about: "/about",
  connect: "/connect",

  // Used for navigation
  connectQuestionDetail: (questionId: string) =>
    `/connect/questions/${questionId}`,

  // Used by React Router
  connectQuestionDetailPattern: "/connect/questions/:questionId",
  connectGroupPattern: "/connect/groups/:groupId",

  progress: "/progress",
  profile: "/profile",
} as const;
