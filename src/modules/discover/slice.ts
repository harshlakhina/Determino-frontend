import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  DiscoverData,
  DiscoverRequestPayload,
  DiscoverState,
  ExamOption,
  LoadMoreDiscoverSuccessPayload,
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
  discoverPagination: {
    page: 1,
    limit: 10,
    hasMore: true,
    totalData: 0,
    loadMoreLoading: false,
  },

  acceptConnectionLoading: {},
  acceptConnectionData: {},
  acceptConnectionError: {},

  sendConnectionLoading: {},
  sendConnectionData: {},
  sendConnectionError: {},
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
      action: PayloadAction<{ data: DiscoverData[]; totalLength: number }>,
    ) => {
      state.discoverLoading = false;
      state.discoverData = action.payload.data;
      state.discoverPagination.totalData = action.payload.totalLength;

      state.discoverPagination.page = 1;
      state.discoverPagination.hasMore =
        action.payload.data.length === state.discoverPagination.limit;
    },
    getDiscoverFailure: (state, action: PayloadAction<string>) => {
      state.discoverLoading = false;
      state.discoverError = action.payload;
    },

    loadMoreDiscoverRequest: (
      state,
      _action: PayloadAction<DiscoverRequestPayload | undefined>,
    ) => {
      state.discoverPagination.loadMoreLoading = true;
      state.discoverError = null;
    },

    loadMoreDiscoverSuccess: (
      state,
      action: PayloadAction<LoadMoreDiscoverSuccessPayload>,
    ) => {
      state.discoverPagination.loadMoreLoading = false;

      state.discoverData = [...state.discoverData, ...action.payload.data];

      state.discoverPagination.page = action.payload.page;

      state.discoverPagination.hasMore =
        action.payload.data.length === state.discoverPagination.limit;
    },

    loadMoreDiscoverFailure: (state, action: PayloadAction<string>) => {
      state.discoverPagination.loadMoreLoading = false;
      state.discoverError = action.payload;
    },

    acceptConnectionRequest: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.acceptConnectionLoading[connectionId] = true;

      const user = state.discoverData.find(
        (data) => data.connection.connectionId === connectionId,
      );

      if (user) {
        user.connection.status = "ACCEPTED";
      }

      state.acceptConnectionError[connectionId] = null;
    },
    acceptConnectionSuccess: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.acceptConnectionLoading[connectionId] = false;
      state.acceptConnectionError[connectionId] = null;
    },
    acceptConnectionFailure: (
      state,
      action: PayloadAction<{ id: string; error: string }>,
    ) => {
      const connectionId = action.payload.id;

      state.acceptConnectionLoading[connectionId] = false;

      const user = state.discoverData.find(
        (data) => data.connection.connectionId === connectionId,
      );

      if (user) {
        user.connection.status = "PENDING_RECEIVED";
      }

      state.acceptConnectionError[connectionId] = action.payload.error;
    },

    sendConnectionRequest: (state, action: PayloadAction<string>) => {
      const receiverId = action.payload;

      state.sendConnectionLoading[receiverId] = true;
      state.sendConnectionError[receiverId] = null;

      const receiver = state.discoverData.find(
        (data) => data.user.id === receiverId,
      );

      if (receiver) {
        receiver.connection.status = "PENDING_SENT";
      }
    },

    sendConnectionSuccess: (state, action: PayloadAction<string>) => {
      const receiverId = action.payload;

      state.sendConnectionLoading[receiverId] = false;
      state.sendConnectionError[receiverId] = null;
    },

    sendConnectionFailure: (
      state,
      action: PayloadAction<{ id: string; error: string }>,
    ) => {
      const receiverId = action.payload.id;

      state.sendConnectionLoading[receiverId] = false;
      state.sendConnectionError[receiverId] = action.payload.error;

      const receiver = state.discoverData.find(
        (data) => data.user.id === receiverId,
      );

      if (receiver) {
        receiver.connection.status = "NONE";
      }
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
  loadMoreDiscoverRequest,
  loadMoreDiscoverSuccess,
  loadMoreDiscoverFailure,
  acceptConnectionRequest,
  acceptConnectionSuccess,
  acceptConnectionFailure,
  sendConnectionRequest,
  sendConnectionSuccess,
  sendConnectionFailure,
} = discoverSlice.actions;
export default discoverSlice.reducer;
