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

import SignUpHeroSection from "../components/signUpHeroSection";
import SignUpFormSection from "../components/signUpFormSection";
import VerifyEmailFormSection from "../components/verifyEmailFormSection";

const signUpContent = STRINGS.auth.signUp;

function SignUpPage() {
  const dispatch = useAppDispatch();

  const {
    loading,
    verification,
    verifyEmailLoading,
    resendVerificationLoading,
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
      <main className="min-h-dvh bg-background-secondary lg:flex lg:items-center lg:justify-center lg:px-6 lg:py-10">
        <section className="mx-auto w-full max-w-6xl overflow-hidden bg-background-card lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:rounded-[32px] lg:border lg:border-primary-100 lg:shadow-lg lg:shadow-primary-600/10">
          <SignUpHeroSection content={signUpContent.hero} />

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
            />
          )}
        </section>
      </main>
    </FormProvider>
  );
}

export default SignUpPage;
