import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { clearHashtagSuggestions, hashtagSuggestionRequest } from "../slice";
import type { CreatePostTagsProps } from "../types";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";

function CreateQuetionTags({ hashtags, onAdd, onRemove }: CreatePostTagsProps) {
  const dispatch = useAppDispatch();
  const { createQuestion } = STRINGS.connect;

  const { hashtagSuggestions, hashtagSuggestionLoading } = useAppSelector(
    (state) => state.connect,
  );

  const [value, setValue] = useState("");
  const [isOpen, setIsOpen] = useState(true);

  const trimmedValue = value.trim().replace(/^#+/, "");
  const showSuggestions = Boolean(trimmedValue);

  useEffect(() => {
    if (!trimmedValue) {
      dispatch(clearHashtagSuggestions());
      return;
    }

    const timeoutId = setTimeout(() => {
      dispatch(hashtagSuggestionRequest(trimmedValue));
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [trimmedValue, dispatch]);

  const handleClear = () => {
    setValue("");
    dispatch(clearHashtagSuggestions());
  };

  const handleAddHashtag = (hashtag: string) => {
    onAdd(hashtag.replace(/^#+/, "").trim());
    handleClear();
  };

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="relative z-30 mt-5 w-full border-y border-border-default py-5">
      {/* Header */}
      <button
        type="button"
        onClick={handleToggle}
        className="flex items-center gap-2 text-sm font-semibold text-text-primary"
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-md bg-background-secondary transition-transform ${
            isOpen ? "" : "-rotate-90"
          }`}
        >
          <Icon
            icon={ICONS.arrowDownLinear}
            className="h-3.5 w-3.5 text-text-secondary"
          />
        </span>

        <span>{createQuestion.addTags}</span>

        {hashtags.length > 0 && (
          <span className="rounded-full bg-background-secondary px-2 py-0.5 text-[11px] font-medium text-text-secondary">
            {hashtags.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="mt-4">
          {/* Selected Hashtags */}
          {hashtags.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {hashtags.map((hashtag, index) => (
                <div
                  key={`${hashtag}-${index}`}
                  className="group inline-flex items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 py-1.5 pl-3 pr-1.5 transition-colors hover:border-primary-300 hover:bg-primary-100"
                >
                  <span className="text-sm font-medium text-primary-700">
                    #{hashtag}
                  </span>

                  <button
                    type="button"
                    onClick={() => onRemove(index)}
                    className="flex h-5 w-5 items-center justify-center rounded-md text-primary-500 transition-colors hover:bg-primary-200 hover:text-primary-700"
                  >
                    <Icon icon={ICONS.cross} className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Input + Suggestions */}
          <div className="relative">
            <div
              className={`flex h-11 items-center rounded-xl border bg-background-primary transition-colors ${
                value ? "border-primary-300 shadow-sm" : "border-border-default"
              }`}
            >
              <input
                type="text"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder={createQuestion.hashtagPlaceholder}
                className="min-w-0 flex-1 border-0 bg-transparent px-3 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:ring-0"
              />

              {value && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="mr-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-text-tertiary transition-colors hover:bg-background-secondary hover:text-text-primary"
                >
                  <Icon icon={ICONS.cross} className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Suggestions */}
            {showSuggestions && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-xl border border-border-default bg-background-primary shadow-2xl">
                {hashtagSuggestionLoading && (
                  <div className="flex items-center gap-3 px-4 py-3.5">
                    <div className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-border-default border-t-primary-500" />

                    <span className="text-sm text-text-secondary">
                      {createQuestion.searchingHashtags}
                    </span>
                  </div>
                )}

                {!hashtagSuggestionLoading && hashtagSuggestions.length > 0 && (
                  <div className="max-h-60 overflow-y-auto py-1.5">
                    <div className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-text-tertiary">
                      {createQuestion.suggestions}
                    </div>

                    {hashtagSuggestions.map((hashtag) => (
                      <button
                        key={hashtag.id}
                        type="button"
                        onClick={() => handleAddHashtag(hashtag.name)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-background-secondary"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background-secondary text-sm font-semibold text-text-secondary">
                          #
                        </span>

                        <span className="min-w-0 truncate text-sm font-medium text-text-primary">
                          {hashtag.name}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {!hashtagSuggestionLoading &&
                  hashtagSuggestions.length === 0 &&
                  trimmedValue && (
                    <div className="p-2">
                      <button
                        type="button"
                        onClick={() => handleAddHashtag(trimmedValue)}
                        className="group flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-background-secondary"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                          <span className="text-lg font-medium">+</span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
                            {createQuestion.newHashtag}
                          </p>

                          <p className="mt-0.5 truncate text-sm font-semibold text-text-primary">
                            {trimmedValue}
                          </p>
                        </div>

                        <div className="flex h-7 items-center rounded-md bg-background-secondary px-2.5 text-xs font-medium text-text-secondary transition-colors group-hover:bg-background-primary group-hover:text-text-primary">
                          {STRINGS.common.add}
                        </div>
                      </button>
                    </div>
                  )}
              </div>
            )}
          </div>

          <p className="mt-2 text-xs text-text-tertiary">
            {createQuestion.hashtagsHint}
          </p>
        </div>
      )}
    </div>
  );
}

export default CreateQuetionTags;
