import RHFTextField from "@/common/form/rhfTextField";
import { useFormContext } from "react-hook-form";

import type { GroupEditFormProps, GroupEditFormValues } from "../types";
import { Icon } from "@iconify/react";
import { ICONS } from "@/common/constants/icons";

function GroupEditForm({
  onCancel,
  onSubmit,
  loading = false,
}: GroupEditFormProps) {
  const { handleSubmit } = useFormContext<GroupEditFormValues>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="border-b border-gray-100 bg-[#fafaff] px-5 py-3.5">
        <RHFTextField
          name="name"
          label="GROUP NAME"
          placeholder="Enter group name"
          required
          className="h-10 rounded-lg border-gray-200 bg-white px-3 text-[12px] focus:border-[#6658E8] focus:ring-2 focus:ring-purple-100"
        />

        <div className="mt-3">
          <RHFTextField
            name="description"
            label="DESCRIPTION"
            placeholder="Enter group description"
            multiline
            className="min-h-[72px] rounded-lg border-gray-200 bg-white px-3 py-2 text-[12px] leading-4 focus:border-[#6658E8] focus:ring-2 focus:ring-purple-100"
          />
        </div>

        <div className="mt-3 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="h-8 rounded-lg border border-gray-200 bg-white px-3.5 text-[11px] font-semibold text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex h-8 items-center justify-center gap-1.5 rounded-lg bg-[#6658E8] px-3.5 text-[11px] font-semibold text-white transition hover:bg-[#5b4dde] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <Icon
                  icon={ICONS.loading}
                  className="h-3.5 w-3.5 animate-spin"
                />
                <span>Saving...</span>
              </>
            ) : (
              "Save changes"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

export default GroupEditForm;
