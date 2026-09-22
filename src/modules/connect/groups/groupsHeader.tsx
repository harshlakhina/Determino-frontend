import RHFTextField from "@/common/form/rhfTextField";
import { Icon } from "@iconify/react";
import { FormProvider, useForm } from "react-hook-form";
import type { GroupsFormValues, GroupsHeaderProps } from "../types";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";

function GroupsHeader({ onCreateGroup }: GroupsHeaderProps) {
  const methods = useForm<GroupsFormValues>({
    defaultValues: {
      search: "",
    },
  });

  const { createGroups } = STRINGS.connect;

  return (
    <FormProvider {...methods}>
      <section className="w-full min-w-0">
        {/* Search + Create Group */}
        <div className="mt-4 flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative min-w-0 flex-1">
            <Icon
              icon="mdi:magnify"
              className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-[19px] text-text-secondary"
            />

            <RHFTextField
              name="search"
              placeholder={createGroups.searchPlaceholder}
              className="h-[44px] rounded-lg pl-10 pr-3 text-[14px]"
            />
          </div>

          {/* Create Group*/}
          <button
            type="button"
            onClick={onCreateGroup}
            className="
              flex h-[44px] w-full shrink-0 items-center justify-center
              gap-1.5 rounded-lg bg-primary-600
              px-5 text-[14px] font-semibold text-white
              transition-colors hover:bg-primary-700
              sm:w-auto
            "
          >
            <Icon icon={ICONS.createGroup} width={20} height={20} />
            <span>{createGroups.createGroupBtn}</span>{" "}
          </button>
        </div>
      </section>
    </FormProvider>
  );
}

export default GroupsHeader;
