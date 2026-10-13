import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

import LoadingButton from "@/common/components/loadingButton";
import { ICONS } from "@/common/constants/icons";
import { ROUTES } from "@/common/constants/routes";

import SignUpFormFields from "./signUpFormFields";
import TermsAgreementField from "./termsAgreementField";

import type { SignUpFormSectionProps } from "../types";
import { GoogleLogin } from "@react-oauth/google";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { googleLoginRequest } from "../slice";

function SignUpFormSection({
  content,
  onSubmit,
  loading,
  googleAuthLoading,
}: SignUpFormSectionProps) {
  const dispatch = useAppDispatch();

  return (
    <div className="relative flex w-full items-center justify-center bg-white px-5 py-7 sm:px-8 sm:py-10 lg:min-h-[680px] lg:px-8 xl:px-12">
      <form onSubmit={onSubmit} className="w-full max-w-[400px]">
        {/* Intro */}
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#eeecff] px-3 py-1.5 text-[9px] font-medium text-[#6248df]">
          <Icon icon={ICONS.star} className="h-3 w-3" />
          Welcome to Determino!
        </div>

        {/* Heading */}
        <header className="mb-5 sm:mb-6">
          <h2 className="text-[27px] font-bold leading-tight tracking-[-0.03em] text-[#111550] sm:text-[32px]">
            Create your{" "}
            <span className="relative inline-block bg-gradient-to-r from-[#6547e8] to-[#5944d8] bg-clip-text text-transparent">
              account
              <svg
                className="pointer-events-none absolute -bottom-2 left-0 h-[8px] w-full"
                viewBox="0 0 160 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 7C21 13 36 13 52 7C68 1 83 1 99 7C115 13 130 13 144 7C151 4 156 4 158 6"
                  fill="none"
                  stroke="#6547e8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-3 max-w-[350px] text-[11px] leading-5 text-[#686d89] sm:text-xs">
            {content.description}
          </p>
        </header>

        {/* Form fields */}
        <SignUpFormFields fields={content.fields} />

        {/* Terms */}
        <div className="mt-3">
          <TermsAgreementField
            prefix={content.termsPrefix}
            termsOfServiceText={content.termsOfService}
            connector={content.termsConnector}
            privacyPolicyText={content.privacyPolicy}
          />
        </div>

        {/* Submit */}
        <LoadingButton
          type="submit"
          loading={loading}
          loadingText={content.loadingButton}
          className="mt-4 h-11 rounded-lg text-xs sm:text-sm"
          rightIcon={<Icon icon={ICONS.rightArrow} className="h-4 w-4" />}
        >
          {content.submitButton}
        </LoadingButton>

        {/* Divider */}
        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#e9e9f0]" />

          <span className="whitespace-nowrap text-[9px] text-[#898ca1]">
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

        {/* Login */}
        <p className="mt-5 text-center text-[10px] leading-5 text-[#85889c] sm:mt-6 sm:text-[11px]">
          {content.alreadyHaveAccount}{" "}
          <Link
            to={ROUTES.login}
            className="font-semibold text-[#6248df] transition hover:text-[#5038c7]"
          >
            {content.loginLink}
          </Link>
        </p>
      </form>
    </div>
  );
}

export default SignUpFormSection;
