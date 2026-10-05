import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { useFormContext, useWatch } from "react-hook-form";

import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { ROUTES } from "@/common/constants/routes";
import { STRINGS } from "@/common/constants/string";
import RHFSortDropdown from "@/common/form/rhfSortDropdown";
import RHFDropdown from "@/common/form/rhfDropdown";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import PopularExamShimmer from "../shimmer/popularExamShimmer";
import { allExamsRequest } from "../slice";

function DiscoverHeader() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { control, setValue } = useFormContext();

  const { popularExams, popularExamLoading, allExams, allExamLoading } =
    useAppSelector((state) => state.discover);

  const selectedExam = useWatch({
    control,
    name: "exam",
  });

  const selectedExamData = popularExams.find(
    (exam) => exam.id === selectedExam,
  );

  const activeExamLabel = selectedExamData?.name;

  const popularExamOptions = popularExams
    .filter((exam) => exam.isPopular && exam.isActive)
    .map((exam) => ({
      label: exam.name,
      value: exam.id,
    }));

  const handleExamSelect = (examId: string) => {
    setValue("exam", examId);
  };

  const handleClearExam = () => {
    setValue("exam", "");
  };

  const handleMoreExamsOpen = () => {
    dispatch(allExamsRequest());
  };

  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-50 flex shrink-0 items-center gap-3 border-b border-border-light bg-background-primary/95 px-3 py-2 backdrop-blur-sm">
        {/* Logo */}
        <div className="flex shrink-0 items-center gap-2">
          <img
            src={IMAGES.logo}
            className="h-10 w-8 rounded-xl object-cover"
            alt={STRINGS.app.name}
          />

          <p className="hidden text-lg font-bold text-text-primary sm:block">
            {STRINGS.app.name}
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto flex h-9 w-full max-w-[420px] items-center rounded-full border border-border-light bg-background-secondary px-3">
          <Icon
            icon="mdi:magnify"
            className="shrink-0 text-lg text-text-secondary"
          />

          <input
            type="text"
            placeholder="Search aspirants..."
            className="ml-2 w-full bg-transparent text-xs text-text-primary outline-none placeholder:text-text-secondary"
          />
        </div>

        {/* Actions */}
        <div className="flex shrink-0">
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition hover:bg-primary-50"
          >
            <Icon icon={ICONS.notification} className="text-xl" />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
          </button>

          <button
            type="button"
            onClick={() => navigate(ROUTES.messages)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition hover:bg-primary-50"
          >
            <Icon icon={ICONS.message} className="text-xl" />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
          </button>
        </div>
      </header>

      {/* Discover */}
      <section className="px-4 pb-4 pt-5 md:px-6">
        {/* Heading */}
        <div>
          <h1 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.5px] text-text-primary md:text-[30px]">
            {STRINGS.discover.titlePrefix}{" "}
            <span className="bg-gradient-to-r from-[#7254FF] to-[#6D52F1] bg-clip-text text-transparent">
              {STRINGS.discover.titleHighlight}
            </span>
          </h1>

          <p className="mt-1 max-w-[900px] text-[12px] leading-[18px] text-text-secondary md:text-[14px] md:leading-5">
            {STRINGS.discover.description}
          </p>
        </div>

        {/* Exam Filters */}
        <div className="mt-5 rounded-[14px] border border-border-light bg-background-card px-4 py-3 shadow-[0_3px_12px_rgba(87,70,223,0.03)]">
          {/* Exam Pills */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {/* All Exams */}
            <button
              type="button"
              onClick={handleClearExam}
              className={`flex h-9 shrink-0 items-center justify-center rounded-full px-4 text-xs font-semibold transition ${
                !selectedExam
                  ? "bg-primary-600 text-white"
                  : "bg-background-secondary text-text-secondary hover:bg-primary-50 hover:text-primary-600"
              }`}
            >
              {STRINGS.discover.exams.all}
            </button>

            {popularExamLoading ? (
              <PopularExamShimmer />
            ) : (
              popularExamOptions.map((exam) => (
                <button
                  key={exam.value}
                  type="button"
                  onClick={() => handleExamSelect(exam.value)}
                  className={`flex h-9 shrink-0 items-center justify-center rounded-full px-4 text-xs font-semibold transition ${
                    selectedExam === exam.value
                      ? "bg-primary-600 text-white"
                      : "bg-background-secondary text-text-secondary hover:bg-primary-50 hover:text-primary-600"
                  }`}
                >
                  {exam.label}
                </button>
              ))
            )}

            {/* More Exams */}
            <RHFDropdown
              name="exam"
              placeholder="More Exams"
              searchPlaceholder="Search exam name..."
              options={allExams.map((exam) => ({
                label: exam.name,
                value: exam.id,
              }))}
              onOpen={handleMoreExamsOpen}
              loading={allExamLoading}
            />
          </div>

          {/* Active Filter */}
          {selectedExam && activeExamLabel && (
            <div className="mt-3 flex items-center gap-2 border-t border-border-light pt-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Active:
              </span>

              <button
                type="button"
                onClick={handleClearExam}
                className="flex h-7 items-center gap-1.5 rounded-md bg-primary-50 px-2.5 text-xs font-semibold text-primary-600 transition hover:bg-primary-100"
              >
                <span>Exam: {activeExamLabel}</span>

                <Icon icon="mdi:close" className="text-sm" />
              </button>

              <button
                type="button"
                onClick={handleClearExam}
                className="text-xs font-semibold text-red-500 transition hover:text-red-600"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Results + Sort */}
        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm font-semibold text-text-secondary">
            11 aspirants found
          </p>

          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-text-secondary sm:block">
              Sort by
            </span>

            <RHFSortDropdown
              name="sortBy"
              placeholder="Select"
              options={[
                {
                  label: "Aspirant",
                  value: "aspirant",
                },
                {
                  label: "Qualified",
                  value: "qualified",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default DiscoverHeader;
