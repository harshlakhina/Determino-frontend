import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import type { SignUpFormValues } from "../types";
import {
  resendVerificationRequest,
  signUpRequest,
  verifyEmailRequest,
  clearVerification,
} from "../slice";
import { signUpSchema } from "../utils";

import SignUpFormSection from "../components/signUpFormSection";
import VerifyEmailFormSection from "../components/verifyEmailFormSection";
import LoginHeroSection from "../components/loginHeroSection";

const signUpContent = STRINGS.auth.signUp;
const loginContent = STRINGS.auth.login;

function SignUpPage() {
  const dispatch = useAppDispatch();

  const {
    loading,
    verification,
    verifyEmailLoading,
    resendVerificationLoading,
    googleAuthLoading,
  } = useAppSelector((state) => state.auth);

  const formMethods = useForm<SignUpFormValues>({
    resolver: yupResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const { handleSubmit } = formMethods;

  const showVerifyEmail = verification?.isEmailVerified === false;

  const handleSignUp = (formValues: SignUpFormValues) => {
    const { firstName, lastName, password, email } = formValues;

    dispatch(
      signUpRequest({
        firstName,
        lastName,
        password,
        email,
      }),
    );
  };

  const handleVerifyEmail = (code: string) => {
    if (!verification) {
      return;
    }

    dispatch(
      verifyEmailRequest({
        email: verification.email,
        code,
      }),
    );
  };

  const handleResendVerification = () => {
    if (!verification) {
      return;
    }

    dispatch(
      resendVerificationRequest({
        email: verification.email,
      }),
    );
  };

  const handleBackToSignUp = () => {
    dispatch(clearVerification());
  };

  return (
    <FormProvider {...formMethods}>
      <main className="min-h-dvh bg-[#f5f4fc] px-4 py-6 sm:px-6 lg:flex lg:items-center lg:justify-center lg:px-8 lg:py-8">
        <section className="mx-auto grid min-h-[680px] w-full max-w-[1180px] overflow-hidden rounded-[28px] bg-white shadow-[0_25px_70px_rgba(47,40,120,0.12)] lg:grid-cols-[1.05fr_0.95fr]">
          <LoginHeroSection content={loginContent.hero} />

          {showVerifyEmail ? (
            <VerifyEmailFormSection
              content={STRINGS.auth.verifyEmail}
              email={verification.email}
              verifyEmailLoading={verifyEmailLoading}
              resendVerificationLoading={resendVerificationLoading}
              resendAvailableAt={verification.resendAvailableAt}
              onVerify={handleVerifyEmail}
              onResend={handleResendVerification}
              onBack={handleBackToSignUp}
            />
          ) : (
            <SignUpFormSection
              content={signUpContent.form}
              onSubmit={handleSubmit(handleSignUp)}
              loading={loading}
              googleAuthLoading={googleAuthLoading}
            />
          )}
        </section>
      </main>
    </FormProvider>
  );
}

export default SignUpPage;
