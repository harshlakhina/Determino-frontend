import { Icon } from "@iconify/react";

import type { PostDocumentsProps } from "../types";
import { formatFileSize, getDocumentIcon } from "../utils";

const PostDocuments = ({ documents, openLabel }: PostDocumentsProps) => {
  if (!documents.length) {
    return null;
  }

  return (
    <div className="space-y-2 px-4 pt-1 pb-3 sm:px-5">
      {documents.map((document) => (
        <div
          key={document.id}
          className="group/doc flex items-center justify-between gap-3 rounded-xl border border-border-default/80 bg-neutral-50/60 p-3 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/25 hover:shadow-xs"
        >
          {/* Document Type Icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600 border border-primary-100/60 transition-colors group-hover/doc:bg-primary-100">
            <Icon
              icon={getDocumentIcon(document.mimeType)}
              className="text-xl"
            />
          </div>

          {/* File Metadata */}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] sm:text-[13.5px] font-semibold text-text-primary group-hover/doc:text-primary-700 transition-colors">
              {document.fileName}
            </p>

            <p className="mt-0.5 text-[11px] text-text-tertiary">
              {formatFileSize(document.fileSize)}
            </p>
          </div>

          {/* Action Button */}
          <a
            href={document.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-border-default/80 bg-white px-3 py-1.5 text-[12px] font-semibold text-primary-600 shadow-2xs transition-all hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700 active:scale-95"
          >
            {openLabel}
          </a>
        </div>
      ))}
    </div>
  );
};

export default PostDocuments;
