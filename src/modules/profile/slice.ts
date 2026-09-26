import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { EditProfileFormValues, ProfileData, ProfileState } from "./types";

const initialState: ProfileState = {
  profile: null,
  profileLoading: false,
  profileError: null,

  updateProfileLoading: false,
  updateProfileError: null,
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
  },
});

export const {
  getProfileRequest,
  getProfileSuccess,
  getProfileFailure,
  updateProfileRequest,
  updateProfileSuccess,
  updateProfileFailure,
} = profileSlice.actions;
export default profileSlice.reducer;
