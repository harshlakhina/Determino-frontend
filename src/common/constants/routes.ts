export const ROUTES = {
  // ─────────────────────────────────────────────
  // Public Routes
  // ─────────────────────────────────────────────
  landing: "/",
  features: "/features",
  about: "/about",

  // ─────────────────────────────────────────────
  // Authentication & Onboarding
  // ─────────────────────────────────────────────
  login: "/login",
  signUp: "/signUp",
  forgotPassword: "/forgot-password",
  onboarding: "/onboarding",

  // ─────────────────────────────────────────────
  // Home & Focus
  // ─────────────────────────────────────────────
  home: "/home",
  focusSetup: "/home/focus",
  focusSession: "/home/focus/session",

  // ─────────────────────────────────────────────
  // Connect
  // ─────────────────────────────────────────────
  connect: "/connect",
  connectQuestionDetail: (questionId: string) =>
    `/connect/questions/${questionId}`,
  connectQuestionDetailPattern: "/connect/questions/:questionId",
  connectGroupPattern: "/connect/groups/:groupId",

  // ─────────────────────────────────────────────
  // Daily GK Quiz
  // ─────────────────────────────────────────────
  dailyGkQuiz: (challengeId: string) => `/connect/daily-gk-quiz/${challengeId}`,

  dailyGkQuizPattern: "/connect/daily-gk-quiz/:challengeId",

  dailyGkQuizResult: (challengeId: string) =>
    `/connect/daily-gk-quiz/${challengeId}/result`,

  dailyGkQuizResultPattern: "/connect/daily-gk-quiz/:challengeId/result",

  // ─────────────────────────────────────────────
  // User
  // ─────────────────────────────────────────────
  progress: "/progress",
  profile: "/profile",
} as const;
