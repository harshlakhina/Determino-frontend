import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ConnectState, Question } from "./types";

const initialState: ConnectState = {
  loading: false,
  posts: [],
  error: null,
};

const connectSlice = createSlice({
  name: "connect",

  initialState,

  reducers: {
    getAllPostsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    allPostsSuccess: (state, action: PayloadAction<Question[]>) => {
      state.loading = false;
      state.posts = action.payload;
    },

    allPostsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    helpfulRequest: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isHelpful = true;
      post.helpfulCount += 1;
    },

    removeHelpfulRequest: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isHelpful = false;
      post.helpfulCount -= 1;
    },

    helpfulFailure: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isHelpful = false;
      post.helpfulCount -= 1;
    },

    removeHelpfulFailure: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (!post) return;

      post.isHelpful = true;
      post.helpfulCount += 1;
    },
  },
});

export const {
  getAllPostsRequest,
  allPostsSuccess,
  allPostsFailure,
  helpfulRequest,
  helpfulFailure,
  removeHelpfulRequest,
  removeHelpfulFailure,
} = connectSlice.actions;

export default connectSlice.reducer;
