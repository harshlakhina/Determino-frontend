import { Icon } from "@iconify/react";
import RHFTextField from "@/common/form/rhfTextField";
import { STRINGS } from "@/common/constants/string";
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
      {showLink && (
        <div className="mt-3">
          <RHFTextField
            name="link"
            label={createPost.postLink}
            placeholder={createPost.linkPlaceholder}
          />
        </div>
      )}

      {image && (
        <div className="mt-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-text-secondary">
              {createPost.image}
            </p>
            <button
              type="button"
              onClick={onRemoveImage}
              className="text-xs text-error-500"
            >
              {createPost.remove}
            </button>
          </div>

          <div className="mt-2 flex items-center gap-2 rounded-lg border border-border-default bg-background-secondary p-2">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md">
              <img
                src={URL.createObjectURL(image)}
                alt="Selected"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="truncate text-xs font-medium text-text-primary">
              {image.name}
            </p>
          </div>
        </div>
      )}

      {document && (
        <div className="mt-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-text-secondary">
              {createPost.document}
            </p>
            <button
              type="button"
              onClick={onRemoveDocument}
              className="text-xs text-error-500"
            >
              {createPost.remove}
            </button>
          </div>

          <div className="mt-2 flex items-center gap-2 rounded-lg border border-border-default bg-background-secondary p-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-50 text-primary-600">
              <Icon icon="solar:document-text-linear" className="text-lg" />
            </div>
            <p className="truncate text-xs font-medium text-text-primary">
              {document.name}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default CreatePostPreviews;
