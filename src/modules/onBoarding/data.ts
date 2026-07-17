export type OnboardingQuestion = {
  step: number;
  title: string;
  fieldName: string;
};

export const onboardingQuestions: OnboardingQuestion[] = [
  {
    step: 1,
    title: "Which exam are you preparing for?",
    fieldName: "exam",
  },
  {
    step: 2,
    title: "What is your preparation level?",
    fieldName: "preparationLevel",
  },
  {
    step: 3,
    title: "What is your target year?",
    fieldName: "targetYear",
  },
  {
    step: 4,
    title: "How many hours do you study daily?",
    fieldName: "studyHours",
  },
  {
    step: 5,
    title: "Which subjects need improvement?",
    fieldName: "weakSubjects",
  },
];
