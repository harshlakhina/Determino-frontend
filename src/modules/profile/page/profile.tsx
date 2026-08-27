import { STRINGS } from "@/common/constants/string";

function Profile() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="rounded-2xl border border-border-light bg-background-card p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-text-primary">
          {STRINGS.bottomNavigation.profile}
        </h1>
        <p className="mt-2 text-text-secondary">
          Manage your account settings, goals, and personal profile details.
        </p>
      </div>
    </div>
  );
}

export default Profile;
