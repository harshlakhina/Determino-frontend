import RHFTextField from "@/common/form/rhfTextField";
import { STRINGS } from "@/common/constants/string";
import type { CreatePostContentInputProps } from "../types";

function CreatePostContentInput({ content }: CreatePostContentInputProps) {
  return (
    <div className="flex flex-col gap-4 px-4 pt-4">
      <RHFTextField
        name="title"
        placeholder={STRINGS.connect.createPost.titleInputPlaceholder}
        className="border-0 bg-transparent"
      />

      <RHFTextField
        name="content"
        multiline
        className="!h-[90px] !min-h-[90px] resize-none border-0 bg-transparent p-0 text-[15px] font-normal leading-6 shadow-none ring-0 placeholder:text-text-tertiary"
        placeholder={STRINGS.connect.createPost.inputPlaceholder}
      />

      <div className="flex h-[38px] items-end justify-between border-b border-border-default pb-[8px]">
        <div className="flex items-center gap-[5px] text-[12px] text-text-tertiary">
          <span className="h-[5px] w-[5px] rounded-full bg-text-tertiary" />
          <span>{STRINGS.connect.createPost.draftSaved}</span>
        </div>

        <span className="text-[12px] font-medium text-text-tertiary">
          {content.length} / 500
        </span>
      </div>
    </div>
  );
}

export default CreatePostContentInput;
