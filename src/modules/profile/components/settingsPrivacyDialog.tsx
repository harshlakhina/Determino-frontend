import { Icon } from "@iconify/react";

import Dialog from "@/common/components/dialog";
import type { SettingItemProps, SettingsPrivacyDialogProps } from "../types";
import { useState } from "react";
import ChangePasswordDialog from "./changePasswordDialog";

function SettingsPrivacyDialog({ open, onClose }: SettingsPrivacyDialogProps) {
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  const handleChangePasswordClick = () => {
    onClose();
    setIsChangePasswordOpen(true);
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} cls="sm:max-w-lg">
        <div className="flex max-h-[85dvh] flex-col">
          {/* Header */}
          <div className="flex items-start justify-between border-b border-border-light px-5 py-4">
            <div>
              <h2 className="text-lg font-bold text-text-primary">
                Settings & privacy
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                Manage your account and privacy preferences.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary transition hover:bg-background-secondary hover:text-text-primary"
            >
              <Icon icon="solar:close-circle-linear" className="text-xl" />
            </button>
          </div>

          {/* Content */}
          <div className="space-y-5 overflow-y-auto p-5">
            {/* Account */}
            <section>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-tertiary">
                Account
              </p>

              <div className="overflow-hidden rounded-xl border border-border-default">
                <SettingItem
                  icon="solar:user-linear"
                  title="Personal information"
                  description="Update your name, username and profile details."
                />

                <SettingItem
                  icon="solar:lock-keyhole-linear"
                  title="Change password"
                  description="Update your account password."
                  onClick={handleChangePasswordClick}
                />

                <SettingItem
                  icon="solar:letter-linear"
                  title="Email & verification"
                  description="Manage your email address and verification."
                />
              </div>
            </section>

            {/* Danger zone */}
            <section>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-error-600">
                Danger zone
              </p>

              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-xl border border-error-100 bg-error-50 px-4 py-3 text-left transition hover:bg-error-100"
              >
                <Icon
                  icon="solar:trash-bin-trash-linear"
                  className="shrink-0 text-lg text-error-600"
                />

                <div>
                  <p className="text-sm font-semibold text-error-600">
                    Delete account
                  </p>
                  <p className="mt-0.5 text-xs text-error-600/70">
                    Permanently delete your Determino account.
                  </p>
                </div>
              </button>
            </section>
          </div>
        </div>
      </Dialog>
      <ChangePasswordDialog
        open={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
      />
    </>
  );
}

function SettingItem({
  icon,
  title,
  description,
  action,
  onClick,
}: SettingItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 border-b border-border-light px-4 py-3 text-left last:border-b-0 hover:bg-background-secondary"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
        <Icon icon={icon} className="text-lg" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-text-primary">
          {title}
        </span>

        <span className="mt-0.5 block text-xs leading-4 text-text-secondary">
          {description}
        </span>
      </span>

      {action ?? (
        <Icon
          icon="solar:alt-arrow-right-linear"
          className="shrink-0 text-lg text-text-tertiary"
        />
      )}
    </button>
  );
}

export default SettingsPrivacyDialog;
