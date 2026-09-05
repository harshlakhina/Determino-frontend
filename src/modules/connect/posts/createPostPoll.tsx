import { Icon } from "@iconify/react";
import type { CreatePostPollProps } from "../types";
import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";

function CreatePostPoll({
  options,
  onAddOption,
  onChangeOption,
  onRemoveOption,
}: CreatePostPollProps) {
  const strings = STRINGS.connect.createPost;

  return (
    <div className="px-4 py-4">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[14px] font-semibold text-text-primary">
          {strings.pollTitle}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-2">
        {options.map((option, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="text"
              value={option}
              onChange={(e) => onChangeOption(index, e.target.value)}
              placeholder={`${strings.pollOptionPlaceholder} ${index + 1}`}
              className="h-[42px] flex-1 rounded-[7px] border border-border-default px-3 text-[13px] outline-none focus:border-primary-600"
            />

            {options.length > 2 && (
              <button
                type="button"
                onClick={() => onRemoveOption(index)}
                className="text-text-tertiary hover:text-red-500"
              >
                <Icon icon={ICONS.cross} className="text-[18px]" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add option */}
      <button
        type="button"
        onClick={onAddOption}
        className="mt-3 flex items-center gap-1 text-[13px] font-medium text-primary-600"
      >
        <Icon icon={ICONS.plus} className="text-[16px]" />
        <span>{strings.addPollOption}</span>
      </button>
    </div>
  );
}

export default CreatePostPoll;
