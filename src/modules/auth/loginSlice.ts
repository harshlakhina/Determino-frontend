import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { LoginData, LoginFormValues, LoginState } from "./types";

const initialState: LoginState = {
  user: null,
  loading: false,
  error: null,
};

const LoginSlice = createSlice({
  name: "Login",
  initialState,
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

export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  logoutRequest,
  logoutSuccess,
  logoutFailure,
} = LoginSlice.actions;
export default LoginSlice.reducer;
