import RHFTextField from "@/common/form/rhfTextField";
import { Icon } from "@iconify/react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import type { GroupsFormValues, GroupsHeaderProps } from "../types";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import { useEffect } from "react";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { getAllGroupsRequest } from "../slice";

function GroupsHeader({ onCreateGroup, groupsActiveTab }: GroupsHeaderProps) {
  const dispatch = useAppDispatch();
  const methods = useForm<GroupsFormValues>({
    defaultValues: {
      search: "",
    },
  });

  const { createGroups } = STRINGS.connect;

  const search = useWatch({
    control: methods.control,
    name: "search",
  });

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const searchValue = search.trim();
      dispatch(getAllGroupsRequest({ search: searchValue, groupsActiveTab }));
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [search, groupsActiveTab]);

  return (
    <FormProvider {...methods}>
      <>
        <section className="w-full min-w-0">
          {/* Search + Create Group */}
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
                placeholder={createGroups.searchPlaceholder}
                className="h-[44px] rounded-lg pl-10 pr-3 text-[14px]"
              />
            </div>

            {/* Desktop Create Group */}
            <button
              type="button"
              onClick={onCreateGroup}
              className="
                hidden h-[44px] shrink-0 items-center justify-center
                gap-1.5 rounded-lg bg-primary-600
                px-5 text-[14px] font-semibold text-white
                transition-colors hover:bg-primary-700
                sm:flex
              "
            >
              <Icon icon={ICONS.createGroup} width={20} height={20} />

              <span>{createGroups.createGroupBtn}</span>
            </button>
          </div>
        </section>

        {/* Mobile Fixed Create Group Button */}
        <button
          type="button"
          onClick={onCreateGroup}
          aria-label={createGroups.createGroupBtn}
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

export default GroupsHeader;
