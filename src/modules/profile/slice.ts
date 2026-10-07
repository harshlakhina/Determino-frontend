import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  EditProfileFormValues,
  FriendsData,
  FriendsDataPagination,
  GetDirectChatsRequest,
  PendingRequestData,
  PrepMate,
  ProfileData,
  ProfileState,
  PublicProfileData,
  UpdateProfileData,
  UploadAvatar,
  UploadAvatarConfirmRequest,
  UploadAvatarRequest,
} from "./types";

const initialState: ProfileState = {
  profile: null,
  profileLoading: false,
  profileError: null,

  publicProfile: null,
  publicProfileLoading: false,
  publicProfileError: null,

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
  loadMoreprepmatesLoading: false,
  prepmatesPage: 1,
  hasMoreprepmates: true,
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

  sendConnectionRequestLoading: {},
  sendConnectionRequestData: {},
  sendConnectionRequestError: {},

  friends: [],
  friendsLoading: false,
  friendsLoadingMore: false,
  friendsError: null,
  friendsHasMore: true,
  friendsNextCursor: null,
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

    getPublicProfileRequest: (state, _action: PayloadAction<string>) => {
      state.publicProfileLoading = true;
      state.publicProfileError = null;
    },
    getPublicProfileSuccess: (
      state,
      action: PayloadAction<PublicProfileData>,
    ) => {
      state.publicProfileLoading = false;
      state.publicProfile = action.payload;
    },
    getPublicProfileFailure: (state, action: PayloadAction<string>) => {
      state.publicProfileLoading = false;
      state.publicProfileError = action.payload;
    },

    // Update Profile
    updateProfileRequest: (
      state,
      _action: PayloadAction<EditProfileFormValues>,
    ) => {
      state.updateProfileLoading = true;
      state.updateProfileError = null;
    },

    updateProfileSuccess: (state, action: PayloadAction<UpdateProfileData>) => {
      state.updateProfileLoading = false;
      if (!state.profile) {
        return;
      }

      state.profile.id = action.payload.id;
      state.profile.email = action.payload.email;
      state.profile.createdAt = action.payload.createdAt;

      state.profile.profile = action.payload.profile;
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
    getAllPrepmatesSuccess: (
      state,
      action: PayloadAction<{
        prepmates: PrepMate[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.prepmatesLoading = false;
      state.prepmates = action.payload.prepmates;
      state.prepmatesPage = action.payload.page;
      state.hasMoreprepmates = action.payload.hasMore;
    },
    getAllPrepmatesFailure: (state, action: PayloadAction<string>) => {
      state.prepmatesLoading = false;
      state.prepmatesError = action.payload;
    },

    loadMorePrepmatesRequest: (
      state,
      _action: PayloadAction<{ page: number; limit: number }>,
    ) => {
      state.loadMoreprepmatesLoading = true;
      state.prepmatesError = null;
    },
    loadMorePrepmatesSuccess: (
      state,
      action: PayloadAction<{
        prepmates: PrepMate[];
        page: number;
        hasMore: boolean;
      }>,
    ) => {
      state.loadMoreprepmatesLoading = false;
      state.prepmates = [...state.prepmates, ...action.payload.prepmates];
      state.prepmatesPage = action.payload.page;
      state.hasMoreprepmates = action.payload.hasMore;
    },
    loadMorePrepmatesFailure: (state, action: PayloadAction<string>) => {
      state.loadMoreprepmatesLoading = false;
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

    sendConnectionRequest: (state, action: PayloadAction<string>) => {
      const userId = action.payload;

      state.sendConnectionRequestLoading[userId] = true;
      state.sendConnectionRequestError[userId] = null;

      if (state.publicProfile?.id === userId) {
        state.publicProfile.connection.status = "PENDING_SENT";
      }
    },

    sendConnectionRequestSuccess: (state, action: PayloadAction<string>) => {
      const userId = action.payload;

      state.sendConnectionRequestLoading[userId] = false;
      state.sendConnectionRequestData[userId] = true;
    },

    sendConnectionRequestFailure: (
      state,
      action: PayloadAction<{ error: string; id: string }>,
    ) => {
      const userId = action.payload.id;

      state.sendConnectionRequestLoading[userId] = false;
      state.sendConnectionRequestError[userId] = action.payload.error;

      if (state.publicProfile?.id === userId) {
        state.publicProfile.connection.status = "NONE";
      }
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

    getAllFriendsRequest: (
      state,
      action: PayloadAction<GetDirectChatsRequest>,
    ) => {
      state.friendsError = null;

      if (action.payload.lastActivityAt) {
        state.friendsLoadingMore = true;
      } else {
        state.friendsLoading = true;
      }
    },

    getAllFriendsSuccess: (
      state,
      action: PayloadAction<{
        data: FriendsData[];
        pagination: FriendsDataPagination;
      }>,
    ) => {
      if (state.friendsLoadingMore) {
        state.friends = [...state.friends, ...action.payload.data];
      } else {
        state.friends = action.payload.data;
      }

      state.friendsLoading = false;
      state.friendsLoadingMore = false;

      state.friendsHasMore = action.payload.pagination.hasMore;
      state.friendsNextCursor = action.payload.pagination.nextCursor;
    },

    getAllFriendsFailure: (state, action: PayloadAction<string>) => {
      state.friendsLoading = false;
      state.friendsLoadingMore = false;
      state.friendsError = action.payload;
    },

    markConversationReadRequest: (state, action: PayloadAction<string>) => {
      const friend = state.friends.find(
        (friend) => friend.conversationId === action.payload,
      );
      if (!friend) return;

      friend.unreadCount = 0;
    },

    conversationUpdatedRequest: (state, action: PayloadAction<FriendsData>) => {
      const updatedFriend = action.payload;

      state.friends = [
        updatedFriend,
        ...state.friends.filter(
          (friend) => friend.conversationId !== updatedFriend.conversationId,
        ),
      ];
    },
  },
});

export const {
  getProfileRequest,
  getProfileSuccess,
  getProfileFailure,
  getPublicProfileRequest,
  getPublicProfileSuccess,
  getPublicProfileFailure,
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
  loadMorePrepmatesRequest,
  loadMorePrepmatesSuccess,
  loadMorePrepmatesFailure,
  getAllPendingRequestsRequest,
  getAllPendingRequestsSuccess,
  getAllPendingRequestsFailure,
  acceptConnectionRequest,
  acceptConnectionSuccess,
  acceptConnectionFaliure,
  sendConnectionRequest,
  sendConnectionRequestSuccess,
  sendConnectionRequestFailure,
  removePendingRequest,
  declineConnectionRequest,
  declineConnectionSuccess,
  declineConnectionFaliure,
  removeDeclineRequest,
  getAllFriendsRequest,
  getAllFriendsSuccess,
  getAllFriendsFailure,
  markConversationReadRequest,
  conversationUpdatedRequest,
} = profileSlice.actions;
export default profileSlice.reducer;
