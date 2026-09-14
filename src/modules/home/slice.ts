import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  FinishSessionSuccessPayload,
  FocusSessionData,
  FocusState,
  SessionEndType,
  StartFocusSessionPayload,
} from "./types";

const initialState: FocusState = {
  session: null,

  loading: false,

  startLoading: false,
  pauseLoading: false,
  resumeLoading: false,
  finishLoading: false,

  error: null,

  showSuccessModal: false,
  sessionEndType: null,

  isFinishing: false,

  analyticsLoading: false,
  analyticsData: null,
  analticsFailure: null,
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
      action: PayloadAction<FocusSessionData | null>,
    ) => {
      state.loading = false;
      state.session = action.payload;
    },

    checkCurrentSessionFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    startFocusSessionRequest: (
      state,
      _action: PayloadAction<StartFocusSessionPayload>,
    ) => {
      state.startLoading = true;
      state.error = null;
    },

    startFocusSessionSuccess: (
      state,
      action: PayloadAction<FocusSessionData>,
    ) => {
      state.startLoading = false;
      state.session = action.payload;
    },

    startFocusSessionFailure: (state, action: PayloadAction<string>) => {
      state.startLoading = false;
      state.error = action.payload;
    },

    pauseSessionRequest: (state) => {
      state.pauseLoading = true;
      state.error = null;
    },

    pauseSessionSuccess: (state, action: PayloadAction<FocusSessionData>) => {
      state.pauseLoading = false;
      state.session = action.payload;
    },

    pauseSessionFailure: (state, action: PayloadAction<string>) => {
      state.pauseLoading = false;
      state.error = action.payload;
    },

    resumeSessionRequest: (state) => {
      state.resumeLoading = true;
      state.error = null;
    },

    resumeSessionSuccess: (state, action: PayloadAction<FocusSessionData>) => {
      state.resumeLoading = false;
      state.session = action.payload;
    },

    resumeSessionFailure: (state, action: PayloadAction<string>) => {
      state.resumeLoading = false;
      state.error = action.payload;
    },

    finishSessionRequest: (state, _action: PayloadAction<SessionEndType>) => {
      state.finishLoading = true;
      state.error = null;
    },

    finishSessionSuccess: (
      state,
      action: PayloadAction<FinishSessionSuccessPayload>,
    ) => {
      state.finishLoading = false;
      state.isFinishing = false;
      state.showSuccessModal = true;
      state.sessionEndType = action.payload.endType;
    },

    finishSessionFailure: (state, action: PayloadAction<string>) => {
      state.finishLoading = false;
      state.error = action.payload;
      state.isFinishing = false;
    },

    sessionExpired: (state) => {
      state.isFinishing = true;
    },

    closeSuccessModal: (state) => {
      state.showSuccessModal = false;
    },
    clearSession: (state) => {
      state.session = null;
    },

    analyticsRequest: (state) => {
      state.analyticsLoading = true;
      state.analticsFailure = null;
    },
    analyticsSuccess: (state, action) => {
      state.analyticsLoading = false;
      state.analyticsData = action.payload;
    },

    analyticsFailure: (state, action) => {
      state.analyticsLoading = false;
      state.analticsFailure = action.payload;
    },
  },
});

export const {
  checkCurrentSessionRequest,
  checkCurrentSessionSuccess,
  checkCurrentSessionFailure,

  startFocusSessionRequest,
  startFocusSessionSuccess,
  startFocusSessionFailure,

  pauseSessionRequest,
  pauseSessionSuccess,
  pauseSessionFailure,

  resumeSessionRequest,
  resumeSessionSuccess,
  resumeSessionFailure,

  finishSessionRequest,
  finishSessionSuccess,
  finishSessionFailure,

  sessionExpired,

  closeSuccessModal,
  clearSession,

  analyticsRequest,
  analyticsFailure,
  analyticsSuccess,
} = focusSlice.actions;

export default focusSlice.reducer;
