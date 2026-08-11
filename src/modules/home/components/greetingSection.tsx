import { STRINGS } from "@/common/constants/string";
import { useAppSelector } from "@/common/hooks/reduxHooks";

const greetingStrings = STRINGS.home.greeting;

function getGreeting(): string {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return greetingStrings.morning;
  if (hour >= 12 && hour < 17) return greetingStrings.afternoon;
  if (hour >= 17 && hour < 21) return greetingStrings.evening;
  return greetingStrings.night;
}

function GreetingSection() {
  const loginUser = useAppSelector((state) => state.login.user);
  const signUpUser = useAppSelector((state) => state.signUp.user);
  const onBoardingUser = useAppSelector((state) => state.onBoarding.user);

  const firstName =
    loginUser?.profile?.firstName ||
    signUpUser?.profile?.firstName ||
    onBoardingUser?.profile?.firstName ||
    "";

  return (
    <section className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-xl font-bold text-text-primary sm:text-2xl">
          {getGreeting()}, {firstName} 👋
        </h1>

        <p className="mt-2 text-xs text-text-secondary sm:text-sm">
          {greetingStrings.subtitle}
        </p>
      </div>
    </section>
  );
}

export default GreetingSection;
