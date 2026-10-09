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

      <div className="flex h-[38px] items-end justify-end border-b border-border-default pb-[8px]">
        <span className="text-[12px] font-medium text-text-tertiary">
          {content.length} / 1000
        </span>
      </div>
    </div>
  );
}

export default CreatePostContentInput;
