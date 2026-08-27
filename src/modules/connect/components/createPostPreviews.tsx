import { Icon } from "@iconify/react";
import { STRINGS } from "@/common/constants/string";
import { ICONS } from "@/common/constants/icons";
import { formatFileSize } from "../utils";
import type { CreatePostPreviewsProps } from "../types";

function CreatePostPreviews({
  image,
  document,
  onRemoveImage,
  onRemoveDocument,
  showImage,
  onAddImage,
  onAddDocument,
  showDocument,
  uploadAttachmentLoading,
}: CreatePostPreviewsProps) {
  const { createPost } = STRINGS.connect;

  return (
    <div className="w-full min-w-0">
      {/* IMAGES */}
      {showImage && (
        <div className="mt-3 w-full min-w-0">
          <div className="w-full min-w-0 overflow-x-auto overflow-y-hidden scrollbar-hide">
            <div className="flex w-max min-w-full gap-2.5">
              {image.map((attachment, index) => {
                const { file, tempId } = attachment;

                const isUploading = uploadAttachmentLoading[tempId];

                return (
                  <div
                    key={tempId}
                    className="relative h-[90px] w-[120px] shrink-0 overflow-hidden rounded-[11px]"
                  >
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="h-full w-full object-cover"
                    />

                    {isUploading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => onRemoveImage(index)}
                      aria-label={createPost.remove}
                      className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/75"
                    >
                      <Icon icon={ICONS.cross} className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}

              {/* ADD MORE IMAGES */}
              {image.length < 5 && (
                <label className="flex h-[90px] w-[120px] shrink-0 cursor-pointer flex-col items-center justify-center rounded-[11px] border border-dashed border-border-default bg-background-primary transition hover:bg-background-secondary">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-white">
                    <Icon icon={ICONS.image} className="h-4 w-4" />
                  </span>

                  <span className="mt-1 text-center text-[10px] font-medium leading-[12px] text-primary-600">
                    {image.length > 0
                      ? createPost.addMoreImages
                      : createPost.add}
                    <br />
                    {createPost.imagesLabel}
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

                      e.target.value = "";
                    }}
                  />
                </label>
              )}
            </div>
          </div>

          <p className="mt-2 text-xs text-text-secondary">
            {createPost.maxImagesHint}
          </p>
        </div>
      )}

      {/* DOCUMENTS */}
      {showDocument && (
        <div className="mt-4 w-full min-w-0">
          {/* Header */}
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-text-primary">
                {createPost.document}
              </p>

              <p className="mt-0.5 text-[11px] text-text-secondary">
                {createPost.documentSizeHint}
              </p>
            </div>
          </div>

          {/* Files */}
          <div className="space-y-2">
            {document.map((attachment, index) => {
              const { file, tempId } = attachment;

              const isUploading = uploadAttachmentLoading[tempId];

              return (
                <div
                  key={tempId}
                  className="flex min-w-0 items-center gap-3 rounded-lg border border-border-default bg-background-secondary p-2.5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-600">
                    <Icon icon={ICONS.document} className="text-lg" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className="truncate text-xs font-medium text-text-primary"
                      title={file.name}
                    >
                      {file.name}
                    </p>

                    <p className="mt-0.5 text-[10px] text-text-secondary">
                      {formatFileSize(String(file.size))}
                    </p>
                  </div>

                  {isUploading && (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600" />
                  )}

                  <button
                    type="button"
                    onClick={() => onRemoveDocument(index)}
                    aria-label={createPost.remove}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-text-secondary transition hover:bg-error-50 hover:text-error-500"
                  >
                    <Icon icon={ICONS.cross} className="h-4 w-4" />
                  </button>
                </div>
              );
            })}

            {/* ADD MORE DOCUMENT */}
            {document.length < 5 && (
              <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border-default bg-background-primary py-3 text-xs font-medium text-primary-600 transition hover:bg-background-secondary">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-white">
                  <Icon icon={ICONS.fileTextBold} className="h-4 w-4" />
                </span>

                <span>
                  {document.length > 0
                    ? createPost.addMoreDocuments
                    : createPost.addDocument}
                </span>

                <input
                  type="file"
                  hidden
                  accept=".pdf,application/pdf"
                  onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (file) {
                      onAddDocument(file);
                    }

                    e.target.value = "";
                  }}
                />
              </label>
            )}
          </div>

          <p className="mt-2 text-xs text-text-secondary">
            {createPost.maxDocumentsHint}
          </p>
        </div>
      )}
    </div>
  );
}

export default CreatePostPreviews;
