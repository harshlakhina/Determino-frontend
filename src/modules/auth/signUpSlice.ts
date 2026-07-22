import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SignUpData, SignUpFinalFormValues, SignUpState } from "./types";

const initialState: SignUpState = {
  user: null,
  loading: false,
  error: null,
};
const SignUpSlice = createSlice({
  name: "SignUp",
  initialState,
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

export const { signUpFailure, signUpRequest, signUpSuccess } =
  SignUpSlice.actions;
export default SignUpSlice.reducer;
