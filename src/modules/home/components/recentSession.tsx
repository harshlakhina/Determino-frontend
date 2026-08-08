import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";

type RecentSession = {
  id: string;
  startedAt: string;
  endedAt: string;
  plannedDurationMinutes: number;
  totalPausedSeconds: number;
  actualStudyMinutes: number;
  focusPercentage: number;
};

type RecentSessionsProps = {
  data?: RecentSession[];
};

/* =========================================================
   HELPERS
========================================================= */

const formatClockTime = (dateString: string) => {
  const date = new Date(dateString);

  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
};

const formatDuration = (minutes: number) => {
  if (!minutes || minutes <= 0) {
    return "0m";
  }

  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
};

const formatPausedTime = (seconds: number) => {
  if (!seconds || seconds <= 0) {
    return "0s";
  }

  if (seconds < 60) {
    return `${seconds}s`;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (remainingSeconds === 0) {
    return `${minutes}m`;
  }

  return `${minutes}m ${remainingSeconds}s`;
};

const getDayLabel = (dateString: string) => {
  const date = new Date(dateString);
  const today = new Date();

  const dateStart = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );

  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const difference = Math.floor(
    (todayStart.getTime() - dateStart.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (difference === 0) {
    return STRINGS.home.recentSession.today;
  }

  if (difference === 1) {
    return STRINGS.home.recentSession.yesterday;
  }

  if (difference === 2) {
    return STRINGS.home.recentSession.twoDaysAgo;
  }

  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getTotalMinutes = (startedAt: string, endedAt: string) => {
  const start = new Date(startedAt).getTime();
  const end = new Date(endedAt).getTime();

  if (Number.isNaN(start) || Number.isNaN(end)) {
    return 0;
  }

  return Math.max(0, Math.floor((end - start) / 60000));
};

/* =========================================================
   COMPONENT
========================================================= */

function RecentSessions({ data = [] }: RecentSessionsProps) {
  const recentSessions = Array.isArray(data) ? data : [];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white mt-10">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
        <h2 className="text-base font-semibold text-gray-900 sm:text-lg">
          {STRINGS.home.recentSession.title}
        </h2>

        <button
          type="button"
          className="text-sm font-medium text-violet-600 transition hover:text-violet-700"
        >
          {STRINGS.home.recentSession.viewAll}
        </button>
      </div>

      {recentSessions.length === 0 && (
        <div className="flex min-h-[220px] flex-col items-center justify-center px-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100">
            <Icon icon={ICONS.timer} className="h-6 w-6 text-violet-600" />
          </div>

          <h3 className="mt-4 text-sm font-semibold text-gray-900">
            {STRINGS.home.recentSession.emptyTitle}
          </h3>

          <p className="mt-1 max-w-sm text-sm text-gray-500">
            {STRINGS.home.recentSession.emptyDescription}
          </p>
        </div>
      )}

      {recentSessions.map((session) => {
        const totalMinutes = getTotalMinutes(
          session.startedAt,
          session.endedAt,
        );

        const focusPercentage = Math.min(
          Math.max(session.focusPercentage ?? 0, 0),
          100,
        );

        return (
          <div
            key={session.id}
            className="border-b border-gray-100 last:border-b-0"
          >
            <div
              className="
                hidden
                min-h-[108px]
                items-center
                gap-6
                px-5
                py-5
                transition
                hover:bg-gray-50
                md:grid
                md:grid-cols-[minmax(300px,1.7fr)_100px_minmax(250px,1.5fr)_70px]
                lg:gap-8
                lg:px-6
              "
            >
              <div className="flex min-w-0 items-center gap-4">
                {/* Icon */}

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100">
                  <Icon
                    icon={ICONS.timer}
                    className="h-6 w-6 text-violet-600"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-semibold text-gray-900">
                    {getDayLabel(session.startedAt)}

                    <span className="mx-1 text-gray-300">•</span>

                    {formatClockTime(session.startedAt)}
                  </h3>

                  <p className="mt-1.5 text-sm text-gray-500">
                    {formatClockTime(session.startedAt)}

                    <span className="mx-2 text-gray-300">→</span>

                    {formatClockTime(session.endedAt)}

                    <span className="mx-2 text-gray-300">•</span>

                    <span>
                      {formatPausedTime(session.totalPausedSeconds)} paused
                    </span>
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xl font-semibold leading-none text-gray-900">
                  {formatDuration(session.actualStudyMinutes)}
                </p>

                <p className="mt-2 text-sm text-gray-500">{STRINGS.home.recentSession.focusedLabel}</p>
              </div>

              <div className="min-w-0">
                <div className="mb-2 flex items-baseline gap-1.5">
                  <span className="text-lg font-semibold text-gray-900">
                    {focusPercentage}%
                  </span>

                  <span className="text-sm text-gray-500">{STRINGS.home.recentSession.focusedLabel}</span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-violet-100">
                  <div
                    className="h-full rounded-full bg-violet-600 transition-all duration-500"
                    style={{
                      width: `${focusPercentage}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <p className="text-xl font-semibold leading-none text-gray-900">
                  {formatDuration(totalMinutes)}
                </p>

                <p className="mt-2 text-sm text-gray-500">{STRINGS.home.recentSession.totalLabel}</p>
              </div>
            </div>

            <div className="p-4 md:hidden">
              {/* Top */}

              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100">
                  <Icon
                    icon={ICONS.timer}
                    className="h-5 w-5 text-violet-600"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {getDayLabel(session.startedAt)}

                    <span className="mx-1 text-gray-300">•</span>

                    {formatClockTime(session.startedAt)}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {formatClockTime(session.startedAt)}

                    <span className="mx-1 text-gray-300">→</span>

                    {formatClockTime(session.endedAt)}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {formatPausedTime(session.totalPausedSeconds)} paused
                  </p>
                </div>
              </div>

              {/* Stats */}

              <div className="mt-4 grid grid-cols-2 gap-3">
                {/* Focused */}

                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">{STRINGS.home.recentSession.focusedCapitalized}</p>

                  <p className="mt-1 text-lg font-semibold text-gray-900">
                    {formatDuration(session.actualStudyMinutes)}
                  </p>
                </div>

                {/* Total */}

                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">{STRINGS.home.recentSession.totalCapitalized}</p>

                  <p className="mt-1 text-lg font-semibold text-gray-900">
                    {formatDuration(totalMinutes)}
                  </p>
                </div>
              </div>

              {/* Focus */}

              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-500">
                    {STRINGS.home.recentSession.focusLabel}
                  </span>

                  <span className="text-sm font-semibold text-gray-900">
                    {focusPercentage}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-violet-100">
                  <div
                    className="h-full rounded-full bg-violet-600 transition-all duration-500"
                    style={{
                      width: `${focusPercentage}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default RecentSessions;
