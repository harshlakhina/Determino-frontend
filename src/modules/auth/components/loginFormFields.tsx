import { ICONS } from "@/common/constants/icons";
import { ROUTES } from "@/common/constants/routes";
import RHFTextField from "@/common/form/rhfTextField";
import LoadingButton from "@/common/components/loadingButton";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import type { LoginFormFieldsProps } from "../types";
import { GoogleLogin } from "@react-oauth/google";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { googleLoginRequest } from "../slice";

function LoginFormFields({
  content,
  onSubmit,
  loading,
  googleAuthLoading,
}: LoginFormFieldsProps) {
  const dispatch = useAppDispatch();

  return (
    <div className="relative flex w-full items-center justify-center bg-white px-5 py-7 sm:px-8 sm:py-10 lg:min-h-[680px] lg:px-10 xl:px-14">
      <form onSubmit={onSubmit} className="w-full max-w-[420px]">
        {/* Badge */}
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#eeecff] px-3.5 py-1.5 text-[10px] font-medium text-[#6248df] sm:mb-5">
          <Icon icon={ICONS.star} className="h-3.5 w-3.5" />
          Welcome back!
        </div>

        {/* Header */}
        <header className="mb-6 sm:mb-8">
          <h2 className="text-[27px] font-bold leading-tight tracking-[-0.03em] text-[#111550] sm:text-[32px] xl:text-[36px]">
            Log in to continue
            <br />
            your{" "}
            <span className="relative inline-block bg-gradient-to-r from-[#6547e8] to-[#5944d8] bg-clip-text text-transparent">
              journey
              <svg
                className="pointer-events-none absolute -bottom-2 left-0 h-[8px] w-full"
                viewBox="0 0 140 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 7C19 13 32 13 46 7C60 1 73 1 87 7C101 13 114 13 126 7C132 4 136 4 138 6"
                  stroke="#6547e8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-3 max-w-[370px] text-[13px] leading-6 text-[#686d89] sm:mt-4">
            Access your account and continue building your preparation journey
            with Determino.
          </p>
        </header>

        {/* Form Fields */}
        <div className="space-y-4 sm:space-y-5">
          <RHFTextField
            name="email"
            label={content.fields.email.label}
            placeholder={content.fields.email.placeholder}
            type="email"
            autoComplete="email"
            required
          />

          <div>
            <RHFTextField
              name="password"
              label={content.fields.password.label}
              placeholder={content.fields.password.placeholder}
              type="password"
              autoComplete="current-password"
              required
            />

            <div className="mt-2 flex justify-end">
              <Link
                to={ROUTES.forgotPassword}
                className="text-[11px] font-medium text-[#6248df] transition hover:text-[#5038c7]"
              >
                {content.forgotPassword}
              </Link>
            </div>
          </div>
        </div>

        {/* Login Button */}
        <LoadingButton
          type="submit"
          loading={loading}
          loadingText={content.loadingButton}
          className="mt-5 h-12 rounded-xl text-sm sm:mt-6"
          rightIcon={<Icon icon={ICONS.rightArrow} className="h-5 w-5" />}
        >
          {content.submitButton}
        </LoadingButton>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3 sm:my-6 sm:gap-4">
          <div className="h-px flex-1 bg-[#e9e9f0]" />

          <span className="whitespace-nowrap text-[11px] text-[#898ca1]">
            {content.dividerText}
          </span>

          <div className="h-px flex-1 bg-[#e9e9f0]" />
        </div>

        {/* Google */}
        <div className="relative flex h-12 w-full items-center justify-center overflow-hidden rounded-xl">
          <GoogleLogin
            width="100%"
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

        {/* Signup */}
        <p className="mt-5 text-center text-[11px] leading-5 text-[#85889c] sm:mt-7">
          {content.dontHaveAccount}{" "}
          <Link
            to={ROUTES.signUp}
            className="font-semibold text-[#6248df] transition hover:text-[#5038c7]"
          >
            {content.signUpLink}
          </Link>
        </p>
      </form>
    </div>
  );
}

export default LoginFormFields;
