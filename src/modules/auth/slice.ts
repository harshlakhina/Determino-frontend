import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  LoginData,
  LoginFormValues,
  LoginState,
  SignUpData,
  SignUpFinalFormValues,
  SignUpState,
} from "./types";

const initialLoginState: LoginState = {
  user: null,
  loading: false,
  error: null,
};

const LoginSlice = createSlice({
  name: "login",
  initialState: initialLoginState,
  reducers: {
    loginRequest: (state, action: PayloadAction<LoginFormValues>) => {
      void action.payload;
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<LoginData>) => {
      state.loading = false;
      state.error = null;
      state.user = action.payload;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    logoutRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    logoutSuccess: (state) => {
      state.loading = false;
      state.user = null;
      state.error = null;
    },
    logoutFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

const initialSignUpState: SignUpState = {
  user: null,
  loading: false,
  error: null,
};

const SignUpSlice = createSlice({
  name: "signUp",
  initialState: initialSignUpState,
  reducers: {
    signUpRequest: (state, action: PayloadAction<SignUpFinalFormValues>) => {
      void action.payload;
      state.loading = true;
      state.error = null;
    },
    signUpSuccess: (state, action: PayloadAction<SignUpData>) => {
      state.loading = false;
      state.error = null;
      state.user = action.payload;
    },
    signUpFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  logoutRequest,
  logoutSuccess,
  logoutFailure,
} = LoginSlice.actions;

export const { signUpFailure, signUpRequest, signUpSuccess } =
  SignUpSlice.actions;

export const loginReducer = LoginSlice.reducer;
export const signUpReducer = SignUpSlice.reducer;
