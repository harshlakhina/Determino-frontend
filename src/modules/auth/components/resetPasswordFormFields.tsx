import { Icon } from "@iconify/react";
import { FormProvider, useForm } from "react-hook-form";

import LoadingButton from "@/common/components/loadingButton";
import RHFTextField from "@/common/form/rhfTextField";
import { ICONS } from "@/common/constants/icons";
import type {
  ResetPasswordFormFieldsProps,
  ResetPasswordFormValues,
} from "../types";
import { yupResolver } from "@hookform/resolvers/yup";
import { resetPasswordSchema } from "../utils";

function ResetPasswordFormFields({
  email,
  loading,
  onSubmit,
}: ResetPasswordFormFieldsProps) {
  const methods = useForm<ResetPasswordFormValues>({
    resolver: yupResolver(resetPasswordSchema),
    defaultValues: {
      email,
      code: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const content = {
    title: "Reset Password",
    description: "Enter the code sent to your email and create a new password.",
    emailLabel: "Email",
    codeLabel: "Verification Code",
    codePlaceholder: "Enter verification code",
    newPasswordLabel: "New Password",
    newPasswordPlaceholder: "Enter new password",
    confirmPasswordLabel: "Confirm Password",
    confirmPasswordPlaceholder: "Confirm your new password",
    submitButton: "Reset Password",
    loadingButton: "Resetting...",
  };

  return (
    <div className="relative flex min-h-dvh items-start justify-center px-5 pb-10 pt-8 sm:px-8 lg:min-h-0 lg:items-center lg:px-10 lg:py-12 xl:px-14">
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="relative z-10 w-full max-w-[460px]"
      >
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900">
            {content.title}
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            {content.description}
          </p>
        </div>

        <FormProvider {...methods}>
          <div className="space-y-5">
            <RHFTextField
              name="email"
              label={content.emailLabel}
              type="email"
              disabled
            />

            <RHFTextField
              name="code"
              label={content.codeLabel}
              placeholder={content.codePlaceholder}
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
            />

            <RHFTextField
              name="newPassword"
              label={content.newPasswordLabel}
              placeholder={content.newPasswordPlaceholder}
              type="password"
              autoComplete="new-password"
              required
            />

            <RHFTextField
              name="confirmPassword"
              label={content.confirmPasswordLabel}
              placeholder={content.confirmPasswordPlaceholder}
              type="password"
              autoComplete="new-password"
              required
            />

            <LoadingButton
              type="submit"
              loading={loading}
              loadingText={content.loadingButton}
              className="mt-5"
              rightIcon={<Icon icon={ICONS.rightArrow} className="h-5 w-5" />}
            >
              {content.submitButton}
            </LoadingButton>
          </div>
        </FormProvider>
      </form>
    </div>
  );
}

export default ResetPasswordFormFields;
