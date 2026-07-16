import * as yup from "yup";

export const signUpSchema = yup
  .object({
    fullName: yup
      .string()
      .trim()
      .required("Full name is required")
      .min(3, "Full name must be at least 3 characters"),

    lastName: yup.string().trim().required("Last name is required"),

    email: yup
      .string()
      .trim()
      .required("Email is required")
      .email("Please enter a valid email address"),

    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "Password must contain one uppercase letter")
      .matches(/[a-z]/, "Password must contain one lowercase letter")
      .matches(/[0-9]/, "Password must contain one number"),

    confirmPassword: yup
      .string()
      .required("Please confirm your password")
      .oneOf([yup.ref("password")], "Passwords do not match"),

    terms: yup
      .boolean()
      .oneOf([true], "Please accept the terms and conditions")
      .required(),
  })
  .required();

export const loginSchema = yup
  .object({
    email: yup
      .string()
      .trim()
      .required("Email is required")
      .email("Please enter a valid email address"),

    password: yup.string().required("Password is required"),
  })
  .required();
