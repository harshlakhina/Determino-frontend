import { FormProvider, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import ForgotPasswordFormFields from "@/modules/auth/components/forgotPasswordFormFields";
import ForgotPasswordHeroSection from "@/modules/auth/components/forgotPasswordHeroSection";
import ResetPasswordFormFields from "@/modules/auth/components/resetPasswordFormFields";

import type {
  ForgotPasswordFormValues,
  ResetPasswordValues,
} from "@/modules/auth/types";

import { forgotPasswordSchema } from "@/modules/auth/utils";

import {
  forgotPasswordRequest,
  resetPasswordRequest,
} from "@/modules/auth/slice";

import { ROUTES } from "@/common/constants/routes";

function ForgotPassword() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [resetEmail, setResetEmail] = useState("");

  const {
    forgotPasswordSuccess,
    forgotPasswordLoading,
    resetPasswordLoading,
    resetPasswordSuccess,
    googleAuthLoading,
  } = useAppSelector((state) => state.auth);

  // ONLY forgot password form
  const methods = useForm<ForgotPasswordFormValues>({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const { handleSubmit } = methods;

  const onSubmit = (data: ForgotPasswordFormValues) => {
    setResetEmail(data.email);

    dispatch(
      forgotPasswordRequest({
        email: data.email,
      }),
    );
  };

  // Reset password form has its own useForm + schema
  const onResetPassword = (data: ResetPasswordValues) => {
    dispatch(
      resetPasswordRequest({
        email: data.email,
        code: data.code,
        newPassword: data.newPassword,
      }),
    );
  };

  useEffect(() => {
    if (resetPasswordSuccess) {
      navigate(ROUTES.login);
    }
  }, [resetPasswordSuccess, navigate]);

  return (
    <FormProvider {...methods}>
      <main className="flex min-h-[calc(100dvh-140px)] items-center justify-center bg-background-secondary px-3 py-5 sm:px-6 sm:py-8 lg:px-6 lg:py-10">
        <section className="mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-primary-100 bg-background-card shadow-lg shadow-primary-600/10 sm:rounded-[28px] lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:rounded-[32px]">
          <ForgotPasswordHeroSection />

          {forgotPasswordSuccess ? (
            <ResetPasswordFormFields
              email={resetEmail}
              loading={resetPasswordLoading}
              onSubmit={onResetPassword}
            />
          ) : (
            <ForgotPasswordFormFields
              onSubmit={handleSubmit(onSubmit)}
              loading={forgotPasswordLoading}
              googleAuthLoading={googleAuthLoading}
            />
          )}
        </section>
      </main>
    </FormProvider>
  );
}

export default ForgotPassword;
