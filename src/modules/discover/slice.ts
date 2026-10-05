import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  DiscoverData,
  DiscoverRequestPayload,
  DiscoverState,
  ExamOption,
} from "./types";

const initialState: DiscoverState = {
  popularExamLoading: false,
  popularExams: [],
  popularExamError: null,

  allExamLoading: false,
  allExams: [],
  allExamError: null,

  discoverLoading: false,
  discoverData: [],
  discoverError: null,
  pagination: 0,
};

const discoverSlice = createSlice({
  name: "discover",
  initialState,
  reducers: {
    popularExamRequest: (state) => {
      state.popularExamLoading = true;
      state.popularExamError = null;
    },
    popularExamSuccess: (state, action: PayloadAction<ExamOption[]>) => {
      state.popularExamLoading = false;
      state.popularExams = action.payload;
    },
    popularExamFailure: (state, action: PayloadAction<string>) => {
      state.popularExamLoading = false;
      state.popularExamError = action.payload;
    },

    allExamsRequest: (state) => {
      state.allExamLoading = true;
      state.allExamError = null;
    },
    allExamsSuccess: (state, action: PayloadAction<ExamOption[]>) => {
      state.allExamLoading = false;
      state.allExams = action.payload;
    },
    allExamsFailure: (state, action: PayloadAction<string>) => {
      state.allExamLoading = false;
      state.allExamError = action.payload;
    },

    getDiscoverRequest: (
      state,
      _action: PayloadAction<DiscoverRequestPayload | undefined>,
    ) => {
      state.discoverLoading = true;
      state.discoverError = null;
    },
    getDiscoverSuccess: (
      state,
      action: PayloadAction<{ data: DiscoverData[]; pagination: number }>,
    ) => {
      state.discoverLoading = false;
      state.discoverData = action.payload.data;
      state.pagination = action.payload.pagination;
    },
    getDiscoverFailure: (state, action: PayloadAction<string>) => {
      state.discoverLoading = false;
      state.discoverError = action.payload;
    },
  },
});

export const {
  popularExamRequest,
  popularExamSuccess,
  popularExamFailure,
  allExamsRequest,
  allExamsSuccess,
  allExamsFailure,
  getDiscoverRequest,
  getDiscoverSuccess,
  getDiscoverFailure,
} = discoverSlice.actions;
export default discoverSlice.reducer;
