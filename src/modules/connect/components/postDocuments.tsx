import { Icon } from "@iconify/react";

import type { PostDocumentsProps } from "../types";
import { formatFileSize, getDocumentIcon } from "../utils";

const PostDocuments = ({ documents, openLabel }: PostDocumentsProps) => {
  if (!documents.length) {
    return null;
  }

  return (
    <div className="space-y-2 px-4 pb-3 sm:px-5">
      {documents.map((document) => (
        <div
          key={document.id}
          className="flex items-center gap-3 rounded-xl border border-border-default bg-background-secondary p-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
            <Icon
              icon={getDocumentIcon(document.mimeType)}
              className="text-xl"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold text-text-primary">
              {document.fileName}
            </p>

            <p className="mt-0.5 text-[11px] text-text-secondary">
              {formatFileSize(document.fileSize)}
            </p>
          </div>

          <a
            href={document.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-lg border border-border-default bg-white px-3 py-1.5 text-[12px] font-semibold text-primary-600 transition hover:bg-primary-50"
          >
            {openLabel}
          </a>
        </div>
      ))}
    </div>
  );
};

export default PostDocuments;
