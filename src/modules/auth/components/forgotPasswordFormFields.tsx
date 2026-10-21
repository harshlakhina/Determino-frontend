import { ICONS } from "@/common/constants/icons";
import { ROUTES } from "@/common/constants/routes";
import RHFTextField from "@/common/form/rhfTextField";
import LoadingButton from "@/common/components/loadingButton";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import type { ForgotPasswordFormFieldsProps } from "../types";
import { STRINGS } from "@/common/constants/string";
import { googleLoginRequest } from "../slice";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { GoogleLogin } from "@react-oauth/google";

function ForgotPasswordFormFields({
  onSubmit,
  loading,
  googleAuthLoading,
}: ForgotPasswordFormFieldsProps) {
  const dispatch = useAppDispatch();

  const content = STRINGS.auth.forgotPassword.form;
  return (
    <div className="relative flex items-start justify-center px-5 pb-10 pt-8 sm:px-8 lg:min-h-0 lg:items-center lg:px-10 lg:py-12 xl:px-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden lg:hidden">
        <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary-200/35 blur-3xl" />
        <div className="absolute -right-20 top-4 h-56 w-56 rounded-full bg-primary-100/70 blur-3xl" />
      </div>

      <form onSubmit={onSubmit} className="relative z-10 w-full max-w-[460px]">
        <div className="mb-6">
          <Link
            to={ROUTES.login}
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-primary-600 transition-colors hover:text-primary-700"
          >
            <Icon
              icon={ICONS.leftArrow}
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            <span>{content.loginLink}</span>
          </Link>
        </div>

        <header className="mb-7 text-center sm:mb-8">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-500 text-xl text-common-white shadow-lg shadow-primary-500/20 sm:h-14 sm:w-14 sm:text-2xl">
            <Icon icon={ICONS.email} />
          </div>

          <h2 className="text-[28px] font-bold leading-tight tracking-tight text-text-primary sm:text-3xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-text-secondary sm:text-base">
            {content.description}
          </p>
        </header>

        <div className="space-y-4">
          <RHFTextField
            name="email"
            label={content.fields.email.label}
            placeholder={content.fields.email.placeholder}
            type="email"
            autoComplete="email"
            required
          />
        </div>

        <LoadingButton
          type="submit"
          loading={loading}
          loadingText={content.loadingButton}
          className="mt-5"
          rightIcon={<Icon icon={ICONS.rightArrow} className="h-5 w-5" />}
        >
          {content.submitButton}
        </LoadingButton>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-border-default" />

          <span className="whitespace-nowrap text-xs text-text-tertiary sm:text-sm">
            {content.dividerText}
          </span>

          <div className="h-px flex-1 bg-border-default" />
        </div>

        <div className="relative flex h-12 w-full items-center justify-center overflow-hidden rounded-xl">
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              const idToken = credentialResponse.credential;

              if (!idToken) {
                return;
              }

              dispatch(googleLoginRequest(idToken));
            }}
            onError={() => {
              console.log("Google Login Failed");
            }}
          />

          {googleAuthLoading && (
            <div className="absolute inset-0 z-10 flex h-12 items-center justify-center rounded-xl border border-[#e2e2eb] bg-white">
              <div className="flex items-center gap-2 text-sm font-medium text-[#333653]">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#7254FF] border-t-transparent" />
                <span>Signing in...</span>
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-text-secondary">
          {content.rememberPassword}{" "}
          <Link
            to={ROUTES.login}
            className="font-semibold text-primary-600 transition hover:text-primary-700"
          >
            {content.loginLink}
          </Link>
        </p>
      </form>
    </div>
  );
}

export default ForgotPasswordFormFields;
