import { yupResolver } from "@hookform/resolvers/yup";
import { Icon } from "@iconify/react";
import { FormProvider, useForm } from "react-hook-form";

import Dialog from "@/common/components/dialog";
import RHFTextField from "@/common/form/rhfTextField";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";

import type { CreateGroupDialogProps, CreateGroupFormValues } from "../types";
import { createGroupSchema } from "../utils";
import CreateGroupDialogFooter from "./createGroupDialogFooter";
import CreateGroupDialogHeader from "./createGroupDialogHeader";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { createGroupRequest } from "../slice";

const GROUP_COLORS = [
  { value: "PURPLE", bg: "#6658E8" },
  { value: "GREEN", bg: "#4FC487" },
  { value: "CORAL", bg: "#F05F5F" },
  { value: "AMBER", bg: "#F2B24F" },
  { value: "BLUE", bg: "#4C9BE8" },
] as const;

function CreateGroupDialog({ open, onClose }: CreateGroupDialogProps) {
  const dispatch = useAppDispatch();
  const methods = useForm<CreateGroupFormValues>({
    defaultValues: {
      name: "",
      description: "",
      color: "PURPLE",
    },
    resolver: yupResolver(createGroupSchema),
  });

  const { createGroupLoading } = useAppSelector((state) => state.connect);

  const { handleSubmit, watch, setValue } = methods;
  const groupName = watch("name");
  const selectedColor = watch("color");
  const { createGroups } = STRINGS.connect;

  const onSubmit = (data: CreateGroupFormValues) => {
    dispatch(createGroupRequest(data));

    setValue("description", "");
    setValue("name", "");
    setValue("color", "PURPLE");
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex max-h-[85vh] w-full max-w-[680px] flex-col overflow-hidden rounded-[20px] bg-white"
        >
          <CreateGroupDialogHeader onClose={onClose} />

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6">
            <div className="mb-4">
              <p className="mb-2 text-center text-[13px] text-[#9A9DAF]">
                Pick a color for your group
              </p>

              <div className="flex justify-center gap-2.5">
                {GROUP_COLORS.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setValue("color", color.value)}
                    className={`h-[44px] w-[44px] rounded-[12px] border-[3px] transition-all ${
                      selectedColor === color.value
                        ? "border-[#242424]"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: color.bg }}
                  />
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-1.5 text-[13px] font-bold text-[#686C7E]">
                {createGroups.nameLabel}
              </h2>
              <RHFTextField
                name="name"
                placeholder={createGroups.namePlaceholder}
                className="!h-[48px] rounded-[12px] border border-primary-600 bg-white px-3.5 text-[15px] shadow-none ring-0 placeholder:text-[#777] focus:ring-0"
              />
            </div>

            <div className="mt-4">
              <h2 className="mb-1.5 text-[13px] font-bold text-[#686C7E]">
                {createGroups.descriptionLabel}{" "}
                <span className="font-normal">
                  {createGroups.optionalLabel}
                </span>
              </h2>

              <RHFTextField
                name="description"
                multiline
                placeholder={createGroups.descriptionPlaceholder}
                className="!h-[82px] !min-h-[82px] resize-none rounded-[12px] border border-neutral-200 bg-white p-3.5 text-[14px] font-normal leading-5 shadow-none ring-0 placeholder:text-[#777] focus:border-primary-600 focus:ring-0"
              />
            </div>

            <div className="mt-3 flex items-start gap-2 rounded-[14px] bg-[#F1EFFF] px-3.5 py-2">
              <Icon
                icon={ICONS.info}
                className="mt-0.5 h-4 w-4 shrink-0 text-[#5146E5]"
              />

              <p className="text-[13px] leading-5 text-[#5146E5]">
                {createGroups.adminInfo}
              </p>
            </div>
          </div>

          <CreateGroupDialogFooter
            onClose={onClose}
            disabled={!groupName?.trim()}
            loading={createGroupLoading}
          />
        </form>
      </FormProvider>
    </Dialog>
  );
}

export default CreateGroupDialog;
