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
  publicPosts: (userId: string) => `profile/${userId}/post`,
  publicQuestions: (userId: string) => `profile/${userId}/question`,
  myPosts: "profile/me/post",
  myQuestions: "profile/me/question",
  mySavedPosts: "profile/me/saved-post",
  mySavedQuestions: "profile/me/saved-question",
  postHelpful: (postId: string) => `post/${postId}/helpful`,
  deleteHelpful: (postId: string) => `post/${postId}/helpful`,
  postSave: (postId: string) => `post/${postId}/save`,
  getAllComments: (postId: string) => `post/${postId}/comment`,
  postComment: (postId: string) => `post/${postId}/comment`,
  commentLike: (commentId: string) => `post/comment/${commentId}/like`,
  deleteCommentLike: (commentId: string) => `post/comment/${commentId}/like`,
};
