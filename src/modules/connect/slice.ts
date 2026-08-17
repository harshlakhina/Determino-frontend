import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  ConnectState,
  CreatePostPayload,
  CreatePostResponse,
  Question,
  UploadAttachmentResponse,
  UploadAttachmentUrlPayload,
} from "./types";

const initialState: ConnectState = {
  loading: false,
  posts: [],
  error: null,

  createPostLoading: false,
  createPostData: null,
  createPostError: null,

  uploadAttachmentLoading: false,
  uploadAttachmentData: [],
  uploadAttachmentError: null,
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

    createPostRequest: (state, _action: PayloadAction<CreatePostPayload>) => {
      state.createPostLoading = true;
      state.createPostError = null;
    },
    createPostSuccess: (state, action: PayloadAction<CreatePostResponse>) => {
      state.createPostLoading = false;
      state.createPostData = action.payload;
    },
    createPostFailure: (state, action: PayloadAction<string>) => {
      state.createPostLoading = false;
      state.createPostError = action.payload;
    },

    uploadAttachmentRequest: (
      state,
      _action: PayloadAction<UploadAttachmentUrlPayload>,
    ) => {
      state.uploadAttachmentLoading = true;
      state.uploadAttachmentError = null;
    },

    uploadAttachmentSuccess: (
      state,
      action: PayloadAction<UploadAttachmentResponse>,
    ) => {
      state.uploadAttachmentLoading = false;

      state.uploadAttachmentData.push(action.payload);
    },

    uploadAttachmentFailure: (state, action: PayloadAction<string>) => {
      state.uploadAttachmentLoading = false;
      state.uploadAttachmentError = action.payload;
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

  createPostRequest,
  createPostFailure,
  createPostSuccess,

  uploadAttachmentRequest,
  uploadAttachmentSuccess,
  uploadAttachmentFailure,
} = connectSlice.actions;
export default connectSlice.reducer;
