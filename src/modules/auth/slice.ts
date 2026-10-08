import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type {
  AuthState,
  AuthUserData,
  ForgotPasswordFormValues,
  LoginFormValues,
  ResendVerificationFormValues,
  ResetPasswordValues,
  SignUpData,
  SignUpFinalFormValues,
  VerifyEmailFormValues,
} from "./types";

const initialState: AuthState = {
  user: null,
  verification: null,
  googleAuthLoading: false,
  googleAuthError: null,
  loading: false,
  verifyEmailLoading: false,
  resendVerificationLoading: false,
  forgotPasswordLoading: false,
  forgotPasswordSuccess: false,
  resetPasswordLoading: false,
  resetPasswordSuccess: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    loginRequest: (state, action: PayloadAction<LoginFormValues>) => {
      void action.payload;

      state.loading = true;
      state.error = null;
    },

    loginSuccess: (state, action: PayloadAction<AuthUserData>) => {
      state.loading = false;
      state.error = null;
      state.user = action.payload;
      state.verification = null;
    },

    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    googleLoginRequest: (state, _action: PayloadAction<string>) => {
      state.googleAuthLoading = true;
      state.googleAuthError = null;
    },
    googleLoginSuccess: (state, action: PayloadAction<AuthUserData>) => {
      state.googleAuthLoading = false;
      state.googleAuthError = null;
      state.user = action.payload;
    },
    googleLoginFailure: (state, action: PayloadAction<string>) => {
      state.googleAuthLoading = false;
      state.googleAuthError = action.payload;
    },

    signUpRequest: (state, action: PayloadAction<SignUpFinalFormValues>) => {
      void action.payload;

      state.loading = true;
      state.error = null;
    },

    signUpSuccess: (state, action: PayloadAction<SignUpData>) => {
      state.loading = false;
      state.error = null;

      state.verification = {
        email: action.payload.email,
        isEmailVerified: action.payload.isEmailVerified,
        resendAvailableAt: Date.now() + 120000,
      };
    },

    signUpFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    verifyEmailRequest: (
      state,
      _action: PayloadAction<VerifyEmailFormValues>,
    ) => {
      state.verifyEmailLoading = true;
      state.error = null;
    },

    verifyEmailSuccess: (state, action: PayloadAction<AuthUserData>) => {
      state.verifyEmailLoading = false;
      state.error = null;
      state.user = action.payload;
      state.verification = null;
    },

    verifyEmailFailure: (state, action: PayloadAction<string>) => {
      state.verifyEmailLoading = false;
      state.error = action.payload;
    },

    resendVerificationRequest: (
      state,
      _action: PayloadAction<ResendVerificationFormValues>,
    ) => {
      state.resendVerificationLoading = true;
      state.error = null;
    },

    resendVerificationSuccess: (state) => {
      state.resendVerificationLoading = false;
      state.error = null;
    },

    resendVerificationFailure: (state, action: PayloadAction<string>) => {
      state.resendVerificationLoading = false;
      state.error = action.payload;
    },

    clearVerification: (state) => {
      state.verification = null;
    },

    forgotPasswordRequest: (
      state,
      _action: PayloadAction<ForgotPasswordFormValues>,
    ) => {
      state.forgotPasswordLoading = true;
      state.forgotPasswordSuccess = false;
      state.error = null;
    },

    forgotPasswordSuccess: (state) => {
      state.forgotPasswordLoading = false;
      state.forgotPasswordSuccess = true;
      state.error = null;
    },
    forgotPasswordFailure: (state, action: PayloadAction<string>) => {
      state.forgotPasswordLoading = false;
      state.forgotPasswordSuccess = false;
      state.error = action.payload;
    },

    resetPasswordRequest: (
      state,
      _action: PayloadAction<ResetPasswordValues>,
    ) => {
      state.resetPasswordLoading = true;
      state.resetPasswordSuccess = false;
      state.error = null;
    },
    resetPasswordSuccess: (state) => {
      state.resetPasswordLoading = false;
      state.resetPasswordSuccess = true;
      state.error = null;
    },
    resetPasswordFailure: (state, action: PayloadAction<string>) => {
      state.resetPasswordLoading = false;
      state.resetPasswordSuccess = false;
      state.error = action.payload;
    },
    logoutRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    logoutSuccess: (state) => {
      state.loading = false;
      state.user = null;
      state.verification = null;
      state.verifyEmailLoading = false;
      state.resendVerificationLoading = false;
      state.error = null;
    },

    logoutFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  googleLoginRequest,
  googleLoginSuccess,
  googleLoginFailure,
  signUpRequest,
  signUpSuccess,
  signUpFailure,
  verifyEmailRequest,
  verifyEmailSuccess,
  verifyEmailFailure,
  resendVerificationRequest,
  resendVerificationSuccess,
  resendVerificationFailure,
  clearVerification,
  forgotPasswordRequest,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  resetPasswordRequest,
  resetPasswordSuccess,
  resetPasswordFailure,
  logoutRequest,
  logoutSuccess,
  logoutFailure,
} = authSlice.actions;

export const authReducer = authSlice.reducer;

export default authSlice.reducer;
