import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  EditProfileFormValues,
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
} = profileSlice.actions;
export default profileSlice.reducer;
