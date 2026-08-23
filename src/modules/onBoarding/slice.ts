import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  ExamOption,
  Goal,
  OnBoardingData,
  OnBoardingState,
  OnBoardingStepPayload,
} from "./types";

const initialState: OnBoardingState = {
  user: null,
  loading: false,
  error: null,
  submitStepsLoading: false,
  submitStepsError: null,

  popularExamLoading: false,
  popularExamSuccess: null,
  popularExamError: null,

  allExamLoading: false,
  allExamSuccess: null,
  allExamError: null,

  allGoalsLoading: false,
  allGoalsSuccess: null,
  allGoalsError: null,
};

const OnBoardingSlice = createSlice({
  name: "OnBoarding",
  initialState,
  reducers: {
    onBoardingRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    submitOnBoardingSteps: (
      state,
      action: PayloadAction<OnBoardingStepPayload>,
    ) => {
      void action.payload;
      state.submitStepsLoading = true;
      state.submitStepsError = null;
    },
    onBoardingSuccess: (state, action: PayloadAction<OnBoardingData>) => {
      state.loading = false;
      state.submitStepsLoading = false;
      state.submitStepsError = null;
      state.error = null;
      state.user = action.payload;
    },
    onBoardingFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.submitStepsLoading = false;
      state.submitStepsError = action.payload;
      state.error = action.payload;
    },

    getPopularExamRequest: (state) => {
      state.popularExamLoading = true;
      state.popularExamError = null;
    },
    popularExamSuccess: (state, action: PayloadAction<ExamOption[]>) => {
      state.popularExamLoading = false;
      state.popularExamSuccess = action.payload;
    },
    popularExamFailure: (state, action: PayloadAction<string>) => {
      state.popularExamLoading = false;
      state.popularExamError = action.payload;
    },

    getAllExamRequest: (state) => {
      state.allExamLoading = true;
      state.allExamError = null;
    },
    allExamSuccess: (state, action: PayloadAction<ExamOption[]>) => {
      state.allExamLoading = false;
      state.allExamSuccess = action.payload;
    },
    allExamFailure: (state, action: PayloadAction<string>) => {
      state.allExamLoading = false;
      state.allExamError = action.payload;
    },

    getAllGoalsRequest: (state) => {
      state.allGoalsLoading = true;
      state.allGoalsError = null;
    },
    allGoals: (state, action: PayloadAction<Goal[]>) => {
      state.allGoalsSuccess = action.payload;
      state.allGoalsLoading = false;
    },
    allGoalsError: (state, action: PayloadAction<string>) => {
      state.allGoalsLoading = false;
      state.allGoalsError = action.payload;
    },
  },
});

export const {
  onBoardingRequest,
  onBoardingSuccess,
  onBoardingFailure,
  submitOnBoardingSteps,
  getPopularExamRequest,
  popularExamSuccess,
  popularExamFailure,
  getAllExamRequest,
  allExamSuccess,
  allExamFailure,
  getAllGoalsRequest,
  allGoals,
  allGoalsError,
} = OnBoardingSlice.actions;

export const onBoardingReducer = OnBoardingSlice.reducer;
export default OnBoardingSlice.reducer;
