import { STRINGS } from "@/common/constants/string";

function Progress() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="rounded-2xl border border-border-light bg-background-card p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-text-primary">
          {STRINGS.bottomNavigation.progress}
        </h1>
        <p className="mt-2 text-text-secondary">
          Track your learning milestones, streaks, and analytics here.
        </p>
      </div>
    </div>
  );
}

export default Progress;
