import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  FocusSessionData,
  FocusState,
  StartFocusSessionPayload,
} from "./types";

const initialState: FocusState = {
  data: null,
  loading: false,
  error: null,
  focusSessionLoading: false,
  focusSessionSuccess: null,
  focusSessionError: null,
};

const focusSlice = createSlice({
  name: "focus",
  initialState,
  reducers: {
    checkCurrentSessionRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    checkCurrentSessionSuccess: (
      state,
      action: PayloadAction<FocusSessionData>,
    ) => {
      state.data = action.payload;
      state.loading = false;
    },
    checkCurrentSessionFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    startFocusSessionRequest: (
      state,
      _action: PayloadAction<StartFocusSessionPayload>,
    ) => {
      state.focusSessionLoading = true;
      state.focusSessionError = null;
    },
    startFocusSessionSuccess: (
      state,
      action: PayloadAction<FocusSessionData>,
    ) => {
      state.focusSessionLoading = false;
      state.focusSessionSuccess = action.payload;
    },
    startFocusSessionFailure: (state, action: PayloadAction<string>) => {
      state.focusSessionLoading = false;
      state.focusSessionError = action.payload;
    },
  },
});

export const {
  checkCurrentSessionRequest,
  checkCurrentSessionSuccess,
  checkCurrentSessionFailure,
  startFocusSessionRequest,
  startFocusSessionFailure,
  startFocusSessionSuccess,
} = focusSlice.actions;
export default focusSlice.reducer;
