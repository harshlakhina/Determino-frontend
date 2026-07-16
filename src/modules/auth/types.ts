import type { FormEventHandler } from "react";

export type SignUpFormValues = {
  fullName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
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
};

export type SignUpFormSectionProps = {
  content: SignUpFormContent;
  onSubmit: FormEventHandler<HTMLFormElement>;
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
