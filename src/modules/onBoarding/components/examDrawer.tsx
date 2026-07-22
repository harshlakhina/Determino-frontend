// modules/onboarding/components/ExamDrawer.tsx

import { useState } from "react";
import { Icon } from "@iconify/react";

import { STRINGS } from "@/common/constants/string";
import type { ExamOption } from "../types";

interface ExamDrawerProps {
  exams: ExamOption[];
  error?: string | null;
  loading?: boolean;
  open: boolean;
  selectedExamId: string;
  onClose: () => void;
  onRetry: () => void;
  onSelect: (exam: ExamOption) => void;
}

function ExamDrawer({
  exams,
  error,
  loading = false,
  open,
  selectedExamId,
  onClose,
  onRetry,
  onSelect,
}: ExamDrawerProps) {
  const [search, setSearch] = useState("");
  const searchValue = search.trim().toLowerCase();
  const drawerText = STRINGS.onBoarding.exam.drawer;

  const filteredExams = searchValue
    ? exams.filter((exam) => exam.name.toLowerCase().includes(searchValue))
    : exams;

  const handleClose = () => {
    setSearch("");
    onClose();
  };

  const handleSelect = (exam: ExamOption) => {
    setSearch("");
    onSelect(exam);
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100]">
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-common-black/20 backdrop-blur-[2px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={drawerText.ariaLabel}
        className="absolute right-0 top-0 flex h-full w-full flex-col bg-background-card shadow-xl shadow-primary-600/10 sm:max-w-[400px] sm:rounded-l-[22px]"
      >
        <div className="shrink-0 border-b border-border-light px-4 pb-3 pt-4 sm:px-5 sm:pb-4 sm:pt-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 text-primary-700 shadow-sm">
                <Icon
                  icon="solar:notebook-bookmark-bold-duotone"
                  className="text-2xl"
                />
              </div>

              <h2 className="text-xl font-extrabold leading-tight text-text-primary">
                {drawerText.title}
              </h2>

              <p className="mt-1 text-xs font-medium leading-5 text-text-secondary sm:text-sm">
                {drawerText.description}
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label={drawerText.closeAriaLabel}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-tertiary transition-all duration-200 hover:bg-background-secondary hover:text-text-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-100"
            >
              <Icon icon="solar:close-circle-linear" className="text-xl" />
            </button>
          </div>

          <label htmlFor="exam-search" className="sr-only">
            {drawerText.searchLabel}
          </label>

          <div className="relative mt-4">
            <Icon
              icon="solar:magnifer-linear"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-text-tertiary"
            />

            <input
              id="exam-search"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={drawerText.searchPlaceholder}
              autoComplete="off"
              className="h-11 w-full rounded-xl border border-border-default bg-background-card pl-10 pr-10 text-sm font-semibold text-text-primary outline-none transition-all duration-200 placeholder:text-text-tertiary focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label={drawerText.clearSearchAriaLabel}
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-text-tertiary transition hover:bg-background-secondary hover:text-text-primary"
              >
                <Icon icon="solar:close-circle-bold" className="text-lg" />
              </button>
            )}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3.5 py-3 sm:px-4">
          {loading && (
            <div className="grid gap-2">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-12 animate-pulse items-center gap-2.5 rounded-lg border border-border-light bg-background-card px-2.5 shadow-sm"
                >
                  <div className="h-8 w-8 rounded-full bg-background-secondary" />
                  <div className="h-3 flex-1 rounded bg-background-secondary" />
                </div>
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="flex min-h-[260px] flex-col items-center justify-center px-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-error-50 text-error-500">
                <Icon
                  icon="solar:refresh-circle-bold-duotone"
                  className="text-3xl"
                />
              </div>

              <h3 className="mt-3 text-base font-extrabold text-text-primary">
                {drawerText.errorTitle}
              </h3>

              <p className="mt-1 max-w-[280px] text-sm font-medium leading-6 text-text-secondary">
                {error}
              </p>

              <button
                type="button"
                onClick={onRetry}
                className="mt-4 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-bold text-common-white shadow-lg shadow-primary-200 transition hover:bg-primary-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-100"
              >
                {drawerText.retryButton}
              </button>
            </div>
          )}

          {!loading && !error && filteredExams.length > 0 && (
            <div className="grid gap-2">
              {filteredExams.map((exam) => {
                const isSelected = selectedExamId === exam.id;

                return (
                  <button
                    key={exam.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelect(exam)}
                    style={{ WebkitTapHighlightColor: "transparent" }}
                    className={[
                      "group flex min-h-12 w-full select-none appearance-none items-center justify-between gap-2.5 rounded-lg border bg-background-card px-2.5 py-2 text-left",
                      "transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-100",
                      "active:border-primary-600 active:bg-primary-50/40 active:ring-1 active:ring-primary-600",
                      isSelected
                        ? "border-primary-600 shadow-[0_8px_24px_rgba(92,55,255,0.12)] ring-1 ring-primary-600"
                        : "border-border-default shadow-sm hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md",
                    ].join(" ")}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={[
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                          isSelected
                            ? "bg-primary-50"
                            : "bg-background-secondary group-hover:bg-primary-50",
                        ].join(" ")}
                      >
                        <Icon
                          icon={exam.icon}
                          className="text-[19px]"
                          style={{ color: exam.iconColor }}
                        />
                      </span>

                      <span
                        className={[
                          "truncate text-xs font-extrabold sm:text-[13px]",
                          isSelected ? "text-primary-700" : "text-text-primary",
                        ].join(" ")}
                      >
                        {exam.name}
                      </span>
                    </span>

                    {isSelected ? (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-600 text-common-white shadow-md">
                        <Icon
                          icon="solar:check-read-bold"
                          className="text-sm"
                        />
                      </span>
                    ) : (
                      <Icon
                        icon="solar:alt-arrow-right-linear"
                        className="shrink-0 text-sm text-text-tertiary transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary-600"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {!loading && !error && filteredExams.length === 0 && (
            <div className="flex min-h-[260px] flex-col items-center justify-center px-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-500">
                <Icon icon="solar:magnifer-linear" className="text-2xl" />
              </div>

              <h3 className="mt-3 text-base font-extrabold text-text-primary">
                {drawerText.emptyTitle}
              </h3>

              <p className="mt-1 max-w-[260px] text-sm font-medium leading-6 text-text-secondary">
                {drawerText.emptyDescription}
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 text-sm font-bold text-primary-600 transition hover:text-primary-700"
                >
                  {drawerText.clearSearchButton}
                </button>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

export default ExamDrawer;
