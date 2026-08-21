import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import type { CreatePostPreviewsProps } from "@/modules/connect/types";

function CreatePostPreviews({
  image,
  document,
  onRemoveImage,
  onRemoveDocument,
  showImage,
  onAddImage,
}: CreatePostPreviewsProps) {
  const { createPost } = STRINGS.connect;

  return (
    <div className="w-full min-w-0">
      {/* IMAGES */}
      {showImage && (
        <div className="mt-3 w-full min-w-0">
          <div className="w-full min-w-0 overflow-x-auto overflow-y-hidden scrollbar-hide">
            <div className="flex w-max min-w-full gap-2.5">
              {image.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="relative h-[90px] w-[120px] shrink-0 overflow-hidden rounded-[11px]"
                >
                  <img
                    src={URL.createObjectURL(file)}
                    alt={file.name}
                    className="h-full w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => onRemoveImage(index)}
                    aria-label={createPost.remove}
                    className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/75"
                  >
                    <Icon icon={ICONS.cross} className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}

              {/* ADD MORE IMAGES */}

              {image.length < 5 && (
                <label className="flex h-[90px] w-[120px] shrink-0 cursor-pointer flex-col items-center justify-center rounded-[11px] border border-dashed border-border-default bg-background-primary transition hover:bg-background-secondary">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-white">
                    <Icon icon={ICONS.image} className="h-4 w-4" />
                  </span>

                  <span className="mt-1 text-center text-[10px] font-medium leading-[12px] text-primary-600">
                    Add more
                    <br />
                    images
                  </span>

                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file) {
                        onAddImage(file);
                      }
                    }}
                  />
                </label>
              )}
            </div>
          </div>

          <p className="mt-2 text-xs text-text-secondary">
            You can add up to 5 images
          </p>
        </div>
      )}

      {/* DOCUMENTS */}
      {document.length > 0 && (
        <div className="mt-3 w-full min-w-0">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-text-secondary">
              {createPost.document}
            </p>
          </div>

          <div className="mt-2 space-y-2">
            {document.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex min-w-0 items-center gap-2 rounded-lg border border-border-default bg-background-secondary p-2"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-600">
                  <Icon icon={ICONS.document} className="text-lg" />
                </div>

                <p className="min-w-0 flex-1 truncate text-xs font-medium text-text-primary">
                  {file.name}
                </p>

                <button
                  type="button"
                  onClick={() => onRemoveDocument(index)}
                  aria-label={createPost.remove}
                  className="flex shrink-0 items-center justify-center text-error-500 transition hover:opacity-80"
                >
                  <Icon icon={ICONS.cross} className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CreatePostPreviews;
