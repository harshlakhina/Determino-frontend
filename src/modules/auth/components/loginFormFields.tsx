import { ICONS } from "@/common/constants/icons";
import { ROUTES } from "@/common/constants/routes";
import RHFTextField from "@/common/form/rhfTextField";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import type { LoginFormFieldsProps } from "../types";

function LoginFormFields({ content, onSubmit, loading }: LoginFormFieldsProps) {
  return (
    <div className="relative flex min-h-dvh items-start justify-center px-5 pb-10 pt-8 sm:px-8 lg:min-h-0 lg:items-center lg:px-10 lg:py-12 xl:px-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden lg:hidden">
        <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary-200/35 blur-3xl" />
        <div className="absolute -right-20 top-4 h-56 w-56 rounded-full bg-primary-100/70 blur-3xl" />
      </div>

      <form onSubmit={onSubmit} className="relative z-10 w-full max-w-[460px]">
        <header className="mb-7 text-center sm:mb-8">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-500 text-xl text-white shadow-lg shadow-primary-500/20 sm:h-14 sm:w-14 sm:text-2xl">
            <Icon icon={ICONS.user} />
          </div>

          <h2 className="text-[28px] font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500 sm:text-base">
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
                className="text-xs font-semibold text-primary-600 transition hover:text-primary-700"
              >
                {content.forgotPassword}
              </Link>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-700 to-primary-500 px-5 text-sm font-semibold text-white shadow-lg shadow-primary-500/20 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-70 sm:h-[52px] sm:text-base"
        >
          {loading ? (
            <>
              <Icon icon={ICONS.loading} className="h-5 w-5 animate-spin" />
              <span>{content.loadingButton}</span>
            </>
          ) : (
            <>
              <span>{content.submitButton}</span>
              <Icon icon={ICONS.rightArrow} className="h-5 w-5" />
            </>
          )}
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />

          <span className="whitespace-nowrap text-xs text-slate-400 sm:text-sm">
            {content.dividerText}
          </span>

          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <button
          type="button"
          className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 shadow-sm transition hover:border-primary-200 hover:bg-primary-50/40 sm:text-base"
        >
          <Icon icon={ICONS.google} className="h-5 w-5" />
          {content.googleButton}
        </button>

        <p className="mt-6 text-center text-sm text-slate-500">
          {content.dontHaveAccount}{" "}
          <Link
            to={ROUTES.signUp}
            className="font-semibold text-primary-600 transition hover:text-primary-700"
          >
            {content.signUpLink}
          </Link>
        </p>
      </form>
    </div>
  );
}

export default LoginFormFields;
