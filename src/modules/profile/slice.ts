import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  EditProfileFormValues,
  PendingRequestData,
  PrepMate,
  ProfileData,
  ProfileState,
  UploadAvatar,
  UploadAvatarConfirmRequest,
  UploadAvatarRequest,
} from "./types";

const initialState: ProfileState = {
  profile: null,
  profileLoading: false,
  profileError: null,

  updateProfileLoading: false,
  updateProfileError: null,

  avatarUploadLoading: false,
  avatarUploadError: null,
  avatarUpload: null,

  avatarUploadConfrimLoading: false,
  avatarUploadConfirm: null,
  avatarUploadConfirmError: null,

  prepmates: [],
  prepmatesLoading: false,
  prepmatesError: null,

  pendingRequests: [],
  pendingRequestLoading: false,
  pendingRequestError: null,

  acceptConnectionLoading: {},
  acceptConnectionData: {},
  acceptConnectionError: {},

  declineConnectionLoading: {},
  declineConnectionData: {},
  declineConnectionError: {},
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    // get profile
    getProfileRequest: (state) => {
      state.profileLoading = true;
      state.profileError = null;
    },
    getProfileSuccess: (state, action: PayloadAction<ProfileData>) => {
      state.profileLoading = false;
      state.profile = action.payload;
    },
    getProfileFailure: (state, action: PayloadAction<string>) => {
      state.profileLoading = false;
      state.profileError = action.payload;
    },

    // Update Profile
    updateProfileRequest: (
      state,
      _action: PayloadAction<EditProfileFormValues>,
    ) => {
      state.updateProfileLoading = true;
      state.updateProfileError = null;
    },

    updateProfileSuccess: (state, action: PayloadAction<ProfileData>) => {
      state.updateProfileLoading = false;
      state.profile = action.payload;
    },

    updateProfileFailure: (state, action: PayloadAction<string>) => {
      state.updateProfileLoading = false;
      state.updateProfileError = action.payload;
    },

    avatarUploadRequest: (
      state,
      _action: PayloadAction<UploadAvatarRequest>,
    ) => {
      state.avatarUploadLoading = true;
      state.avatarUploadError = null;
    },

    avatarUploadSuccess: (state, action: PayloadAction<UploadAvatar>) => {
      state.avatarUploadLoading = false;
      state.avatarUpload = action.payload;
    },

    avatarUploadFailure: (state, action: PayloadAction<string>) => {
      state.avatarUploadLoading = false;
      state.avatarUploadError = action.payload;
    },

    avatarUploadConfirmRequest: (
      state,
      _action: PayloadAction<UploadAvatarConfirmRequest>,
    ) => {
      state.avatarUploadConfrimLoading = true;
      state.avatarUploadConfirmError = null;
    },

    avatarUploadConfirmSuccess: (state, action: PayloadAction<string>) => {
      state.avatarUploadConfrimLoading = false;
      state.avatarUploadConfirm = action.payload;
    },

    avatarUploadConfirmFailure: (state, action: PayloadAction<string>) => {
      state.avatarUploadConfrimLoading = false;
      state.avatarUploadConfirmError = action.payload;
    },

    getAllPrepmatesRequest: (state) => {
      state.prepmatesLoading = true;
      state.prepmatesError = null;
    },

    getAllPrepmatesSuccess: (state, action: PayloadAction<PrepMate[]>) => {
      state.prepmatesLoading = false;
      state.prepmates = action.payload;
    },

    getAllPrepmatesFailure: (state, action: PayloadAction<string>) => {
      state.prepmatesLoading = false;
      state.prepmatesError = action.payload;
    },

    getAllPendingRequestsRequest: (state) => {
      state.pendingRequestLoading = true;
      state.pendingRequestError = null;
    },

    getAllPendingRequestsSuccess: (
      state,
      action: PayloadAction<PendingRequestData[]>,
    ) => {
      state.pendingRequestLoading = false;
      state.pendingRequests = action.payload;
    },

    getAllPendingRequestsFailure: (state, action: PayloadAction<string>) => {
      state.pendingRequestLoading = false;
      state.pendingRequestError = action.payload;
    },

    acceptConnectionRequest: (state, action: PayloadAction<string>) => {
      state.acceptConnectionLoading[action.payload] = true;
      state.acceptConnectionError[action.payload] = null;
    },
    acceptConnectionSuccess: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.acceptConnectionLoading[connectionId] = false;
      state.acceptConnectionData[connectionId] = true;
    },
    acceptConnectionFaliure: (
      state,
      action: PayloadAction<{ error: string; id: string }>,
    ) => {
      state.acceptConnectionLoading[action.payload.id] = false;
      state.acceptConnectionError[action.payload.id] = action.payload.error;
    },
    removePendingRequest: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.pendingRequests = state.pendingRequests.filter(
        (request) => request.connectionId != connectionId,
      );

      delete state.acceptConnectionData[connectionId];
      delete state.acceptConnectionLoading[connectionId];
      delete state.acceptConnectionError[connectionId];
    },

    declineConnectionRequest: (state, action: PayloadAction<string>) => {
      state.declineConnectionLoading[action.payload] = true;
      state.declineConnectionError[action.payload] = null;
    },
    declineConnectionSuccess: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.declineConnectionLoading[connectionId] = false;
      state.declineConnectionData[connectionId] = true;
    },
    declineConnectionFaliure: (
      state,
      action: PayloadAction<{ error: string; id: string }>,
    ) => {
      const connectionId = action.payload.id;

      state.declineConnectionLoading[connectionId] = true;
      state.declineConnectionError[connectionId] = null;
    },
    removeDeclineRequest: (state, action: PayloadAction<string>) => {
      const connectionId = action.payload;

      state.pendingRequests = state.pendingRequests.filter(
        (request) => request.connectionId != connectionId,
      );

      delete state.declineConnectionData[connectionId];
      delete state.declineConnectionLoading[connectionId];
      delete state.declineConnectionError[connectionId];
    },
  },
});

export const {
  getProfileRequest,
  getProfileSuccess,
  getProfileFailure,
  updateProfileRequest,
  updateProfileSuccess,
  updateProfileFailure,
  avatarUploadRequest,
  avatarUploadSuccess,
  avatarUploadFailure,
  avatarUploadConfirmRequest,
  avatarUploadConfirmSuccess,
  avatarUploadConfirmFailure,
  getAllPrepmatesRequest,
  getAllPrepmatesSuccess,
  getAllPrepmatesFailure,
  getAllPendingRequestsRequest,
  getAllPendingRequestsSuccess,
  getAllPendingRequestsFailure,
  acceptConnectionRequest,
  acceptConnectionSuccess,
  acceptConnectionFaliure,
  removePendingRequest,
  declineConnectionRequest,
  declineConnectionSuccess,
  declineConnectionFaliure,
  removeDeclineRequest,
} = profileSlice.actions;
export default profileSlice.reducer;
