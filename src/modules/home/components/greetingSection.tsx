import { STRINGS } from "@/common/constants/string";
import { useAppSelector } from "@/common/hooks/reduxHooks";
import { getGreeting } from "../utils";

const greetingStrings = STRINGS.home.greeting;

function GreetingSection() {
  const authUser = useAppSelector((state) => state.auth.user);
  const onBoardingUser = useAppSelector((state) => state.onBoarding.user);

  const firstName =
    authUser?.profile?.firstName ||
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
