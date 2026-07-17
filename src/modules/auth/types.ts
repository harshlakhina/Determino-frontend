import type { FormEventHandler } from "react";

export type LoginFormValues = {
  email: string;
  password: string;
};

export type LoginData = {
  accessToken: string;
  profile: {
    firstName: string;
    lastName: string;
    role: string;
  };
  user: {
    id: string;
    email: string;
  };
};

export type LoginState = {
  user: LoginData | null;
  loading: boolean;
  error: string | null;
};

export type LoginApiResponse = {
  data: LoginData;
};

export type LoginApiErrorResponse = {
  message?: string;
};

export type SignUpData = {
  accessToken: string;
  profile: {
    firstName: string;
    lastName: string;
    role: string;
  };
  user: {
    id: string;
    email: string;
  };
};

export type SignUpState = {
  user: SignUpData | null;
  loading: boolean;
  error: string | null;
};

export type SignUpApiResponse = {
  data: SignUpData;
};

export type SignUpApiErrorResponse = {
  message?: string;
};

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

type SignUpHeroContent = {
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  description: string;
  imageAlt: string;
  features: Array<{
    id: string;
    icon: string;
    title: string;
    description: string;
  }>;
};

export type SignUpHeroSectionProps = {
  content: SignUpHeroContent;
};

type SignUpFormContent = {
  title: string;
  description: string;
  fields: {
    firstName: {
      label: string;
      placeholder: string;
    };
    lastName: {
      label: string;
      placeholder: string;
    };
    email: {
      label: string;
      placeholder: string;
    };
    password: {
      label: string;
      placeholder: string;
    };
    confirmPassword: {
      label: string;
      placeholder: string;
    };
  };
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
};

type SignUpFieldContent = {
  firstName: {
    label: string;
    placeholder: string;
  };
  lastName: {
    label: string;
    placeholder: string;
  };
  email: {
    label: string;
    placeholder: string;
  };
  password: {
    label: string;
    placeholder: string;
  };
  confirmPassword: {
    label: string;
    placeholder: string;
  };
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

type LoginHeroContent = {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  description: string;
  imageAlt: string;
  features: Array<{
    id: string;
    icon: string;
    title: string;
    description: string;
  }>;
};

export type LoginHeroSectionProps = {
  content: LoginHeroContent;
};

type LoginFormContent = {
  title: string;
  description: string;
  fields: {
    email: {
      label: string;
      placeholder: string;
    };
    password: {
      label: string;
      placeholder: string;
    };
  };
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
};
