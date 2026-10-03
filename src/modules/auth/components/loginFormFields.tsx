import { ICONS } from "@/common/constants/icons";
import { ROUTES } from "@/common/constants/routes";
import RHFTextField from "@/common/form/rhfTextField";
import LoadingButton from "@/common/components/loadingButton";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import type { LoginFormFieldsProps } from "../types";

function LoginFormFields({ content, onSubmit, loading }: LoginFormFieldsProps) {
  return (
    <div className="relative flex h-full min-h-[680px] items-center justify-center bg-white px-10 py-10 xl:px-14">
      <form onSubmit={onSubmit} className="w-full max-w-[420px]">
        {/* Badge */}
        <div className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-[#eeecff] px-3.5 py-1.5 text-[10px] font-medium text-[#6248df]">
          <Icon icon={ICONS.star} className="h-3.5 w-3.5" />
          Welcome back!
        </div>

        {/* Header */}
        <header className="mb-8">
          <h2 className="text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[#111550] xl:text-[36px]">
            Log in to continue
            <br />
            your{" "}
            <span className="relative inline-block bg-gradient-to-r from-[#6547e8] to-[#5944d8] bg-clip-text text-transparent">
              journey
              <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#6547e8]" />
            </span>
          </h2>

          <p className="mt-4 max-w-[370px] text-[13px] leading-6 text-[#686d89]">
            Access your account and continue building
            <br />
            your preparation journey with Determino.
          </p>
        </header>

        {/* Form Fields */}
        <div className="space-y-5">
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
          className="mt-6 h-12 rounded-xl text-sm"
          rightIcon={<Icon icon={ICONS.rightArrow} className="h-5 w-5" />}
        >
          {content.submitButton}
        </LoadingButton>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#e9e9f0]" />

          <span className="whitespace-nowrap text-[11px] text-[#898ca1]">
            {content.dividerText}
          </span>

          <div className="h-px flex-1 bg-[#e9e9f0]" />
        </div>

        {/* Google */}
        <button
          type="button"
          className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#e2e2eb] bg-white text-sm font-medium text-[#333653] transition hover:bg-[#fafaff] hover:border-[#d5d2f5]"
        >
          <Icon icon={ICONS.google} className="h-5 w-5" />

          {content.googleButton}
        </button>

        {/* Signup */}
        <p className="mt-7 text-center text-[11px] text-[#85889c]">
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
