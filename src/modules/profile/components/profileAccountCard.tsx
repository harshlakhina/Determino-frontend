import { Icon } from "@iconify/react";

type ProfileAccountCardProps = {
  onSettings: () => void;
  onLogout: () => void;
};

function ProfileAccountCard({ onSettings, onLogout }: ProfileAccountCardProps) {
  return (
    <div className="rounded-2xl border border-border-default bg-background-card p-4">
      <h2 className="text-base font-bold text-text-primary">Account</h2>

      <div className="mt-4 space-y-2">
        <button
          type="button"
          onClick={onSettings}
          // disabled={true}
          className="flex w-full items-center gap-3 rounded-xl border border-border-default bg-background-card px-3 py-2.5 text-left transition hover:bg-background-secondary"
        >
          <Icon
            icon="solar:settings-linear"
            className="shrink-0 text-lg text-text-secondary"
          />

          <span className="text-sm font-semibold text-text-secondary">
            Settings & privacy
          </span>
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl border border-error-100 bg-error-50 px-3 py-2.5 text-left transition hover:bg-error-100"
        >
          <Icon
            icon="solar:logout-2-linear"
            className="shrink-0 text-lg text-error-600"
          />

          <span className="text-sm font-semibold text-error-600">Log out</span>
        </button>
      </div>
    </div>
  );
}

export default ProfileAccountCard;
