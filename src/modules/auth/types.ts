import type { FormEventHandler } from "react";
import type { ApiResponse } from "@/common/types/api";

export type LoginFormValues = {
  email: string;
  password: string;
};

export type AuthUserProfile = {
  firstName: string;
  lastName: string;
  role: string;
};

export type AuthUserAccount = {
  id: string;
  email: string;
};

export type AuthUserData = {
  accessToken: string;
  profile: AuthUserProfile;
  user: AuthUserAccount;
};

export type AuthVerification = {
  email: string;
  isEmailVerified: boolean;
  resendAvailableAt: number;
};

export type AuthState = {
  user: AuthUserData | null;
  loading: boolean;
  googleAuthLoading: boolean;
  googleAuthError: string | null;
  verification: AuthVerification | null;
  verifyEmailLoading: boolean;
  resendVerificationLoading: boolean;
  forgotPasswordLoading: boolean;
  forgotPasswordSuccess: boolean;
  resetPasswordLoading: boolean;
  resetPasswordSuccess: boolean;
  error: string | null;
};

export type LoginData = AuthUserData;
export type LoginState = AuthState;
export type LoginApiResponse = ApiResponse<AuthUserData>;

export type SignUpData = {
  email: string;
  isEmailVerified: boolean;
};

export type SignUpState = AuthState;
export type SignUpApiResponse = ApiResponse<SignUpData>;

export type SignUpFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type SignUpFinalFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type AuthFeatureItem = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export type FormFieldContent = {
  label: string;
  placeholder: string;
};

export type SignUpHeroContent = {
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  description: string;
  imageAlt: string;
  features: AuthFeatureItem[];
};

export type SignUpHeroSectionProps = {
  content: SignUpHeroContent;
};

export type SignUpFieldContent = {
  firstName: FormFieldContent;
  lastName: FormFieldContent;
  email: FormFieldContent;
  password: FormFieldContent;
  confirmPassword: FormFieldContent;
};

export type SignUpFormContent = {
  title: string;
  description: string;
  fields: SignUpFieldContent;
  termsPrefix: string;
  termsOfService: string;
  termsConnector: string;
  privacyPolicy: string;
  submitButton: string;
  dividerText: string;
  googleButton: string;
  alreadyHaveAccount: string;
  loginLink: string;
  loadingButton: string;
};

export type SignUpFormSectionProps = {
  content: SignUpFormContent;
  onSubmit: FormEventHandler<HTMLFormElement>;
  loading: boolean;
  googleAuthLoading:boolean
};

export type SignUpFormFieldsProps = {
  fields: SignUpFieldContent;
};

export type TermsAgreementFieldProps = {
  prefix: string;
  termsOfServiceText: string;
  connector: string;
  privacyPolicyText: string;
};

export type LoginHeroContent = {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  description: string;
  imageAlt: string;
  features: AuthFeatureItem[];
};

export type LoginHeroSectionProps = {
  content: LoginHeroContent;
};

export type LoginFieldContent = {
  email: FormFieldContent;
  password: FormFieldContent;
};

export type LoginFormContent = {
  title: string;
  description: string;
  fields: LoginFieldContent;
  forgotPassword: string;
  submitButton: string;
  loadingButton: string;
  dividerText: string;
  googleButton: string;
  dontHaveAccount: string;
  signUpLink: string;
};

export type LoginFormFieldsProps = {
  content: LoginFormContent;
  loading: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  googleAuthLoading: boolean;
};

export type VerifyEmailFormContent = {
  title: string;
  description: string;
  codeDescription: string;
  expiresText: string;
  verifyButton: string;
  loadingButton: string;
  resendPrefix: string;
  resendButton: string;
  dividerText: string;
  backButton: string;
};

export type VerifyEmailFormSectionProps = {
  content: VerifyEmailFormContent;
  email: string;
  loading?: boolean;
  verifyEmailLoading: boolean;
  resendVerificationLoading: boolean;
  resendAvailableAt: number;
  onVerify: (code: string) => void;
  onResend: () => void;
  onBack: () => void;
};

export type VerifyEmailFormValues = {
  email: string;
  code: string;
};

export type ResendVerificationFormValues = {
  email: string;
};

export type VerifyEmailApiResponse = ApiResponse<AuthUserData>;
export type ResendVerificationApiResponse = ApiResponse<null>;

export type ForgotPasswordFormFieldsProps = {
  loading: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  googleAuthLoading:boolean
};

export type ForgotPasswordFormValues = {
  email: string;
};

export type ResetPasswordFormFieldsProps = {
  email: string;
  loading: boolean;
  onSubmit: (data: ResetPasswordValues) => void;
};

export type ResetPasswordFormValues = {
  email: string;
  code: string;
  newPassword: string;
  confirmPassword: string;
};

export type ResetPasswordValues = {
  email: string;
  code: string;
  newPassword: string;
};
