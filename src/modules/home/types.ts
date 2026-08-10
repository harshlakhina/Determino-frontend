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
  analyticsData: AnalyticsData | null;
  analticsFailure: string | null;
};

export type StartFocusSessionPayload = {
  plannedDurationMinutes: number;
};

export type FocusSessionApiResponse = ApiResponse<FocusSessionData>;

export type RecentSession = {
  id: string;
  startedAt: string;
  endedAt: string;
  plannedDurationMinutes: number;
  totalPausedSeconds: number;
  actualStudyMinutes: number;
  focusPercentage: number;
};

export type AnalyticsData = {
  todayStudyMinutes: number;
  totalStudyMinutes: number;
  heatMap: { date: string; studiedMinutes: number }[];
  recentSessions: RecentSession[];
};

export type RecentSessionsProps = {
  data?: RecentSession[];
  isLoading?: boolean;
};

export type HomeStatsCardProps = {
  data?: {
    todaymin?: number;
    totalmin?: number;
  };
  isLoading?: boolean;
};

export type HeatMapProps = {
  data?: { date: string; studiedMinutes: number }[];
  isLoading?: boolean;
};

export type CardProps = {
  card: {
    title: string;
    value: string;
    subtitle?: string;
    progress?: number;
    icon: string;
    color: string;
  };
};

export type TimerSuccessModalProps = {
  plannedDuration?: number;
};
