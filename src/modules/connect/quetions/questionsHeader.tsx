import { Icon } from "@iconify/react";
import { FormProvider, useForm } from "react-hook-form";

import { ICONS } from "@/common/constants/icons";
import RHFTextField from "@/common/form/rhfTextField";
import { STRINGS } from "@/common/constants/string";

import type { QuestionsFormValues, QuestionsHeaderProps } from "../types";

const stats = [
  { value: "1,284", label: "Questions asked" },
  { value: "89%", label: "Answered rate" },
  { value: "3.4K", label: "Aspirants helping" },
  { value: "12 min", label: "Avg. first reply" },
];

function QuestionsHeader({ onAskQuestion }: QuestionsHeaderProps) {
  const methods = useForm<QuestionsFormValues>({
    defaultValues: {
      search: "",
    },
  });

  const { createQuestion } = STRINGS.connect;

  return (
    <FormProvider {...methods}>
      <>
        <section className="w-full min-w-0">
          {/* Stats */}
          <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-border-default bg-white sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`
                  flex min-w-0 items-center justify-center
                  px-2 py-3
                  sm:h-[82px] sm:px-3 sm:py-2
                  ${index < 2 ? "border-b border-border-default sm:border-b-0" : ""}
                  ${index % 2 === 0 ? "border-r border-border-default" : ""}
                  ${index === 1 ? "sm:border-r" : ""}
                  ${index === 3 ? "sm:border-r-0" : ""}
                `}
              >
                <div className="flex min-w-0 flex-col items-center text-center">
                  <p className="text-[20px] font-bold leading-none text-primary-600 sm:text-[24px]">
                    {stat.value}
                  </p>

                  <p className="mt-1.5 truncate text-[11px] font-medium leading-tight text-text-secondary sm:text-[13px]">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Search + Ask Question */}
          <div className="mt-4 flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center">
            {/* Search */}
            <div className="relative min-w-0 flex-1">
              <Icon
                icon="mdi:magnify"
                className="
                  pointer-events-none absolute left-3.5 top-1/2
                  z-10 -translate-y-1/2
                  text-[19px] text-text-secondary
                "
              />

              <RHFTextField
                name="search"
                placeholder={createQuestion.searchPlaceholder}
                className="h-[44px] rounded-lg pl-10 pr-3 text-[14px]"
              />
            </div>

            {/* Desktop Ask Question */}
            <button
              type="button"
              onClick={onAskQuestion}
              className="
                hidden shrink-0 items-center justify-center
                gap-1.5 rounded-lg bg-primary-600
                px-5 text-[14px] font-semibold text-white
                transition-colors hover:bg-primary-700
                sm:flex
                sm:h-[44px]
              "
            >
              <Icon icon={ICONS.questionTab} width={20} height={20} />

              <span>{createQuestion.askQuestionButton}</span>
            </button>
          </div>
        </section>

        {/* Mobile Fixed Ask Question Button */}
        <button
          type="button"
          onClick={onAskQuestion}
          aria-label={createQuestion.askQuestionButton}
          className="
            fixed bottom-24 right-5 z-50
            flex h-12 w-12 items-center justify-center
            rounded-full bg-primary-600 text-white
            shadow-lg
            transition-all duration-200
            hover:scale-105 hover:bg-primary-700
            active:scale-95
            sm:right-6
            md:hidden
          "
        >
          <Icon icon="mdi:plus" className="text-3xl" />
        </button>
      </>
    </FormProvider>
  );
}

export default QuestionsHeader;
