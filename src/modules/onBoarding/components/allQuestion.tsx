import { STRINGS } from "@/common/constants/string";
import WelcomeStep from "../questions/welcomeStep";
import RoleStep from "../questions/roleStep";
import ExamStep from "../questions/examStep";
import GoalStep from "../questions/goalStep";

type AllQuestionsProps = {
  currentOnboardingStep: number;
};

function AllQuestions({ currentOnboardingStep }: AllQuestionsProps) {
  switch (currentOnboardingStep) {
    case 1:
      return <WelcomeStep />;
    case 2:
      return <RoleStep />;
    case 3:
      return <ExamStep />;
    case 4:
      return <GoalStep />;

    default:
      return (
        <main className="flex min-h-0 flex-1 items-center justify-center px-5 text-center">
          <p className="text-sm font-medium text-text-secondary">
            {STRINGS.onBoarding.questions.fallback}
          </p>
        </main>
      );
  }
}

export default AllQuestions;
