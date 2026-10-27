import * as yup from "yup";

export const validation = {
  oldPasswordRequired: "Current password is required",
  newPasswordRequired: "New password is required",
  confirmPasswordRequired: "Confirm new password is required",
  passwordMismatch: "Passwords do not match",
  passwordMin: "Password must be at least 8 characters",
  passwordUppercase: "Password must contain at least one uppercase letter",
  passwordLowercase: "Password must contain at least one lowercase letter",
  passwordNumber: "Password must contain at least one number",
};

export const changePasswordSchema = yup
  .object({
    oldPassword: yup.string().required(validation.oldPasswordRequired),

    newPassword: yup
      .string()
      .required(validation.newPasswordRequired)
      .min(8, validation.passwordMin)
      .matches(/[A-Z]/, validation.passwordUppercase)
      .matches(/[a-z]/, validation.passwordLowercase)
      .matches(/[0-9]/, validation.passwordNumber),

    confirmPassword: yup
      .string()
      .required(validation.confirmPasswordRequired)
      .oneOf([yup.ref("newPassword")], validation.passwordMismatch),
  })
  .required();
