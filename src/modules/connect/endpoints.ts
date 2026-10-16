export const CONNECT_ENDPOINTS = {
  // ─────────────────────────────────────────────
  // Posts
  // ─────────────────────────────────────────────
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

  // ─────────────────────────────────────────────
  // Questions
  // ─────────────────────────────────────────────
  createQuestion: "post/question",
  getAllQuestions: "post/question",

  getQuestionDetail: (questionId: string) => `post/question/${questionId}`,

  createQuestionAnswer: (questionId: string) =>
    `post/question/${questionId}/answer`,

  getQuestionAnswers: (questionId: string) =>
    `post/question/${questionId}/answer`,

  voteQuestionAnswer: (answerId: string) => `post/answer/${answerId}/vote`,

  deleteVoteQuestionAnswer: (answerId: string) =>
    `post/answer/${answerId}/vote`,

  acceptAnswer: (answerId: string) => `post/answer/${answerId}/accept`,

  // ─────────────────────────────────────────────
  // Groups
  // ─────────────────────────────────────────────
  createGroup: "group",
  getAllGroups: "group",

  joinGroup: (groupId: string) => `group/${groupId}/join`,
  getAllGroupMembers: (groudId: string) => `group/${groudId}/members`,
  leaveGroup: (groupId: string) => `group/${groupId}/join`,
  updateGroup: (groupId: string) => `group/${groupId}`,
  promoteGroupMember: (groupId: string, targetUserId: string) =>
    `group/${groupId}/members/${targetUserId}/promote`,

  getGroupChatDetail: (groupId: string) => `group/${groupId}`,

  // ─────────────────────────────────────────────
  // Chat
  // ─────────────────────────────────────────────
  getActiveGroupMembers: (groupId: string) => `group/${groupId}/presence`,
  getAllChatMessages: (conversationId: string) =>
    `chat/${conversationId}/message`,

  // ─────────────────────────────────────────────
  // Challenges
  // ─────────────────────────────────────────────
  getChallenges: "challenge",
  joinChallenge: (challengeId: string) => `challenge/${challengeId}/join`,

  getChallengeLeaderboard: (challengeId: string) =>
    `challenge/${challengeId}/leaderboard`,

  getQuizQuestions: (challengeId: string) => `challenge/${challengeId}/quiz`,
  submitDailyGkQuiz: (quizId: string) => `challenge/quiz/${quizId}/submit`,
  getQuizResult: (quizId: string) => `challenge/quiz/${quizId}/result`,

  getTrendingTopics: "post/hashtags/trending",
  getTrendingGroups: "group/trending",
} as const;
