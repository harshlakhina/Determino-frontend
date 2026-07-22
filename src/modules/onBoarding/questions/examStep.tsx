// modules/onboarding/pages/ExamStep.tsx

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

import Loader from "@/common/components/loader";
import LoadingButton from "@/common/components/loadingButton";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import ExamDrawer from "../components/examDrawer";
import {
  getAllExamRequest,
  getPopularExamRequest,
  submitOnBoardingSteps,
} from "../onBoardingSlice";

function ExamStep() {
  const dispatch = useAppDispatch();

  const [selectedExamId, setSelectedExamId] = useState("");
  const [isExamDrawerOpen, setIsExamDrawerOpen] = useState(false);

  const {
    allExamError,
    allExamLoading,
    allExamSuccess,
    popularExamSuccess,
    popularExamLoading,
    submitStepsLoading,
    user,
  } = useAppSelector((state) => state.onBoarding);

  useEffect(() => {
    dispatch(getPopularExamRequest());
  }, [dispatch]);

  const popularExams = popularExamSuccess ?? [];
  const allExams = allExamSuccess ?? [];

  const isPopularExamSelected = popularExams.some(
    (exam) => exam.id === selectedExamId,
  );

  const isOtherExamSelected = Boolean(selectedExamId) && !isPopularExamSelected;

  const selectedOtherExam = isOtherExamSelected
    ? allExams.find((exam) => exam.id === selectedExamId)
    : undefined;

  const examText = STRINGS.onBoarding.exam;
  const otherExamLabel = selectedOtherExam?.name ?? examText.otherExam;

  const handleExamSelect = (examId: string) => {
    setSelectedExamId(examId);
  };

  const handleOpenExamDrawer = () => {
    setIsExamDrawerOpen(true);

    if (!allExamSuccess && !allExamLoading) {
      dispatch(getAllExamRequest());
    }
  };

  const handleContinue = () => {
    dispatch(
      submitOnBoardingSteps({
        examId: selectedExamId,
      }),
    );
  };

  if (popularExamLoading) {
    return <Loader />;
  }

  const question = user?.profile?.role;
  return (
    <>
      <main className="relative flex min-h-0 flex-1 items-center justify-center overflow-x-hidden overflow-y-auto bg-background-card px-4 py-5 text-center sm:px-8 sm:py-7">
        <section className="relative z-10 w-full max-w-[700px]">
          <div className="relative mx-auto mb-3 flex h-[76px] w-[160px] items-center justify-center sm:mb-4">
            <div className="absolute h-[72px] w-[72px] rounded-full bg-primary-100/80 blur-[1px]" />

            <div className="relative z-10 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-gradient-to-br from-primary-50 to-primary-100 shadow-sm">
              <Icon
                icon="solar:diploma-verified-bold-duotone"
                className="text-[40px] text-primary-700"
              />
            </div>

            <Icon
              icon="solar:stars-bold-duotone"
              className="absolute left-5 top-1 text-base text-primary-300"
            />

            <Icon
              icon="solar:stars-bold-duotone"
              className="absolute right-5 top-2 text-base text-primary-300"
            />
          </div>

          {question == "ASPIRANT" ? (
            <h2 className="text-[clamp(24px,3.4vw,34px)] font-extrabold leading-tight text-text-primary">
              {examText.aspirantQuestion}
            </h2>
          ) : (
            <h2 className="text-[clamp(24px,3.4vw,34px)] font-extrabold leading-tight text-text-primary">
              {examText.mentorQuestion}
            </h2>
          )}

          <p className="mx-auto mt-1.5 max-w-[440px] text-[clamp(13px,1.5vw,15px)] font-medium leading-6 text-text-secondary">
            {examText.description}
          </p>

          {/* Popular exam cards */}
          <div className="mx-auto mt-5 grid w-full max-w-[640px] grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-3">
            {popularExams.map((exam) => {
              const isSelected = selectedExamId === exam.id;

              return (
                <button
                  key={exam.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleExamSelect(exam.id)}
                  className={[
                    "group relative flex min-h-[104px] flex-col items-center justify-center rounded-xl border bg-background-card px-3 py-3",
                    "transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-100",
                    isSelected
                      ? "border-primary-600 shadow-[0_8px_24px_rgba(92,55,255,0.12)] ring-1 ring-primary-600"
                      : "border-border-default shadow-sm hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md",
                  ].join(" ")}
                >
                  {isSelected && (
                    <span className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-common-white shadow-md">
                      <Icon
                        icon="solar:check-read-bold"
                        className="text-base"
                      />
                    </span>
                  )}

                  <span
                    className={[
                      "mb-2.5 flex h-12 w-12 items-center justify-center rounded-full transition-all",
                      isSelected
                        ? "bg-gradient-to-br from-primary-50 to-primary-100"
                        : "bg-background-secondary group-hover:bg-primary-50",
                    ].join(" ")}
                  >
                    <Icon
                      icon={exam.icon}
                      className="text-[29px]"
                      style={{
                        color: exam.iconColor,
                      }}
                    />
                  </span>

                  <span
                    className={[
                      "line-clamp-2 text-center text-[13px] font-extrabold sm:text-sm",
                      isSelected ? "text-primary-700" : "text-text-primary",
                    ].join(" ")}
                  >
                    {exam.name}
                  </span>
                </button>
              );
            })}
          </div>

          {popularExams.length === 0 && (
            <div className="mx-auto mt-5 flex min-h-[104px] w-full max-w-[640px] items-center justify-center rounded-xl border border-border-default bg-background-card px-5 py-4 text-sm font-semibold text-text-secondary shadow-sm">
              {examText.emptyPopularExams}
            </div>
          )}

          {/* Other exams row */}
          <div className="mx-auto mt-3 w-full max-w-[640px]">
            <button
              type="button"
              aria-pressed={isOtherExamSelected}
              onClick={handleOpenExamDrawer}
              className={[
                "group relative flex min-h-[52px] w-full items-center justify-center rounded-xl border bg-background-card px-4 transition-all duration-200",
                "focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-100",
                isOtherExamSelected
                  ? "border-primary-600 shadow-[0_8px_24px_rgba(92,55,255,0.12)] ring-1 ring-primary-600"
                  : "border-border-default shadow-sm hover:border-primary-300 hover:shadow-md",
              ].join(" ")}
            >
              <span className="flex items-center gap-3">
                {selectedOtherExam ? (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50">
                    <Icon
                      icon={selectedOtherExam.icon ?? "solar:book-bold"}
                      className="text-lg"
                      style={{
                        color: selectedOtherExam.iconColor,
                      }}
                    />
                  </span>
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                    <Icon icon="solar:menu-dots-bold" className="text-lg" />
                  </span>
                )}

                <span
                  className={[
                    "text-[13px] font-extrabold sm:text-sm",
                    isOtherExamSelected
                      ? "text-primary-700"
                      : "text-text-primary",
                  ].join(" ")}
                >
                  {otherExamLabel}
                </span>
              </span>

              {isOtherExamSelected && (
                <span className="absolute right-4 flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-common-white shadow-md">
                  <Icon icon="solar:check-read-bold" className="text-base" />
                </span>
              )}
            </button>
          </div>

          {/* Continue button */}
          <div className="mx-auto mt-6 flex max-w-[340px] justify-center">
            <LoadingButton
              fullWidth={false}
              disabled={!selectedExamId}
              loading={submitStepsLoading}
              loadingText={examText.continueButton}
              onClick={handleContinue}
              className="h-11 min-w-[145px] rounded-lg sm:h-11 sm:text-sm"
              rightIcon={
                <Icon
                  icon={ICONS.rightArrow}
                  className="text-lg transition-transform group-hover:translate-x-1"
                />
              }
            >
              {examText.continueButton}
            </LoadingButton>
          </div>
        </section>
      </main>

      <ExamDrawer
        exams={allExams}
        error={allExamError}
        loading={allExamLoading}
        open={isExamDrawerOpen}
        selectedExamId={selectedExamId}
        onClose={() => setIsExamDrawerOpen(false)}
        onRetry={() => dispatch(getAllExamRequest())}
        onSelect={(exam) => {
          handleExamSelect(exam.id);
          setIsExamDrawerOpen(false);
        }}
      />
    </>
  );
}

export default ExamStep;
