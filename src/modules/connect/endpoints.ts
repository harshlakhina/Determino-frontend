export const CONNECT_ENDPOINTS = {
  getAllPosts: "post",
  createPost: "post",
  uploadAttachmentUrl: "post/attachments/upload-url",

  postHelpful: (postId: string) => `post/${postId}/helpful`,
  deleteHelpful: (postId: string) => `post/${postId}/helpful`,

  postSave: (postId: string) => `post/${postId}/save`,

  postPollVote: (postId: string) => `post/${postId}/poll/vote`,

  getSuggestedHashtags: "post/hashtags/suggest",

  getAllComments: (postId: string) => `post/${postId}/comment`,
  postComment: (postId: string) => `post/${postId}/comment`,

  commentLike: (commentId: string) => `post/comment/${commentId}/like`,
  deleteCommentLike: (commentId: string) => `post/comment/${commentId}/like`,

  //questions
  createQuestion: "post/question",
  getAllQuestions: "post/question",
  createQuestionAnswer: (questionId: string) =>
    `post/question/${questionId}/answer`,
  getQuestionAnswers: (questionId: string) =>
    `post/question/${questionId}/answer`,

  getQuestionDetail: (questionId: string) => `post/question/${questionId}`,

  voteQuestionAnswer: (answerId: string) => `post/answer/${answerId}/vote`,
  deleteVoteQuestionAnswer: (answerId: string) =>
    `post/answer/${answerId}/vote`,

  acceptAnswer: (answerId: string) => `post/answer/${answerId}/accept`,

  //groups
  createGroup: "group",
  getAllGroups: "group",
  joinGroup: (groupId: string) => `group/${groupId}/join`,
  leaveGroup: (groudId: string) => `group/${groudId}/join`,

  getAllChatMessages: (conversationId: string) =>
    `chat/${conversationId}/message`,

  getGroupChatDetail: (groupId: string) => `group/${groupId}`,

  getChallenges: "challenge",
  joinChallenge: (challengeId: string) => `challenge/${challengeId}/join`,
};
