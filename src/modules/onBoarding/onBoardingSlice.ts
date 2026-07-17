import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { OnBoardingData, OnBoardingState } from "./types";

const initialState: OnBoardingState = {
  user: null,
  loading: false,
  error: null,
};
const OnBoardingSlice = createSlice({
  name: "OnBoarding",
  initialState,
  reducers: {
    onBoardingRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    onBoardingSuccess: (state, action: PayloadAction<OnBoardingData>) => {
      state.loading = false;
      state.error = null;
      state.user = action.payload;
    },
    onBoardingFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { onBoardingRequest, onBoardingSuccess, onBoardingFailure } =
  OnBoardingSlice.actions;
export default OnBoardingSlice.reducer;
