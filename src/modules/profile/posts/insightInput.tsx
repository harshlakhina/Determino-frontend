import { useState } from "react";
import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { createPostCommentRequest } from "../slice";
import type { InsightInputProps } from "../types";

export default function InsightInput({ postId }: InsightInputProps) {
  const dispatch = useAppDispatch();
  const { insights } = STRINGS.connect;

  const [value, setValue] = useState("");

  const createCommentLoading = useAppSelector(
    (state) => state.profile.createCommentLoading,
  );

  const handleSubmit = () => {
    const text = value.trim();
    if (!text || createCommentLoading) return;

    dispatch(
      createPostCommentRequest({
        id: postId,
        comment: text,
      }),
    );

    setValue("");
  };

  return (
    <footer className="shrink-0 border-t border-border-default bg-background-card px-5 py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-400 text-sm font-bold text-white">
          Y
        </div>

        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          disabled={createCommentLoading}
          placeholder={insights.inputPlaceholder}
          className="
            h-10 flex-1 rounded-full
            border border-border-default
            bg-background-secondary
            px-4 text-sm text-text-primary
            outline-none
            placeholder:text-text-secondary
            focus:border-primary-300
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        />

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!value.trim() || createCommentLoading}
          aria-label={insights.sendAriaLabel}
          className="
            flex h-10 w-10 shrink-0 items-center justify-center
            rounded-full bg-primary-100 text-primary-600
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {createCommentLoading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
          ) : (
            <Icon icon={ICONS.send} />
          )}
        </button>
      </div>
    </footer>
  );
}
