import axios from "axios";

import type { ApiErrorResponse } from "@/common/types/api";

export const getApiErrorMessage = (
  error: unknown,
  fallbackMessage: string,
) => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.message || fallbackMessage;
  }

  return fallbackMessage;
};
