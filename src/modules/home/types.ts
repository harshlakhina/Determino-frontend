import type { ApiResponse } from "@/common/types/api";

export type FocusSessionData = {
  id: string;
  plannedDurationMinutes: number;
  startedAt: string;
  pausedAt: string | null;
  status: "RUNNING" | "PAUSED" | "FINISHED";
  totalPausedSeconds: number;
};

export type FocusState = {
  session: FocusSessionData | null;

  loading: boolean;

  startLoading: boolean;
  pauseLoading: boolean;
  resumeLoading: boolean;
  finishLoading: boolean;

  error: string | null;

  showSuccessModal: boolean;
  sessionEndType: "AUTO" | "MANUAL" | null;

  isFinishing: boolean;

  analyticsLoading: boolean;
  analyticsData: any|null;
  analticsFailure: string | null;
};

export type StartFocusSessionPayload = {
  plannedDurationMinutes: number;
};

export type FocusSessionApiResponse = ApiResponse<FocusSessionData>;
