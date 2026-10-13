import { Icon } from "@iconify/react";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useState } from "react";

import LoadingButton from "@/common/components/loadingButton";
import { ICONS } from "@/common/constants/icons";

import type {
  VerifyEmailFormSectionProps,
  VerifyEmailFormValues,
} from "../types";

function VerifyEmailFormSection({
  content,
  email,
  onVerify,
  onResend,
  verifyEmailLoading,
  resendVerificationLoading,
  resendAvailableAt,
  onBack,
}: VerifyEmailFormSectionProps) {
  const { control, handleSubmit, watch } = useForm<VerifyEmailFormValues>({
    defaultValues: {
      code: "",
    },
  });

  const code = watch("code");

  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    Math.max(0, Math.ceil((resendAvailableAt - Date.now()) / 1000)),
  );

  useEffect(() => {
    const updateRemainingTime = () => {
      const remaining = Math.max(
        0,
        Math.ceil((resendAvailableAt - Date.now()) / 1000),
      );

      setRemainingSeconds(remaining);
    };

    updateRemainingTime();

    const intervalId = setInterval(updateRemainingTime, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [resendAvailableAt]);

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  const resendDisabled = remainingSeconds > 0 || resendVerificationLoading;

  return (
    <div className="relative flex w-full items-start justify-center overflow-hidden bg-white px-5 py-7 sm:px-8 sm:py-10 lg:min-h-[680px] lg:items-center lg:px-10 lg:py-12 xl:px-14">
      {/* Mobile background decoration */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 overflow-hidden sm:h-64 lg:hidden">
        <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary-200/35 blur-3xl" />
        <div className="absolute -right-20 top-4 h-56 w-56 rounded-full bg-primary-100/70 blur-3xl" />
      </div>

      <form
        onSubmit={handleSubmit((values) => onVerify(values.code))}
        className="relative z-10 w-full max-w-[460px]"
      >
        {/* Header */}
        <header className="mb-5 text-center sm:mb-8">
          <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-500 text-xl text-common-white shadow-lg shadow-primary-500/20 sm:mb-5 sm:h-14 sm:w-14 sm:text-2xl">
            <Icon icon={ICONS.email} />
          </div>

          <h2 className="text-[25px] font-bold leading-tight tracking-tight text-text-primary sm:text-3xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-text-secondary sm:text-base">
            {content.description}
          </p>

          <p className="mt-1 break-all text-sm font-semibold text-text-primary">
            {email}
          </p>
        </header>

        {/* Code Description */}
        <p className="mb-4 text-center text-sm leading-5 text-text-secondary sm:mb-5">
          {content.codeDescription}
        </p>

        {/* Verification Code */}
        <div className="mb-5 flex justify-center sm:mb-6">
          <Controller
            name="code"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <div className="w-full max-w-[280px]">
                <input
                  {...field}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={field.value ?? ""}
                  onChange={(event) => {
                    const value = event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 6);

                    field.onChange(value);
                  }}
                  aria-label={content.codeDescription}
                  aria-invalid={Boolean(error)}
                  className={`h-12 w-full rounded-xl border bg-background-card px-3 text-center text-xl font-semibold tracking-[0.4em] text-text-primary outline-none transition sm:h-14 sm:px-4 sm:tracking-[0.5em] ${
                    error
                      ? "border-error-500 focus:border-error-500 focus:ring-2 focus:ring-error-100"
                      : "border-border-default focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15"
                  }`}
                />

                {error && (
                  <p className="mt-1 text-center text-sm text-error-500">
                    {String(error.message)}
                  </p>
                )}
              </div>
            )}
          />
        </div>

        {/* Expiry Information */}
        <div className="mb-5 flex items-center justify-center gap-2 text-xs text-text-tertiary sm:mb-6 sm:text-sm">
          <Icon icon={ICONS.clockLinear} className="h-4 w-4 shrink-0" />
          <span>{content.expiresText}</span>
        </div>

        {/* Verify Button */}
        <LoadingButton
          type="submit"
          loading={verifyEmailLoading}
          disabled={code.length !== 6}
          loadingText={content.loadingButton}
          rightIcon={<Icon icon={ICONS.rightArrow} className="h-5 w-5" />}
        >
          {content.verifyButton}
        </LoadingButton>

        {/* Resend Code */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-1 gap-y-2 text-center text-sm text-text-secondary sm:mt-6">
          <span>{content.resendPrefix}</span>

          <button
            type="button"
            onClick={onResend}
            disabled={resendDisabled}
            className={`font-semibold transition ${
              resendDisabled
                ? "cursor-not-allowed text-text-tertiary"
                : "text-primary-600 hover:text-primary-700"
            }`}
          >
            {resendVerificationLoading
              ? "Sending..."
              : remainingSeconds > 0
                ? `Resend Code in ${minutes}:${String(seconds).padStart(2, "0")}`
                : content.resendButton}
          </button>
        </div>

        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="mt-4 flex w-full items-center justify-center gap-2 text-sm font-semibold text-text-secondary transition hover:text-text-primary sm:mt-5"
        >
          <Icon icon={ICONS.leftArrow} className="h-4 w-4" />
          {content.backButton}
        </button>
      </form>
    </div>
  );
}

export default VerifyEmailFormSection;
