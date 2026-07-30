import type { ApiResponse } from "@/common/types/api";

export type FocusSessionData = {
  id: string;
  plannedDurationMinutes: number;
  startedAt: string;
  status: string;
  totalPausedSeconds: number;
};

export type FocusState = {
  data: FocusSessionData | null;
  loading: boolean;
  error: string | null;
  focusSessionLoading: boolean;
  focusSessionSuccess: FocusSessionData | null;
  focusSessionError: string | null;
};

export type StartFocusSessionPayload = {
  plannedDurationMinutes: number;
};

export type FocusSessionApiResponse = ApiResponse<FocusSessionData>;
