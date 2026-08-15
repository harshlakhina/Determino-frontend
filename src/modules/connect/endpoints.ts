export const CONNECT_ENDPOINTS = {
  getAllPosts: "post",
  postHelpful: (postId: string) => `post/${postId}/helpful`,
  deleteHelpful: (postId: string) => `post/${postId}/helpful`,
};
