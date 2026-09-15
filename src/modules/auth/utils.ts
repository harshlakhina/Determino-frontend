import * as yup from "yup";
import { STRINGS } from "@/common/constants/string";

const validation = STRINGS.auth.validation;

export const signUpSchema = yup
  .object({
    firstName: yup
      .string()
      .trim()
      .required(validation.firstNameRequired)
      .min(3, validation.firstNameMin),

    lastName: yup.string().trim().required(validation.lastNameRequired),

    email: yup
      .string()
      .trim()
      .required(validation.emailRequired)
      .email(validation.emailInvalid),

    password: yup
      .string()
      .required(validation.passwordRequired)
      .min(8, validation.passwordMin)
      .matches(/[A-Z]/, validation.passwordUppercase)
      .matches(/[a-z]/, validation.passwordLowercase)
      .matches(/[0-9]/, validation.passwordNumber),

    confirmPassword: yup
      .string()
      .required(validation.confirmPasswordRequired)
      .oneOf([yup.ref("password")], validation.passwordsMismatch),

    terms: yup.boolean().oneOf([true], validation.termsRequired).required(),
  })
  .required();

export const loginSchema = yup
  .object({
    email: yup
      .string()
      .trim()
      .required(validation.emailRequired)
      .email(validation.emailInvalid),

    password: yup.string().required(validation.passwordRequired),
  })
  .required();

export const forgotPasswordSchema = yup
  .object({
    email: yup
      .string()
      .trim()
      .required(validation.emailRequired)
      .email(validation.emailInvalid),
  })
  .required();

export const resetPasswordSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required(validation.emailRequired)
    .email(validation.emailInvalid),

  code: yup
    .string()
    .required(validation.resetPasswordCodeRequired)
    .matches(/^\d{6}$/, validation.resetPasswordCodeInvalid),

  newPassword: yup
    .string()
    .required(validation.passwordRequired)
    .min(8, validation.passwordMin)
    .matches(/[A-Z]/, validation.passwordUppercase)
    .matches(/[a-z]/, validation.passwordLowercase)
    .matches(/[0-9]/, validation.passwordNumber),

  confirmPassword: yup
    .string()
    .required(validation.confirmPasswordRequired)
    .oneOf([yup.ref("newPassword")], validation.passwordsMismatch),
});
