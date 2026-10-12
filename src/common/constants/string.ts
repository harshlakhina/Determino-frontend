import colors from "../theme/colors";
import { ICONS } from "./icons";

export const STRINGS = {
  app: {
    name: "Determino",
  },

  about: {
    title: "About",
    eyebrow: "About Determino",
    heroTitle: "Your preparation journey doesn't have to be a solo one.",
    heroDescription:
      "Determino is a community platform for government-exam aspirants to connect with fellow learners, find PrepMates, share knowledge, and learn from people who have already qualified.",
    tagline: "Prep. Connect. Succeed.",

    whyTitle:
      "Preparation is challenging enough. You shouldn't have to do it alone.",
    whyParagraphs: [
      "Preparing for a government exam takes consistency, patience, and effort. Along the way, aspirants often have questions, need a fresh perspective, or wish they could speak with someone who has already faced similar challenges.",
      "Determino was created around that idea: make it easier for aspirants to find one another, share what they learn, and connect with people at different stages of the journey.",
      "Whether you're preparing alongside a fellow aspirant or learning from the experience of someone who has already qualified, meaningful connections can make the journey feel less solitary.",
      "We believe preparation becomes more meaningful when people can learn from one another.",
    ],

    featuresTitle: "A community built around your preparation",
    featuresDescription:
      "Connect with fellow aspirants, learn from qualified candidates, exchange knowledge, and keep moving forward.",

    features: [
      {
        title: "Discover fellow aspirants",
        description: "Connect with aspirants who share your goals.",
        icon: "users",
      },
      {
        title: "Find your PrepMates",
        description: "Build meaningful study connections.",
        icon: "heart",
      },
      {
        title: "Share questions and knowledge",
        description: "Exchange ideas and learn from the community.",
        icon: "message",
      },
      {
        title: "Stay consistent",
        description: "Track your study time and preparation habits.",
        icon: "clockLinear",
      },
      {
        title: "Learn from experience",
        description: "Gain insights from qualified candidates.",
        icon: "diploma",
      },
    ] as const,

    journeyTitle: "Learn from experience. Grow together.",
    journeyParagraphs: [
      "Every preparation journey is different. Some aspirants are just getting started, some are working toward their next attempt, and others have already qualified and gained valuable experience along the way.",
      "Determino brings these journeys closer together. Aspirants can connect with people who understand their current challenges, exchange ideas with fellow learners, and gain perspective from those who have already reached an important milestone.",
      "Because sometimes, hearing about someone else's experience can help you approach your own journey with a little more clarity and confidence.",
    ],

    principlesTitle: "Built with aspirants in mind",
    principles: [
      {
        title: "Connection over isolation",
        description:
          "Make it easier for aspirants to discover and connect with people who understand their goals.",
      },
      {
        title: "Learning through shared experience",
        description:
          "Create opportunities for aspirants to exchange knowledge, ask questions, and learn from the experiences of people at different stages, including those who have already qualified.",
      },
      {
        title: "Progress at your own pace",
        description:
          "Recognize that every preparation journey is different and encourage people to keep moving forward at their own pace.",
      },
    ],

    ctaTitle:
      "Your goals. Their experience. A community moving forward together.",
    ctaDescription:
      "Whether you're looking for fellow aspirants to prepare alongside or hoping to learn from someone who has already qualified, Determino is built to help you connect, share, and keep moving forward.",
    explore: "Explore Determino",
    contactSupport: "Contact Support",

    footerDescription:
      "A community for aspirants to connect, learn, and prepare together.",
    footerHeading: "About",
    footerLinks: [
      { label: "About Determino", href: "/about" },
      { label: "Contact Support", href: "/support" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
    footerMessageTitle:
      "Your preparation journey doesn't have to be a solo one.",
    footerMessageDescription:
      "Connect with fellow aspirants, share what you learn, and move forward together.",
    copyright: "© 2026 Determino",
    footerTagline: "Built for aspirants, together.",
  },

  contact: {
    eyebrow: "Determino Support",
    title: "We're here to help.",
    description:
      "Have a question or run into an issue while using Determino? Send us a message, and we'll do our best to help you get back to your preparation journey.",

    formTitle: "Send us a message",
    formDescription:
      "Tell us what you need help with. Please avoid sharing your password or other sensitive account information.",

    fields: {
      name: "Your name",
      email: "Email address",
      topic: "What do you need help with?",
      subject: "Subject",
      message: "Message",
    },

    placeholders: {
      name: "Enter your name.",
      email: "you@example.com",
      topic: "Select a topic...",
      subject: "Briefly describe your issue.",
      message: "Describe what happened and how we can help...",
    },

    emailHint: "We may use this address to respond to your request.",

    topics: [
      { value: "account", label: "Account and sign-in" },
      { value: "profile", label: "Profile and onboarding" },
      { value: "prepmates", label: "PrepMate requests and connections" },
      { value: "posts", label: "Posts, questions, and comments" },
      { value: "chat", label: "Private chat" },
      { value: "tracker", label: "Study timer and activity tracking" },
      { value: "privacy", label: "Privacy or account deletion" },
      { value: "technical", label: "Report a technical issue" },
      { value: "general", label: "General question" },
      { value: "other", label: "Other" },
    ],

    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      topic: "Please select a help topic.",
      subject: "Please provide a subject.",
      message: "Please enter your message.",
    },

    submitButton: "Send message",
    successMessage:
      "Thank you for reaching out. Your message has been validated, but has not been sent yet.",
    privacyReminder:
      "Please don't include passwords, authentication codes, or sensitive personal information in your message.",

    supportTitle: "How can we help?",

    supportItems: [
      {
        title: "Account help",
        description:
          "Having trouble signing in, completing your profile, or managing your account? Tell us what happened so we can understand the issue.",
        icon: "questionTab",
      },
      {
        title: "PrepMate and community help",
        description:
          "Need help with a connection, post, question, or conversation? Include enough detail for us to understand the problem.",
        icon: "users",
      },
      {
        title: "Technical issues",
        description:
          "If something isn't working as expected, describe what you were doing, what happened, and any error message you saw.",
        icon: "message",
      },
    ],

    emailBoxDescription: "You can also contact us directly by email.",
    supportEmail: "support@determino.in",

    reassuranceTitle: "Every question matters.",
    reassuranceDescription:
      '"Determino is built to help aspirants move forward together. If something is unclear or not working as expected, let us know."',
  },

  features: {
    title: "Features",
  },
  legal: {
    privacyPolicy: "Privacy Policy",
  },

  landingPage: {
    hero: {
      badge: "Grow with the right community",
      title: "Determination",
      highlight1: "Grows",
      highlight2: "Together.",
      imageAlt: "Community of determined aspirants",
      description:
        "Join a community where every determined aspirant finds guidance, accountability, and the motivation to succeed. Because great things are achieved together.",
      primaryButton: "Start Your Journey",
      secondaryButton: "Explore Community",
    },

    feature: {
      data: [
        {
          id: 1,
          title: "Communities",
          description:
            "Connect with aspirants preparing for the same exam as you.",
          icon: ICONS.accountGroup,
          iconBg: colors.teal[50],
          iconColor: colors.teal[600],
        },
        {
          id: 2,
          title: "Study Circles",
          description:
            "Join or create study groups to learn, discuss and grow together.",
          icon: ICONS.bookOpenPageVariant,
          iconBg: colors.accent[50],
          iconColor: colors.accent[500],
        },
        {
          id: 3,
          title: "Mentorship",
          description:
            "Learn from successful candidates and get personal guidance.",
          icon: ICONS.accountTie,
          iconBg: colors.orange[50],
          iconColor: colors.orange[600],
        },
        {
          id: 4,
          title: "Daily Challenges",
          description:
            "Build consistency with daily goals and track your progress.",
          icon: ICONS.clipboardCheck,
          iconBg: colors.cyan[50],
          iconColor: colors.cyan[600],
        },
        {
          id: 5,
          title: "Discussions",
          description:
            "Ask doubts, share notes and get answers from the community.",
          icon: ICONS.messageProcessing,
          iconBg: colors.accent[50],
          iconColor: colors.accent[500],
        },
        {
          id: 6,
          title: "Track Progress",
          description:
            "Track your preparation with insightful analytics and stats.",
          icon: ICONS.chartBar,
          iconBg: colors.success[50],
          iconColor: colors.success[600],
        },
      ],
    },

    community: {
      badge: "Why Join Determino?",
      title: "You're not alone",
      highlight: "in this journey.",
      description:
        "Surround yourself with the right people, resources, and motivation to stay focused and achieve your goals.",
      imageAlt: "Community of determined aspirants",
      imageAltFallback: "Community illustration",

      features: [
        "Real conversations with real aspirants",
        "Topic-wise discussions & doubt solving",
        "Share resources and strategies",
        "Motivate and get motivated",
      ],
    },

    callToAction: {
      title: "Your dream exam is waiting.",
      description:
        "Join Determino today and take the first step towards your success!",
      buttonText: "Get Started Free",
      buttonLink: "/signup",
    },
  },

  navbar: {
    home: "Home",
    features: "Features",
    community: "Community",
    about: "About",
    contact: "Contact",
    login: "Login",
    signIn: "Sign In",
    logoAlt: "Determino logo",
    openMenuAriaLabel: "Open navigation menu",
  },

  auth: {
    signUp: {
      hero: {
        startJourney: "Start your learning journey",
        titleLine1: "Learn together.",
        titleLine2: "Grow together.",
        titleHighlight: "Achieve together.",
        description:
          "Join a community of aspirants, share knowledge, and achieve your goals together.",
        imageAlt: "Community learning illustration",
        features: [
          {
            id: "secure",
            title: "Safe & Secure",
            description: "Your privacy and data are always protected.",
            icon: "shield",
          },
          {
            id: "motivated",
            title: "Stay Motivated",
            description: "Get inspired and stay on track.",
            icon: "lightning",
          },
          {
            id: "goals",
            title: "Achieve Your Goals",
            description: "Access resources and support.",
            icon: "trophy",
          },
        ],
      },
      form: {
        title: "Create your account",
        description: "Start your journey with Determino",
        fields: {
          firstName: {
            label: "First Name",
            placeholder: "Enter first name",
          },
          lastName: {
            label: "Last Name",
            placeholder: "Enter last name",
          },
          email: {
            label: "Email",
            placeholder: "Enter your email",
          },
          password: {
            label: "Password",
            placeholder: "Create password",
          },
          confirmPassword: {
            label: "Confirm Password",
            placeholder: "Confirm password",
          },
        },
        termsPrefix: "I agree to the",
        termsOfService: "Terms of Service",
        termsConnector: "and",
        privacyPolicy: "Privacy Policy",
        submitButton: "Create Account",
        dividerText: "or continue with",
        googleButton: "Continue with Google",
        alreadyHaveAccount: "Already have an account?",
        loginLink: "Log in",
        loadingButton: "Creating Account...",
      },
      toast: {
        fallbackError: "Something went wrong",
        success: "SignUp Successful",
      },
    },
    login: {
      hero: {
        badge: "Welcome back!",
        titleLine1: "Your Preparation",
        titleLine2: "Gets",
        titleHighlight: "Better Together",
        description:
          "Connect with like-minded aspirants, share your journey, learn from each other and grow — together.",
        imageAlt: "Aspirants preparing together",

        features: [
          {
            id: "find-aspirants",
            title: "Find Aspirants",
            description: "Build your network",
            icon: "shield",
          },
          {
            id: "share-journey",
            title: "Share Journey",
            description: "Get inspired",
            icon: "lightning",
          },
          {
            id: "grow-together",
            title: "Grow Together",
            description: "Stay motivated",
            icon: "trophy",
          },
        ],
      },

      form: {
        title: "Welcome back",
        description:
          "Log in to your account and continue your journey with Determino.",
        fields: {
          email: {
            label: "Email",
            placeholder: "Enter your email",
          },
          password: {
            label: "Password",
            placeholder: "Enter your password",
          },
        },
        forgotPassword: "Forgot password?",
        submitButton: "Log In",
        loadingButton: "Logging in...",
        dividerText: "or continue with",
        googleButton: "Continue with Google",
        dontHaveAccount: "Don't have an account?",
        signUpLink: "Sign up",
      },

      toast: {
        success: "Login successful",
        fallbackError: "Something went wrong",
        logoutFailure: "Logout failed",
      },
    },
    validation: {
      firstNameRequired: "First name is required",
      firstNameMin: "First name must be at least 3 characters",
      lastNameRequired: "Last name is required",
      emailRequired: "Email is required",
      emailInvalid: "Please enter a valid email address",
      passwordRequired: "Password is required",
      passwordMin: "Password must be at least 8 characters",
      passwordUppercase: "Password must contain one uppercase letter",
      passwordLowercase: "Password must contain one lowercase letter",
      passwordNumber: "Password must contain one number",
      confirmPasswordRequired: "Please confirm your password",
      passwordsMismatch: "Passwords do not match",
      termsRequired: "Please accept the terms and conditions",
      resetPasswordCodeRequired: "Verification code is required",
      resetPasswordCodeInvalid: "Verification code must be 6 digits",
    },
    passwordToggle: {
      hide: "Hide password",
      show: "Show password",
    },
    verifyEmail: {
      title: "Verify your email",
      description: "We've sent a verification code to your email address.",
      codeDescription: "Enter the 6-digit verification code",
      expiresText: "This code expires in 10 minutes",
      verifyButton: "Verify Email",
      loadingButton: "Verifying...",
      resendPrefix: "Didn't receive the code?",
      resendButton: "Resend Code",
      dividerText: "or",
      backButton: "Back to Sign Up",
      toast: {
        success: "Email verified successfully",
        fallbackError: "Email verification failed",
        resendSuccess: "Verification code sent successfully",
        resendFallbackError: "Failed to resend verification code",
      },
    },
    forgotPassword: {
      hero: {
        badge: "Secure Account Recovery",
        titleLine1: "Get Back",
        titleLine2: "to Your",
        titleHighlight: "Determination",
        description:
          "Forgot your password? Don't worry. We'll help you securely recover your account and get back to your preparation.",
        imageAlt: "Forgot password",
        features: [
          {
            id: "secure",
            icon: "shield",
            title: "Secure Recovery",
            description: "Your account recovery is protected and secure.",
          },
          {
            id: "quick",
            icon: "lightning",
            title: "Quick & Easy",
            description: "Recover access to your account in just a few steps.",
          },
          {
            id: "success",
            icon: "trophy",
            title: "Keep Growing",
            description:
              "Get back to your preparation without losing momentum.",
          },
        ],
      },

      form: {
        title: "Forgot your password?",
        description:
          "Enter your email address and we'll send you a reset code.",
        fields: {
          email: {
            label: "Email",
            placeholder: "Enter your email address",
          },
        },
        submitButton: "Send Reset Code",
        loadingButton: "Sending...",
        dividerText: "or",
        googleButton: "Continue with Google",
        rememberPassword: "Remember your password?",
        loginLink: "Log in",
      },
    },
  },

  onBoarding: {
    loading: "Loading onboarding...",
    fallbackError: "Something went wrong",
    errorTitle: "Unable to load onboarding",
    retryButton: "Try again",
    questionNotFoundTitle: "Question not found",
    questionNotFoundDescription: "No onboarding question exists for step",
    unknownStep: "unknown",
    stepSuccess: "Onboarding step saved",

    header: {
      logoAlt: "Determino logo",
      taglineLine1: "Let's build your",
      taglineLine2: "best version together.",
    },

    steps: {
      ariaLabel: "Onboarding progress",
      data: [
        { number: 1, label: "Welcome" },
        { number: 2, label: "Role" },
        { number: 3, label: "Exam" },
        { number: 4, label: "Goals" },
      ],
    },

    welcome: {
      screen: "WELCOME",
      titlePrefix: "Welcome to",
      descriptionLine1: "Let's personalize your experience.",
      descriptionLine2: "This will only take a minute.",
      continueButton: "Continue",
      loadingButton: "Saving...",
    },

    role: {
      title: "Which best describes you?",
      description: "This helps us personalize your experience.",
      continueButton: "Continue",
      options: [
        {
          value: "ASPIRANT",
          title: "I'm Already Preparing",
          description: "Actively preparing for exams",
          icon: ICONS.book2Duotone,
        },
        {
          value: "CLEARED_CANDIDATE",
          title: "I've Cleared My Exam",
          description: "Cleared and looking ahead",
          icon: ICONS.cupStarDuotone,
        },
      ],
    },

    questions: {
      fallback: "No question available.",
    },

    exam: {
      aspirantQuestion: "Which exam are you preparing for?",
      mentorQuestion: "Which exam have you qualified?",
      description: "Select the exam you are focused on.",
      otherExam: "Other Exams",
      emptyPopularExams: "No popular exams available right now.",
      continueButton: "Continue",
      drawer: {
        ariaLabel: "All exams",
        title: "Choose Your Exam",
        description: "Search all exams and pick the closest match.",
        closeAriaLabel: "Close drawer",
        searchLabel: "Search for an exam",
        searchPlaceholder: "Search exams...",
        clearSearchAriaLabel: "Clear search",
        errorTitle: "Unable to load exams",
        retryButton: "Try Again",
        emptyTitle: "No exam found",
        emptyDescription: "Try another keyword or continue with Other.",
        clearSearchButton: "Clear search",
      },
    },

    goal: {
      title: "What are your goals?",
      description: "Select what matters most to you.",
      emptyTitle: "No goals available right now.",
      errorTitle: "Unable to load goals",
      continueButton: "Continue",
      loadingButton: "Saving...",
    },
  },

  footer: {
    tagline: "Prep. Connect. Succeed.",

    description:
      "A community for aspirants to connect, learn, and prepare together.",

    ariaLabel: "Footer navigation",
    brandAriaLabel: "home",

    sectionTitle: "About",

    links: [
      {
        id: "about",
        label: "About Determino",
        href: "/about",
      },
      {
        id: "contact",
        label: "Contact Support",
        href: "/contact",
      },
      {
        id: "privacy",
        label: "Privacy Policy",
        href: "/privacy-policy",
      },
      {
        id: "terms",
        label: "Terms of Service",
        href: "/terms-of-service",
      },
    ],

    messageTitle: "Your preparation journey doesn't have to be a solo one.",

    messageDescription:
      "Connect with fellow aspirants, share what you learn, and move forward together.",

    bottomText: "Built for aspirants, together.",
  },

  bottomNavigation: {
    home: "Home",
    connect: "Connect",
    discover: "Discover",
    profile: "Profile",
  },

  home: {
    stats: {
      todayStudy: "Today's Study",
      studyStreak: "Study Streak",
      streakSubtitle: "Keep it up! 🔥",
      streakValue: "12 Days",
      totalHours: "Total Hours",
      rank: "Rank",
      rankValue: "#142",
      rankSubtitle: "In your league",
      minutesUnit: "min",
    },
    focus: {
      toast: {
        fallbackError: "Something went wrong",
        startSuccess: "Focus session started",
      },
      banner: {
        title: "Ready to focus?",
        description: "Block distractions and build your future.",
        quote: "Discipline today, freedom tomorrow.",
        startButton: "Start Focus Session",
        workspaceImageAlt: "Focus workspace",
      },
      setup: {
        title: "Choose Duration",
        description:
          "Select the duration that works best for your focus session.",
        customTitle: "Custom Focus Session",
        customDescription:
          "Create a session that fits your schedule perfectly.",
        suggestedTitle: "Suggested Durations",
        sessionDurationLabel: "Session Duration:",
        hours: "Hours",
        minutes: "Minutes",
        quoteText:
          '"The key is not to prioritize what\'s on your schedule, but to schedule your priorities."',
        quoteAuthor: "— Stephen Covey",
        startButton: "Start Focus Session",
        startLoadingButton: "Starting Session...",
        focusing: "FOCUSING",
        focusImageAlt: "Focus",
        durations: [
          {
            id: 25,
            title: "25 Minutes",
            subtitle: "Pomodoro",
          },
          {
            id: 45,
            title: "45 Minutes",
            subtitle: "Deep Focus",
          },
          {
            id: 60,
            title: "60 Minutes",
            subtitle: "Long Session",
          },
          {
            id: 90,
            title: "90 Minutes",
            subtitle: "Power Focus",
          },
          {
            id: 0,
            title: "Custom",
            subtitle: "Set your own time",
          },
        ],
      },
      session: {
        title: "focus",
        pauseButton: "Pause",
        resumeButton: "Resume",
        finishButton: "Finish Session",
        ofLabel: "of",
        finishModalTitle: "Complete Focus Session?",
        finishModalDesc:
          "  Your progress will be saved automatically. You can always start another focus session whenever you're ready.",
        finishModalConfirm: "Finish",
        finishModalCancel: "Continue Studying",
      },
    },
    header: {
      notificationsAriaLabel: "Notifications",
    },
    greeting: {
      morning: "Good Morning",
      afternoon: "Good Afternoon",
      evening: "Good Evening",
      night: "Good Night",
      subtitle: "Let's make today a step closer to your goal.",
    },
    heatMap: {
      title: "Study Heatmap",
      less: "Less",
      more: "More",
    },
    recentSession: {
      title: "Recent Focus Sessions",
      viewAll: "View All",
      emptyTitle: "No focus sessions yet",
      emptyDescription:
        "Complete a focus session and your recent activity will appear here.",
      focusedLabel: "focused",
      totalLabel: "total",
      focusedCapitalized: "Focused",
      totalCapitalized: "Total",
      focusLabel: "Focus",
      today: "Today",
      yesterday: "Yesterday",
      twoDaysAgo: "2 days ago",
      paused: "paused",
    },
    timerSuccessModal: {
      session: "Session",
      complete: "Complete!",
      subtitle: "You stayed focused and got the work done.",
      streak: "Keep the streak going! 🔥",
      recordedTitle: "Focus session recorded",
      recordedDesc: "Your study time has been saved successfully.",
      quote: "Small steps today. Big results tomorrow.",
      startAnother: "Start Another Session",
      viewProgress: "View Progress",
    },
  },

  connect: {
    title: "Connect",
    description: "Connect, share and grow together.",
    header: {
      notificationsAriaLabel: "Notifications",
      messageAriaLabel: "Messages",
      userName: "Agam Sidana",
      userRole: "Aspirant",
      closeAriaLabel: "Close",
    },
    tabs: {
      posts: "Posts",
      questions: "Questions",
      groups: "Study Groups",
      challenges: "Challenges",
    },
    filters: {
      forYou: "For You",
      following: "Following",
      trending: "Trending",
    },
    createPost: {
      title: "Create Post",
      subtitle: "Share something with your community",
      placeholder: "What's on your mind?",
      titleInputPlaceholder: "Add a title...",
      inputPlaceholder: "What are you working on today?",
      cancel: "Cancel",
      post: "Post",
      draftSaved: "Draft saved",
      addToPost: "Add to your post",
      image: "Image",
      link: "Link",
      poll: "Poll",

      // Poll
      pollTitle: "Create poll",
      pollOptionPlaceholder: "Option",
      addPollOption: "Add option",

      document: "Document",
      postLink: "Post link",
      linkPlaceholder: "https://example.com",
      userName: "Agam Sidana",
      userRole: "Aspirant",
      remove: "Remove",
      maxImagesAlert: "You can add up to 5 images only.",
      enterUrlPlaceholder: "Enter URL",
      addMoreImages: "Add more",
      add: "Add",
      imagesLabel: "images",
      maxImagesHint: "You can add up to 5 images",
      documentSizeHint: "PDF · Max 10 MB",
      addMoreDocuments: "Add more documents",
      addDocument: "Add document",
      maxDocumentsHint: "You can add up to 5 documents",
      addTags: "Add tags",
      hashtagPlaceholder: "Add a hashtag...",
      searchingHashtags: "Searching...",
      suggestions: "Suggestions",
      newHashtag: "New hashtag",
      hashtagsHint: "Add hashtags to help people discover your post.",
    },
    createQuestion: {
      titleInputPlaceholder:
        "What are you struggling with in your preparation?",
      detailInputPlaceholder:
        "Describe what you've tried, where you're getting stuck, and what you'd like help understanding...",
      createQuestionButton: "Post Question",
      cancelButton: "Cancel",
      addTags: "Add tags",
      hashtagPlaceholder: "Add a hashtag...",
      searchingHashtags: "Searching...",
      suggestions: "Suggestions",
      newHashtag: "New hashtag",
      hashtagsHint: "Add hashtags to help people discover your post.",
      searchPlaceholder: "Search questions...",
      askQuestionButton: "Ask Question",
    },

    createGroups: {
      titleInputPlaceholder: "Start a Study Group",

      nameLabel: "Group Name",
      namePlaceholder: "e.g. SSC CGL Warriors",

      descriptionLabel: "What's this group about?",
      optionalLabel: "(optional)",
      descriptionPlaceholder:
        "Tell aspirants what they'll get from joining — daily practice, doubt-solving, accountability...",

      adminInfo:
        "You'll automatically become the group's first admin — you can promote others to help manage it anytime.",

      searchPlaceholder: "Search Groups...",
      createGroupBtn: "Create Group",
      createGroupLoading: "Creating...",

      emptyTitle: "No groups yet",
      emptyDescription:
        "Join a study group to learn with other aspirants, share doubts, and stay accountable.",
    },

    questionDetail: {
      backToQuestions: "Back to Questions",

      notFound: {
        title: "Question not found",
        description: "This question is not available.",
      },

      question: {
        upvote: "Upvote",
        upvoted: "Upvoted",
        answer: "Answer",
        answers: "Answers",
        save: "Save",
        saved: "Saved",
        share: "Share",
      },

      answer: {
        title: "Your Answer",
        description: "Share your approach, explanation, or helpful tips.",
        placeholder: "Share your approach or explanation...",
        submit: "Post Answer",
        loading: "Posting...",
      },
    },

    emptyState: {
      title: "No posts yet",
      description:
        "There are no posts to show right now. Be the first one to create a post and start the discussion.",
    },
    studyGroups: {
      title: "Study Groups",
      viewAll: "View All",
      activeNow: "Active now",
      join: "Join",
    },
    groups: {
      admin: "Admin",
      member: "member",
      members: "members",
      openGroup: "Open Group",
      joining: "Joining...",
      join: "Join",
    },
    trendingTopics: {
      title: "Trending Topics",
      viewAll: "View All",
    },
    activeStudyRooms: {
      title: "Active Study Rooms",
      viewAll: "View All",
      liveNow: "LIVE NOW",
    },
    postList: {
      moreOptions: "More options",
      helpful: "Helpful",
      helpfulMarked: "Marked as helpful",
      discuss: "Discuss",
      insights: "Insights",
      save: "Save",
      saved: "Saved",
      share: "Share",
      seeMore: "See more",
      seeLess: "See less",
      goToImage: "Go to image",
      open: "Open",
    },
    insights: {
      title: "Insights",
      subtitle: "people shared their thoughts",
      ariaLabel: "Insights",
      closeAriaLabel: "Close insights",
      sendAriaLabel: "Send insight",
      inputPlaceholder: "Share an insight...",
      loading: "Loading...",
      errorTitle: "Failed to load insights",
      errorDescription: "Please try again later.",
      emptyTitle: "No insights yet",
      emptyDescription: "Be the first to share an insight.",
      unknownAuthor: "Unknown",
      deleted: "This insight has been deleted.",
      like: "Like",
      liked: "Liked",
      you: "You",
      relativeTime: {
        justNow: "just now",
        minuteAgo: "m ago",
        hourAgo: "h ago",
        dayAgo: "d ago",
        weekAgo: "w ago",
        monthAgo: "mo ago",
        yearAgo: "y ago",
      },
    },
    validation: {
      titleRequired: "Title is required",
      titleMin: "Title must be 20 characters or More",
      titleMax: "Title must be 100 characters or less",
      contentRequired: "Please write something before posting.",
      contentMin: "Content must be 150 characters or More.",
      contentMax: "Post cannot exceed 1000 characters.",
      urlRequired: "URL is required",
      urlInvalid: "Please enter a valid URL",
      groupNameRequired: "Group name is required",
      groupNameMin: "Group name must be at least 3 characters",
      groupNameMax: "Group name must be less than 80 characters",
      groupDescriptionMax: "Description must be less than 300 characters",
      groupDescriptionRequired: "Group description is required",
    },
    toast: {
      fetchPostsFailed: "Failed to fetch posts",
      helpfulFailed: "Helpful API failed",
      removeHelpfulFailed: "Remove helpful API failed",
      createPostFailed: "Failed to create post",
      uploadAttachmentFailed: "Failed to upload attachment",
      fetchHashtagsFailed: "Failed to fetch hashtag suggestions",
      fetchCommentsFailed: "Failed to fetch comments",
      createCommentFailed: "Failed to create comment",
      pollVoteFailed: "Failed to vote on poll",

      createQuestionFailed: "Failed to create Question",
      fetchQuestionsFailed: "Failed to fetch Questions",
      upVoteFailed: "Up Vote API failed",
      createQuestionAnswerFailed: "Failed to post answer",
      fetchQuestionAnswersFailed: "Failed to fetch answers.",

      createGroupFailed: "Failed to create group. Please try again.",
      fetchGroupsFailed: "Failed to fetch Study Groups",
      failedJoinGroup: "Failed to join group",
    },
    relativeTime: {
      justNow: "Just now",
      minuteAgo: "1 minute ago",
      minutesAgo: "minutes ago",
      hourAgo: "1 hour ago",
      hoursAgo: "hours ago",
      dayAgo: "1 day ago",
      daysAgo: "days ago",
    },
  },
  discover: {
    titlePrefix: "Find your ideal",
    titleHighlight: "Study Partner",
    description:
      "Connect with focused aspirants preparing for the same exams. Share targets, track consistency, and excel together.",

    exams: {
      all: "All Exams",
      upsc: "UPSC",
      sscCgl: "SSC CGL",
      bankPo: "Bank PO",
      more: "More Exams",
    },
  },
  common: {
    save: "Save",
    cancel: "Cancel",
    confirm: "Confirm",
    next: "Next",
    previous: "Previous",
    back: "Back",
    goBack: "Go back",
    close: "Close",
    closeDialog: "Close dialog",
    pleaseWait: "Please wait...",
    loading: "Loading...",
    add: "Add",
    remove: "Remove",
    searching: "Searching...",
    unknown: "Unknown",
    you: "You",
  },
};
