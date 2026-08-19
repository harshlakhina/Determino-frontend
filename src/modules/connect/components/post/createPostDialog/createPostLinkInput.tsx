import type { CreatePostLinkInputProps } from "@/modules/connect/types";
import { useState } from "react";

function CreatePostLinkInput({
  links,
  onAdd,
  onRemove,
}: CreatePostLinkInputProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      setError("URL is required");
      return;
    }

    if (!trimmedUrl.startsWith("http://") && !trimmedUrl.startsWith("https://")) {
      setError("Please enter a valid URL");
      return;
    }

    setError("");
    onAdd(trimmedUrl);
    setUrl("");
  };

  return (
    <div className="mt-3 px-4">
      <div className="flex gap-2">
        <input
          type="url"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            setError("");
          }}
          placeholder="Enter URL"
          className={`h-[38px] flex-1 rounded-[7px] border px-3 text-sm outline-none ${
            error
              ? "border-red-500"
              : "border-border-default focus:border-primary-600"
          }`}
        />

        <button
          type="button"
          onClick={handleAdd}
          className="h-[38px] rounded-[7px] bg-primary-600 px-4 text-sm font-medium text-white"
        >
          Add
        </button>
      </div>

      {error && (
        <p className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}

      {links.length > 0 && (
        <div className="mt-3 space-y-2">
          {links.map((link, index) => (
            <div
              key={`${link}-${index}`}
              className="flex items-center justify-between rounded-[7px] border border-border-default px-3 py-2"
            >
              <span className="truncate text-sm text-text-secondary">
                {link}
              </span>

              <button
                type="button"
                onClick={() => onRemove(index)}
                className="ml-2 text-sm text-red-500"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CreatePostLinkInput;