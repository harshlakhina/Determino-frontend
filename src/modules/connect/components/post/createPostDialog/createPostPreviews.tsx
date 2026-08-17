import { Icon } from "@iconify/react";
import RHFTextField from "@/common/form/rhfTextField";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import type { CreatePostPreviewsProps } from "@/modules/connect/types";

function CreatePostPreviews({
  showLink,
  image,
  document,
  onRemoveImage,
  onRemoveDocument,
}: CreatePostPreviewsProps) {
  const { createPost } = STRINGS.connect;

  return (
    <>
      {/* LINK */}
      {showLink && (
        <div className="mt-3">
          <RHFTextField
            name="link"
            label={createPost.postLink}
            placeholder={createPost.linkPlaceholder}
          />
        </div>
      )}

      {/* IMAGES */}
      {image.length > 0 && (
        <div className="mt-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-text-secondary">
              {createPost.image}
            </p>
          </div>

          <div className="mt-2 space-y-2">
            {image.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center gap-2 rounded-lg border border-border-default bg-background-secondary p-2"
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={file.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="flex-1 truncate text-xs font-medium text-text-primary">
                  {file.name}
                </p>

                <button
                  type="button"
                  onClick={() => onRemoveImage(index)}
                  className="text-xs text-error-500"
                >
                  {createPost.remove}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DOCUMENTS */}
      {document.length > 0 && (
        <div className="mt-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-text-secondary">
              {createPost.document}
            </p>
          </div>

          <div className="mt-2 space-y-2">
            {document.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center gap-2 rounded-lg border border-border-default bg-background-secondary p-2"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-600">
                  <Icon
                    icon={ICONS.document}
                    className="text-lg"
                  />
                </div>

                <p className="flex-1 truncate text-xs font-medium text-text-primary">
                  {file.name}
                </p>

                <button
                  type="button"
                  onClick={() => onRemoveDocument(index)}
                  className="text-xs text-error-500"
                >
                  {createPost.remove}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default CreatePostPreviews;