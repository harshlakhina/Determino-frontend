export const PROFILE_ENDPOINTS = {
  profile: "profile/me",
  updateProfile: "profile/me",
  uploadAvatar: "profile/avatar/upload",
  uploadAvatarConfirm: "profile/avatar/confirm",
  getAllPrepmates: "connection/prepmates",
  getAllPendingRequests: "connection/request/pending",
  acceptConnectionRequest: (connectionId: string) =>
    `connection/request/${connectionId}/accept`,
  declineConnectionRequest: (connectionId: string) =>
    `connection/request/${connectionId}/decline`,
  getAllFriends: "chat/direct",
};
