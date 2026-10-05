import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DiscoverState, ExamOption } from "./types";

const initialState: DiscoverState = {
  popularExamLoading: false,
  popularExams: [],
  popularExamError: null,

  allExamLoading: false,
  allExams: [],
  allExamError: null,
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
  },
});

export const {
  popularExamRequest,
  popularExamSuccess,
  popularExamFailure,
  allExamsRequest,
  allExamsSuccess,
  allExamsFailure,
} = discoverSlice.actions;
export default discoverSlice.reducer;
