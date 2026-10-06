export const DISCOVER_ENDPOINTS = {
  getPopularExam: "exams/popular",
  getAllExam: "exams",
  getDiscover: "discover",
  acceptConnectionRequest: (connectionId: string) =>
    `connection/request/${connectionId}/accept`,
  sendConnectionRequest: (receiverId: string) =>
    `connection/request/${receiverId}`,
};
