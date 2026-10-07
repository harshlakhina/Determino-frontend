export const PROFILE_ENDPOINTS = {
  profile: "profile/me",
  updateProfile: "profile/me",
  uploadAvatar: "profile/avatar/upload",
  uploadAvatarConfirm: "profile/avatar/confirm",
  getAllPrepmates: "connection/prepmates",
  getAllPendingRequests: "connection/request/pending",
  sendConnectionRequest: (receiverId: string) =>
    `connection/request/${receiverId}`,
  acceptConnectionRequest: (connectionId: string) =>
    `connection/request/${connectionId}/accept`,
  declineConnectionRequest: (connectionId: string) =>
    `connection/request/${connectionId}/decline`,
  getAllFriends: "chat/direct",
  publicProfile: (userId: string) => `profile/${userId}`,
};
